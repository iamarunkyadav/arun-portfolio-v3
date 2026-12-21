#!/usr/bin/env python3
"""Automated DevTools-style CWV, Console, WebGL, and 404 auditor for arun-portfolio-v3.

Runs headlessly via Playwright + Chromium against local dist/ (or a live --base-url)
and emits:
  - automation/reports/devtools-audit.json
  - automation/reports/devtools-audit.md
"""
from __future__ import annotations

import argparse
import datetime as dt
import functools
import http.server
import json
import os
import socketserver
import threading
import time
from pathlib import Path
from typing import Any

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
REPORTS_DIR = REPO_ROOT / "automation" / "reports"
DEFAULT_ROUTES = [
    "/",
    "/lab/",
    "/lab/cases/",
    "/lab/cases/depo-studio/",
    "/lab/cases/bulletproof/",
    "/lab/cases/runway/",
    "/product/",
    "/product/about/",
    "/product/collection/",
    "/visual/",
    "/visual/journal/",
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:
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


def audit_route(page: Any, base_url: str, route: str) -> dict[str, Any]:
    console_errors: list[str] = []
    page_errors: list[str] = []
    webgl_warnings: list[str] = []
    http_404s: list[str] = []
    failed_requests: list[str] = []

    def on_console(msg: Any) -> None:
        txt = (msg.text or "")[:240]
        if "GL_INVALID_OPERATION" in txt or "WebGL" in txt and msg.type in ("warning", "error"):
            webgl_warnings.append(txt)
        elif msg.type == "error":
            console_errors.append(txt)

    def on_pageerror(err: Any) -> None:
        page_errors.append(str(err)[:300])

    def on_response(resp: Any) -> None:
        if resp.status >= 400:
            url = resp.url.replace(base_url, "")
            http_404s.append(f"{resp.status} {url}")

    def on_request_failed(req: Any) -> None:
        url = req.url.replace(base_url, "")
        failed_requests.append(url)

    page.on("console", on_console)
    page.on("pageerror", on_pageerror)
    page.on("response", on_response)
    page.on("requestfailed", on_request_failed)

    t0 = time.monotonic()
    page.add_init_script(
        """() => {
            window.__cwv = { lcp: null, cls: 0, longTasks: [] };
            try {
                new PerformanceObserver((list) => {
                    for (const e of list.getEntries()) {
                        window.__cwv.lcp = Math.round(e.startTime);
                    }
                }).observe({ type: 'largest-contentful-paint', buffered: true });
            } catch {}
            try {
                new PerformanceObserver((list) => {
                    for (const e of list.getEntries()) {
                        if (!e.hadRecentInput) window.__cwv.cls += e.value;
                    }
                }).observe({ type: 'layout-shift', buffered: true });
            } catch {}
            try {
                new PerformanceObserver((list) => {
                    for (const e of list.getEntries()) {
                        window.__cwv.longTasks.push(Math.round(e.duration));
                    }
                }).observe({ type: 'longtask', buffered: true });
            } catch {}
        }"""
    )

    try:
        page.goto(base_url + route, wait_until="domcontentloaded", timeout=15000)
        page.wait_for_timeout(1800 if (route.startswith("/lab") or route.startswith("/visual")) else 800)
        load_ms = round((time.monotonic() - t0) * 1000)

        metrics = page.evaluate(
            """() => {
                const cwv = window.__cwv || { lcp: null, cls: 0, longTasks: [] };
                const nav = performance.getEntriesByType('navigation')[0];
                const ttfb = nav ? Math.round(nav.responseStart - nav.requestStart) : null;
                const dcl = nav ? Math.round(nav.domContentLoadedEventEnd) : null;
                const longTasks = cwv.longTasks || [];
                const longest = longTasks.length ? Math.max(...longTasks) : 0;
                const textLen = ((document.body && document.body.innerText) || '').trim().length;
                return {
                    lcp_ms: cwv.lcp,
                    cls: Number((cwv.cls || 0).toFixed(4)),
                    ttfb_ms: ttfb,
                    dcl_ms: dcl,
                    long_task_count: longTasks.length,
                    longest_task_ms: longest,
                    text_chars: textLen,
                };
            }"""
        )
    except Exception as exc:
        load_ms = round((time.monotonic() - t0) * 1000)
        page_errors.append(f"NAVIGATION_ERROR: {exc}")
        metrics = {
            "lcp_ms": None,
            "cls": None,
            "ttfb_ms": None,
            "dcl_ms": None,
            "long_task_count": 0,
            "longest_task_ms": 0,
            "text_chars": 0,
        }
    finally:
        page.remove_listener("console", on_console)
        page.remove_listener("pageerror", on_pageerror)
        page.remove_listener("response", on_response)
        page.remove_listener("requestfailed", on_request_failed)

    unique_404s = sorted(set(http_404s))
    unique_console = sorted(set(console_errors))
    unique_pageerrs = sorted(set(page_errors))
    unique_webgl = sorted(set(webgl_warnings))

    status = "PASS"
    if unique_pageerrs or unique_404s:
        status = "FAIL"
    elif unique_console or unique_webgl or (metrics["longest_task_ms"] or 0) > 500 or (metrics["lcp_ms"] or 0) > 2500:
        status = "WARN"

    return {
        "route": route,
        "status": status,
        "load_ms": load_ms,
        **metrics,
        "http_errors": unique_404s,
        "page_errors": unique_pageerrs,
        "console_errors": unique_console,
        "webgl_warnings_count": len(webgl_warnings),
        "webgl_sample": unique_webgl[:3],
        "failed_requests": sorted(set(failed_requests))[:10],
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Automated DevTools CWV + Error Audit")
    parser.add_argument("--base-url", default="", help="Live URL to audit instead of local dist/")
    parser.add_argument("--routes", default="", help="Comma-separated routes override")
    args = parser.parse_args()

    REPORTS_DIR.mkdir(parents=True, exist_ok=True)
    routes = [r.strip() for r in args.routes.split(",") if r.strip()] or DEFAULT_ROUTES

    server = None
    if args.base_url:
        base_url = args.base_url.rstrip("/")
    else:
        dist_dir = REPO_ROOT / "dist"
        server, _, port = start_server(dist_dir)
        base_url = f"http://127.0.0.1:{port}"

    results: list[dict[str, Any]] = []
    started = time.monotonic()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            page = context.new_page()
            for route in routes:
                results.append(audit_route(page, base_url, route))
            browser.close()
    finally:
        if server:
            server.shutdown()
            server.server_close()

    elapsed = round(time.monotonic() - started, 1)
    counts = {
        "pass": sum(1 for r in results if r["status"] == "PASS"),
        "warn": sum(1 for r in results if r["status"] == "WARN"),
        "fail": sum(1 for r in results if r["status"] == "FAIL"),
    }
    payload = {
        "generated_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "target": base_url,
        "elapsed_seconds": elapsed,
        "counts": counts,
        "results": results,
    }
    (REPORTS_DIR / "devtools-audit.json").write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")

    lines = [
        "# Automated DevTools & Core Web Vitals Report",
        "",
        f"- Generated: `{payload['generated_at_utc']}`",
        f"- Target: `{base_url}` | Elapsed: `{elapsed}s`",
        f"- Summary: **PASS `{counts['pass']}`** | **WARN `{counts['warn']}`** | **FAIL `{counts['fail']}`**",
        "",
        "| Route | Status | LCP (ms) | CLS | Longest Task (ms) | 404s | Page Errors | WebGL Warns |",
        "|---|---|---:|---:|---:|---:|---:|---:|",
    ]
    for r in results:
        lines.append(
            f"| `{r['route']}` | **{r['status']}** | {r['lcp_ms'] if r['lcp_ms'] is not None else '-'} | "
            f"{r['cls'] if r['cls'] is not None else '-'} | {r['longest_task_ms']} | "
            f"{len(r['http_errors'])} | {len(r['page_errors'])} | {r['webgl_warnings_count']} |"
        )
    failing = [r for r in results if r["http_errors"] or r["page_errors"] or r["console_errors"]]
    if failing:
        lines += ["", "## Top Findings", ""]
        for r in failing:
            lines.append(f"### `{r['route']}` ({r['status']})")
            for e in r["page_errors"][:5]:
                lines.append(f"- PageError: `{e}`")
            for e in r["http_errors"][:10]:
                lines.append(f"- HTTP: `{e}`")
            for e in r["console_errors"][:5]:
                lines.append(f"- Console: `{e}`")
            lines.append("")

    (REPORTS_DIR / "devtools-audit.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"DEVTOOLS AUDIT COMPLETE: PASS={counts['pass']} WARN={counts['warn']} FAIL={counts['fail']} ({elapsed}s)")
    print(f"Report: {REPORTS_DIR / 'devtools-audit.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
