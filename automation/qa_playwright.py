#!/usr/bin/env python3
"""
Real-DOM Playwright QA across all 24 routes and 3 viewports (fast mode).
- Serves dist/ using an in-process ThreadingHTTPServer (shut down cleanly in finally:).
- Uses domcontentloaded + settle on heavy WebGL/video routes so pages never stall
  waiting 30s for networkidle or reload twice.
- Checks:
  - Blocker: forbidden_terms in rendered document.body.innerText
  - Blocker: broken visible non-lazy, non-data-URI images
  - Blocker: HTTP >= 400 responses (downgrades optional_404s to warning)
  - Warning: horizontal overflow (scrollWidth > innerWidth + 2)
  - Warning: console errors
- Saves screenshots on failures (or laptop viewport) to automation/reports/screenshots/.
- Writes structured tickets to automation/state/tickets.json.
- Exits non-zero if any blocker exists so deploy_guard.py aborts before production.
"""

from __future__ import annotations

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


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return


class ReusableThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def start_static_server(dist_dir: Path) -> tuple[ReusableThreadingServer, threading.Thread, int]:
    handler = functools.partial(QuietHandler, directory=str(dist_dir))
    server = ReusableThreadingServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, thread, port


def slug_for_route(route: str) -> str:
    clean = route.strip("/").replace("/", "_")
    return clean if clean else "hub"


def is_optional_404(url: str, optional_404s: list[str]) -> bool:
    return any(item in url for item in optional_404s)


def is_heavy_media_route(route: str) -> bool:
    return route.startswith("/lab") or route.startswith("/visual")


def main() -> int:
    t0 = time.monotonic()
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    dist_dir = REPO_ROOT / cfg["dist_dir"]
    routes: list[str] = cfg["routes"]
    viewports: list[dict[str, Any]] = cfg["viewports"]
    forbidden_terms: list[str] = [t.lower() for t in cfg.get("forbidden_terms", [])]
    optional_404s: list[str] = cfg.get("optional_404s", [])
    qa_cfg = cfg["qa"]
    wait_ms = int(qa_cfg.get("wait_after_networkidle_ms", 600))
    heavy_wait_ms = int(qa_cfg.get("wait_after_heavy_route_ms", 1200))
    nav_timeout_ms = int(qa_cfg.get("navigation_timeout_ms", 10000))
    overflow_tol = int(qa_cfg.get("overflow_tolerance_px", 2))

    screenshots_dir = REPO_ROOT / qa_cfg["screenshots_dir"]
    tickets_path = REPO_ROOT / qa_cfg["tickets_path"]
    screenshots_dir.mkdir(parents=True, exist_ok=True)
    tickets_path.parent.mkdir(parents=True, exist_ok=True)

    from playwright.sync_api import sync_playwright

    server, thread, port = start_static_server(dist_dir)
    base_url = f"http://127.0.0.1:{port}"
    tickets: list[dict[str, Any]] = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            try:
                for vp in viewports:
                    vp_name = vp["name"]
                    vp_t0 = time.monotonic()
                    context = browser.new_context(viewport={"width": vp["width"], "height": vp["height"]})
                    page = context.new_page()

                    for route in routes:
                        net_errors: list[tuple[str, int]] = []
                        console_errors: list[str] = []
                        route_has_blocker = False

                        def on_response(resp, _net=net_errors):
                            if resp.status >= 400:
                                _net.append((resp.url, resp.status))

                        def on_console(msg, _con=console_errors):
                            if msg.type == "error":
                                _con.append(msg.text[:240])

                        page.on("response", on_response)
                        page.on("console", on_console)

                        target_url = base_url + route
                        try:
                            if is_heavy_media_route(route):
                                page.goto(target_url, wait_until="domcontentloaded", timeout=nav_timeout_ms)
                                page.wait_for_timeout(heavy_wait_ms)
                            else:
                                page.goto(target_url, wait_until="load", timeout=nav_timeout_ms)
                                page.wait_for_timeout(wait_ms)
                        except Exception as exc:
                            tickets.append({
                                "severity": "blocker",
                                "type": "navigation_error",
                                "route": route,
                                "viewport": vp_name,
                                "detail": str(exc)[:240],
                            })
                            page.remove_listener("response", on_response)
                            page.remove_listener("console", on_console)
                            continue

                        body_text = page.evaluate("() => (document.body && document.body.innerText) || ''")
                        low_text = body_text.lower()
                        for term in forbidden_terms:
                            if term in low_text:
                                route_has_blocker = True
                                tickets.append({
                                    "severity": "blocker",
                                    "type": "forbidden_term",
                                    "route": route,
                                    "viewport": vp_name,
                                    "detail": f"Rendered DOM contains forbidden term '{term}'.",
                                })

                        broken_imgs = page.evaluate(
                            """() => Array.from(document.querySelectorAll('img'))
                                .filter(img => {
                                    const rawSrc = (img.getAttribute('src') || '').trim();
                                    if (!rawSrc || rawSrc.startsWith('data:')) return false;
                                    if (img.loading === 'lazy' && !img.complete) return false;
                                    const rect = img.getBoundingClientRect();
                                    if (rect.width === 0 && rect.height === 0) return false;
                                    return !img.complete || img.naturalWidth === 0;
                                })
                                .map(img => img.getAttribute('src') || '<empty>')"""
                        )
                        for src in broken_imgs:
                            route_has_blocker = True
                            tickets.append({
                                "severity": "blocker",
                                "type": "broken_image",
                                "route": route,
                                "viewport": vp_name,
                                "detail": f"Broken image: {src}",
                            })

                        for url, status in net_errors:
                            sev = "warning" if is_optional_404(url, optional_404s) else "blocker"
                            if sev == "blocker":
                                route_has_blocker = True
                            tickets.append({
                                "severity": sev,
                                "type": "http_error",
                                "route": route,
                                "viewport": vp_name,
                                "detail": f"HTTP {status}: {url.replace(base_url, '')}",
                            })

                        overflow = page.evaluate(
                            "(tol) => document.documentElement.scrollWidth > window.innerWidth + tol",
                            overflow_tol,
                        )
                        if overflow:
                            tickets.append({
                                "severity": "warning",
                                "type": "horizontal_overflow",
                                "route": route,
                                "viewport": vp_name,
                                "detail": f"scrollWidth exceeds innerWidth + {overflow_tol}px.",
                            })

                        for cerr in console_errors:
                            tickets.append({
                                "severity": "warning",
                                "type": "console_error",
                                "route": route,
                                "viewport": vp_name,
                                "detail": cerr,
                            })

                        if route_has_blocker or vp_name == "laptop":
                            shot_name = f"{slug_for_route(route)}__{vp_name}.png"
                            page.screenshot(path=str(screenshots_dir / shot_name), full_page=False)

                        page.remove_listener("response", on_response)
                        page.remove_listener("console", on_console)

                    context.close()
                    print(f"  - viewport '{vp_name}' finished in {time.monotonic() - vp_t0:.1f}s", flush=True)
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)

    blockers = [t for t in tickets if t["severity"] == "blocker"]
    warnings = [t for t in tickets if t["severity"] == "warning"]
    elapsed = time.monotonic() - t0

    report = {
        "schema_version": "1.1",
        "generated_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "elapsed_seconds": round(elapsed, 1),
        "routes_tested": len(routes),
        "viewports_tested": [v["name"] for v in viewports],
        "blocker_count": len(blockers),
        "warning_count": len(warnings),
        "tickets": tickets,
    }
    tickets_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(
        f"Playwright QA complete in {elapsed:.1f}s: routes={len(routes)} viewports={len(viewports)} "
        f"blockers={len(blockers)} warnings={len(warnings)}",
        flush=True,
    )
    return 1 if blockers else 0


if __name__ == "__main__":
    sys.exit(main())
