#!/usr/bin/env python3
"""
DEPRECATED: Replaced by GitHub Actions CI/CD (.github/workflows/portfolio-ci.yml)
and automation/deploy_guard.py. Kept temporarily for reference only.

Hands-Free Auto-Audit, Auto-Deploy & Live 24-Route Watcher
Start once in Main Terminal:
  caffeinate -i python3 ~/Documents/GitHub/arun-portfolio-v3/auto_watch.py

Whenever any file inside dist/ changes, it automatically:
  1. Waits 3s for batch edits to settle
  2. Runs overnight_audit.py (checks + safe fixes + JS syntax + forbidden-term guard)
  3. Deploys live to Vercel ONLY if 0 JS errors and 0 forbidden terms
  4. Verifies all 24 live routes via curl and updates overnight-report.md
"""

import hashlib
import os
import subprocess
import sys
import time

REPO_DIR = "/Users/arunkyadav/Documents/GitHub/arun-portfolio-v3"
DIST_DIR = os.path.join(REPO_DIR, "dist")
AUDIT_SCRIPT = os.path.join(REPO_DIR, "overnight_audit.py")
POLL_SECONDS = 8
SETTLE_SECONDS = 3


def compute_fingerprint() -> str:
    h = hashlib.sha1()
    for root, dirs, files in os.walk(DIST_DIR):
        dirs.sort()
        for fn in sorted(files):
            fp = os.path.join(root, fn)
            try:
                st = os.stat(fp)
            except OSError:
                continue
            h.update(f"{fp}|{st.st_mtime_ns}|{st.st_size}\n".encode("utf-8"))
    return h.hexdigest()


def run_cycle() -> None:
    print(f"\n[{time.strftime('%H:%M:%S')}] Change detected in dist/ -> running audit + deploy...", flush=True)
    cmd = [
        sys.executable,
        AUDIT_SCRIPT,
        "--passes",
        "1",
        "--url",
        os.environ.get("PORTFOLIO_URL", ""),
    ]
    if not cmd[-1]:
        cmd = cmd[:-2]
    subprocess.run(cmd, cwd=REPO_DIR)


def main() -> int:
    print(f"[{time.strftime('%H:%M:%S')}] Watching {DIST_DIR} every {POLL_SECONDS}s (Ctrl+C to stop).", flush=True)
    last_fp = compute_fingerprint()
    try:
        while True:
            time.sleep(POLL_SECONDS)
            cur_fp = compute_fingerprint()
            if cur_fp != last_fp:
                time.sleep(SETTLE_SECONDS)
                cur_fp = compute_fingerprint()
                run_cycle()
                # Re-hash after audit script finishes any safe fixes
                last_fp = compute_fingerprint()
    except KeyboardInterrupt:
        print(f"\n[{time.strftime('%H:%M:%S')}] Watcher stopped cleanly.", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
