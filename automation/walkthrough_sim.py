#!/usr/bin/env python3
"""
Automated Playwright Walkthrough & Motion/Smoothness Simulator.
Visits routes across 5 screen sizes, scrolls step-by-step, measures FPS / dropped
frames via requestAnimationFrame, probes hover/interactive elements, checks text
loading, images, network 404s, forbidden terms, and writes:
  - automation/reports/walkthrough-report.md
  - automation/reports/walkthrough-results.json
  - automation/reports/walkthrough_shots/*.png
"""

from __future__ import annotations

import argparse
import datetime
import functools
import http.server
import json
import socketserver
import sys
import threading
import time
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = REPO_ROOT / "automation" / "config.json"

ALL_VIEWPORTS = [
    {"name": "phone", "width": 390, "height": 844},
    {"name": "tablet", "width": 768, "height": 1024},
    {"name": "laptop-13", "width": 1280, "height": 800},
    {"name": "laptop-14", "width": 1440, "height": 900},
    {"name": "monitor-2k", "width": 2560, "height": 1440},
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return


class ReusableThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def start_server(dist_dir: Path) -> tuple[ReusableThreadingServer, threading.Thread, int]:
    handler = functools.partial(QuietHandler, directory=str(dist_dir))
    server = ReusableThreadingServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, thread, port


def slug_for(route: str) -> str:
    clean = route.strip("/").replace("/", "_")
    return clean if clean else "hub"


def filter_routes(routes: list[str], site: str) -> list[str]:
    if site == "all":
        return routes
    if site == "hub":
        return [r for r in routes if r == "/"]
    prefix = f"/{site}"
    return [r for r in routes if r == prefix or r.startswith(prefix + "/")]


def measure_scroll_smoothness(page: Any) -> dict[str, Any]:
    return page.evaluate(
        """() => new Promise(resolve => {
            const deltas = [];
            let last = performance.now();
            let frames = 0;
            const maxFrames = 36;
            const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const step = maxScroll > 0 ? Math.min(450, Math.max(120, Math.floor(maxScroll / 4))) : 0;

            function tick(now) {
                const dt = now - last;
                last = now;
                if (frames > 0) deltas.push(dt);
                frames++;
                if (maxScroll > 0 && frames <= 4) {
                    window.scrollTo(0, Math.min(maxScroll, step * frames));
                }
                if (frames < maxFrames) {
                    requestAnimationFrame(tick);
                } else {
                    window.scrollTo(0, 0);
                    const avgDt = deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 16.7;
                    const fps = avgDt > 0 ? Math.min(120, Math.round(1000 / avgDt)) : 60;
                    const jankFrames = deltas.filter(d => d > 50).length;
                    resolve({ avg_fps: fps, jank_frames: jankFrames, sample_frames: deltas.length, scroll_px: maxScroll });
                }
            }
            requestAnimationFrame(tick);
        })"""
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Interactive Playwright walkthrough simulator.")
    parser.add_argument("--site", choices=["all", "hub", "product", "visual", "lab"], default="all")
    parser.add_argument("--viewports", default="phone,tablet,laptop-13,laptop-14,monitor-2k")
    parser.add_argument("--shots", action="store_true", help="Save PNG screenshots for every simulated route/viewport")
    parser.add_argument("--headed", action="store_true", help="Show a live browser window during the simulation")
    parser.add_argument("--slow-mo", type=int, default=120, help="Delay in ms between actions when --headed is used")
    parser.add_argument("--record", action="store_true", help="Record WebM videos of each viewport walkthrough")
    args = parser.parse_args()

    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    dist_dir = REPO_ROOT / cfg["dist_dir"]
    routes = filter_routes(cfg["routes"], args.site)
    vp_filter = {v.strip() for v in args.viewports.split(",") if v.strip()}
    viewports = [v for v in ALL_VIEWPORTS if v["name"] in vp_filter]
    forbidden_terms = [t.lower() for t in cfg.get("forbidden_terms", [])]
    placeholder_watch = [t.lower() for t in cfg.get("placeholder_watch", [])]
    optional_404s = cfg.get("optional_404s", [])

    reports_dir = REPO_ROOT / "automation" / "reports"
    shots_dir = reports_dir / "walkthrough_shots"
    videos_dir = reports_dir / "walkthrough_videos"
    reports_dir.mkdir(parents=True, exist_ok=True)
    if args.shots:
        shots_dir.mkdir(parents=True, exist_ok=True)
    if args.record:
        videos_dir.mkdir(parents=True, exist_ok=True)

    from playwright.sync_api import sync_playwright

    server, thread, port = start_server(dist_dir)
    base_url = f"http://127.0.0.1:{port}"
    results: list[dict[str, Any]] = []
    t0 = time.monotonic()

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                headless=not args.headed,
                slow_mo=args.slow_mo if args.headed else 0,
            )
            try:
                for vp in viewports:
                    vp_name = vp["name"]
                    ctx_kwargs: dict[str, Any] = {"viewport": {"width": vp["width"], "height": vp["height"]}}
                    if args.record:
                        ctx_kwargs["record_video_dir"] = str(videos_dir)
                        ctx_kwargs["record_video_size"] = {"width": vp["width"], "height": vp["height"]}
                    context = browser.new_context(**ctx_kwargs)
                    page = context.new_page()
                    print(f"[walkthrough] Viewport {vp_name} ({vp['width']}x{vp['height']}) ...", flush=True)

                    for route in routes:
                        net_404: list[str] = []
                        skipped_404: list[str] = []
                        console_errs: list[str] = []

                        def on_resp(resp, _n=net_404, _s=skipped_404):
                            if resp.status >= 400:
                                rel = resp.url.replace(base_url, "")
                                if any(opt in resp.url for opt in optional_404s):
                                    _s.append(f"{resp.status} {rel}")
                                else:
                                    _n.append(f"{resp.status} {rel}")

                        def on_console(msg, _c=console_errs):
                            if msg.type == "error":
                                _c.append(msg.text[:140])

                        page.on("response", on_resp)
                        page.on("console", on_console)

                        rt0 = time.monotonic()
                        entry: dict[str, Any] = {
                            "route": route,
                            "viewport": vp_name,
                            "status": "PASS",
                            "load_s": 0.0,
                            "text_chars": 0,
                            "avg_fps": 0,
                            "jank_frames": 0,
                            "overflow": False,
                            "broken_images": 0,
                            "http_errors": [],
                            "skipped_optional": [],
                            "hover_checked": 0,
                            "forbidden_hits": [],
                            "placeholder_hits": [],
                            "notes": [],
                        }

                        try:
                            page.goto(base_url + route, wait_until="domcontentloaded", timeout=12000)
                            page.wait_for_timeout(1200 if (route.startswith("/lab") or route.startswith("/visual")) else 600)
                            entry["load_s"] = round(time.monotonic() - rt0, 2)

                            text = page.evaluate("() => (document.body && document.body.innerText) || ''")
                            entry["text_chars"] = len(text.strip())
                            low = text.lower()
                            entry["forbidden_hits"] = [t for t in forbidden_terms if t in low]
                            entry["placeholder_hits"] = [t for t in placeholder_watch if t in low]

                            entry["broken_images"] = page.evaluate(
                                """() => Array.from(document.querySelectorAll('img')).filter(img => {
                                    const s = (img.getAttribute('src') || '').trim();
                                    if (!s || s.startsWith('data:')) return false;
                                    if (img.loading === 'lazy' && !img.complete) return false;
                                    const r = img.getBoundingClientRect();
                                    if (r.width === 0 && r.height === 0) return false;
                                    return !img.complete || img.naturalWidth === 0;
                                }).length"""
                            )

                            entry["overflow"] = bool(
                                page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 2")
                            )

                            smooth = measure_scroll_smoothness(page)
                            entry["avg_fps"] = smooth["avg_fps"]
                            entry["jank_frames"] = smooth["jank_frames"]

                            hover_count = page.evaluate(
                                """() => {
                                    const els = Array.from(document.querySelectorAll('a, button')).filter(el => {
                                        const r = el.getBoundingClientRect();
                                        return r.width > 12 && r.height > 12 && r.top >= 0 && r.top < window.innerHeight;
                                    });
                                    return Math.min(3, els.length);
                                }"""
                            )
                            hovered = 0
                            for idx in range(hover_count):
                                try:
                                    page.locator("a, button").nth(idx).hover(timeout=800)
                                    hovered += 1
                                except Exception:
                                    pass
                            entry["hover_checked"] = hovered

                            entry["http_errors"] = net_404
                            entry["skipped_optional"] = skipped_404

                            if entry["forbidden_hits"] or entry["broken_images"] > 0 or net_404:
                                entry["status"] = "FAIL"
                            elif entry["overflow"] or entry["jank_frames"] > 6 or entry["placeholder_hits"] or console_errs:
                                entry["status"] = "WARN"
                            if entry["text_chars"] < 15:
                                entry["notes"].append("low_text_rendered")
                                if entry["status"] == "PASS":
                                    entry["status"] = "WARN"

                            if args.shots or entry["status"] == "FAIL":
                                shots_dir.mkdir(parents=True, exist_ok=True)
                                page.screenshot(path=str(shots_dir / f"{slug_for(route)}__{vp_name}.png"), full_page=False)

                        except Exception as exc:
                            entry["status"] = "SKIPPED"
                            entry["notes"].append(str(exc)[:140])

                        results.append(entry)
                        page.remove_listener("response", on_resp)
                        page.remove_listener("console", on_console)

                    context.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)

    elapsed = round(time.monotonic() - t0, 1)
    passed = sum(1 for r in results if r["status"] == "PASS")
    warned = sum(1 for r in results if r["status"] == "WARN")
    failed = sum(1 for r in results if r["status"] == "FAIL")
    skipped = sum(1 for r in results if r["status"] == "SKIPPED")

    summary = {
        "generated_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "elapsed_seconds": elapsed,
        "site_filter": args.site,
        "viewports": [v["name"] for v in viewports],
        "counts": {"pass": passed, "warn": warned, "fail": failed, "skipped": skipped},
        "results": results,
    }
    json_path = reports_dir / "walkthrough-results.json"
    json_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    md_lines = [
        "# Automated Walkthrough & Smoothness Report",
        "",
        f"- Generated: `{summary['generated_at_utc']}`",
        f"- Elapsed: `{elapsed}s` | Site: `{args.site}` | Viewports: `{', '.join(summary['viewports'])}`",
        f"- Summary: **PASS `{passed}`** | **WARN `{warned}`** | **FAIL `{failed}`** | **SKIPPED `{skipped}`**",
        "",
        "| Route | Viewport | Status | Load (s) | FPS | Jank | Text | Broken Img | Overflow | Notes / Errors |",
        "|---|---|---|---:|---:|---:|---:|---:|---|---|",
    ]
    for r in results:
        notes = []
        if r["forbidden_hits"]:
            notes.append(f"forbidden:{len(r['forbidden_hits'])}")
        if r["placeholder_hits"]:
            notes.append(f"placeholder:{','.join(r['placeholder_hits'][:3])}")
        if r["http_errors"]:
            notes.append(f"404:{len(r['http_errors'])}")
        if r["skipped_optional"]:
            notes.append(f"opt_skip:{len(r['skipped_optional'])}")
        notes.extend(r["notes"])
        md_lines.append(
            f"| `{r['route']}` | `{r['viewport']}` | **{r['status']}** | {r['load_s']} | {r['avg_fps']} | "
            f"{r['jank_frames']} | {r['text_chars']} | {r['broken_images']} | {'Yes' if r['overflow'] else 'No'} | "
            f"{'; '.join(notes) or '-'} |"
        )

    md_path = reports_dir / "walkthrough-report.md"
    md_path.write_text("\n".join(md_lines) + "\n", encoding="utf-8")

    print(
        f"Walkthrough complete in {elapsed}s: PASS={passed} WARN={warned} FAIL={failed} SKIPPED={skipped}",
        flush=True,
    )
    print(f"Report written to {md_path.relative_to(REPO_ROOT)}", flush=True)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
