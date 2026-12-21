#!/usr/bin/env python3
"""
Guarded Vercel production deploy runner.
- Exclusive non-blocking fcntl lockfile (automation/state/deploy.lock).
- Respects STOP_LOOP kill switch file.
- Computes SHA-256 content hash of dist/ and skips deploy if unchanged (unless --force).
- Uses pinned `vercel` CLI (with --token $VERCEL_TOKEN in CI). Never invokes npx.
- Runs in a dedicated process group (start_new_session=True) and kills full group on timeout (300s).
- Writes heartbeat every 25s to automation/state/status.json.
- Retries up to 2 times with backoff.
"""

from __future__ import annotations

import argparse
import datetime
import fcntl
import hashlib
import json
import os
import shutil
import signal
import subprocess
import sys
import time
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = REPO_ROOT / "automation" / "config.json"


def utc_now() -> str:
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def write_status(status_path: Path, state: str, **extra: Any) -> None:
    status_path.parent.mkdir(parents=True, exist_ok=True)
    payload = {"state": state, "updated_at_utc": utc_now(), "pid": os.getpid(), **extra}
    status_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def hash_dist(dist_dir: Path) -> str:
    h = hashlib.sha256()
    for root, dirs, files in os.walk(dist_dir):
        dirs.sort()
        for fn in sorted(files):
            fp = Path(root) / fn
            rel = fp.relative_to(dist_dir).as_posix()
            h.update(rel.encode("utf-8"))
            try:
                with fp.open("rb") as f:
                    for chunk in iter(lambda: f.read(65536), b""):
                        h.update(chunk)
            except OSError:
                continue
    return h.hexdigest()


def run_vercel_once(
    vercel_bin: str,
    timeout_s: int,
    heartbeat_s: int,
    status_path: Path,
    attempt: int,
) -> tuple[bool, str]:
    cmd = [vercel_bin, "--prod", "--yes"]
    token = os.environ.get("VERCEL_TOKEN", "").strip()
    if token:
        cmd += ["--token", token]

    start = time.monotonic()
    proc = subprocess.Popen(
        cmd,
        cwd=str(REPO_ROOT),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        start_new_session=True,
    )

    last_hb = 0.0
    while True:
        ret = proc.poll()
        elapsed = time.monotonic() - start
        if ret is not None:
            stdout, stderr = proc.communicate()
            output = ((stdout or "") + "\n" + (stderr or "")).strip()[-2000:]
            return ret == 0, output

        if elapsed >= timeout_s:
            try:
                os.killpg(proc.pid, signal.SIGTERM)
                time.sleep(3)
                if proc.poll() is None:
                    os.killpg(proc.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
            return False, f"Deploy timed out after {timeout_s}s and process group was killed."

        if elapsed - last_hb >= heartbeat_s:
            write_status(
                status_path,
                "deploying",
                attempt=attempt,
                elapsed_seconds=round(elapsed, 1),
                child_pid=proc.pid,
            )
            last_hb = elapsed

        time.sleep(1.0)


def main() -> int:
    parser = argparse.ArgumentParser(description="Guarded Vercel production deploy.")
    parser.add_argument("--force", action="store_true", help="Deploy even if dist/ hash is unchanged")
    parser.add_argument("--dry-run", action="store_true", help="Check lock, STOP_LOOP, and hash without deploying")
    args = parser.parse_args()

    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    d_cfg = cfg["deploy"]
    dist_dir = REPO_ROOT / cfg["dist_dir"]
    lock_path = REPO_ROOT / d_cfg["lock_path"]
    status_path = REPO_ROOT / d_cfg["status_path"]
    last_hash_path = REPO_ROOT / d_cfg["last_hash_path"]
    stop_file = REPO_ROOT / d_cfg["stop_file"]
    timeout_s = int(d_cfg.get("timeout_seconds", 300))
    heartbeat_s = int(d_cfg.get("heartbeat_seconds", 25))
    max_retries = int(d_cfg.get("max_retries", 2))
    backoff_s = int(d_cfg.get("backoff_seconds", 15))

    if stop_file.exists():
        write_status(status_path, "halted_by_stop_loop", stop_file=str(stop_file.name))
        print(f"STOP_LOOP file detected at {stop_file}. Aborting deploy cleanly.")
        return 0

    lock_path.parent.mkdir(parents=True, exist_ok=True)
    lock_fd = lock_path.open("w", encoding="utf-8")
    try:
        fcntl.flock(lock_fd.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        print("Another deploy_guard.py instance already holds deploy.lock. Exiting cleanly.")
        lock_fd.close()
        return 0

    try:
        cur_hash = hash_dist(dist_dir)
        prev_hash = last_hash_path.read_text(encoding="utf-8").strip() if last_hash_path.exists() else ""

        if cur_hash == prev_hash and not args.force:
            write_status(status_path, "skipped_unchanged", dist_hash=cur_hash)
            print(f"dist/ unchanged ({cur_hash[:12]}). Skipping deploy (use --force to override).")
            return 0

        if args.dry_run:
            write_status(status_path, "dry_run_ok", dist_hash=cur_hash, would_deploy=True)
            print(f"Dry-run OK: dist hash={cur_hash[:12]} (deploy skipped).")
            return 0

        vercel_bin = shutil.which("vercel")
        if not vercel_bin:
            write_status(status_path, "failed", error="Pinned 'vercel' CLI not found on PATH.")
            print("ERROR: 'vercel' CLI not found on PATH. Install globally (do not use npx).", file=sys.stderr)
            return 2

        last_err = ""
        for attempt in range(1, max_retries + 2):
            if stop_file.exists():
                write_status(status_path, "halted_by_stop_loop", attempt=attempt)
                print("STOP_LOOP detected before retry. Halting.")
                return 0

            write_status(status_path, "deploying", attempt=attempt, dist_hash=cur_hash)
            ok, output = run_vercel_once(vercel_bin, timeout_s, heartbeat_s, status_path, attempt)
            if ok:
                last_hash_path.parent.mkdir(parents=True, exist_ok=True)
                last_hash_path.write_text(cur_hash + "\n", encoding="utf-8")
                write_status(status_path, "succeeded", attempt=attempt, dist_hash=cur_hash, output_tail=output[-400:])
                print(f"Deploy succeeded on attempt {attempt} ({cur_hash[:12]}).")
                return 0

            last_err = output
            print(f"Deploy attempt {attempt} failed: {output[:300]}", file=sys.stderr)
            if attempt <= max_retries:
                sleep_time = backoff_s * attempt
                write_status(status_path, "retrying", attempt=attempt, sleep_seconds=sleep_time)
                time.sleep(sleep_time)

        write_status(status_path, "failed", attempts=max_retries + 1, error=last_err[-600:])
        return 1
    finally:
        try:
            fcntl.flock(lock_fd.fileno(), fcntl.LOCK_UN)
        finally:
            lock_fd.close()


if __name__ == "__main__":
    sys.exit(main())
