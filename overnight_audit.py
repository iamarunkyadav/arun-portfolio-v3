#!/usr/bin/env python3
"""
DEPRECATED: Replaced by automation/ pipeline (.github/workflows/portfolio-ci.yml,
sync_cms.py, patch_html_svg.py, patch_js_ast.mjs, qa_playwright.py, deploy_guard.py).
Kept temporarily for rollback reference only. Do not run in production loops.

Overnight Portfolio Audit, Safe Auto-Fix, Deploy & Live Route Verifier
Target: /Users/arunkyadav/Documents/GitHub/arun-portfolio-v3
Usage:
  python3 overnight_audit.py              # Run 3 passes + auto-deploy + live route check
  python3 overnight_audit.py --dry-run    # Run 1 pass audit only (no edits, no deploy)
  python3 overnight_audit.py --passes 5   # Custom pass count
"""

import argparse
import datetime
import glob
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

REPO_DIR = "/Users/arunkyadav/Documents/GitHub/arun-portfolio-v3"
DIST_DIR = os.path.join(REPO_DIR, "dist")
REPORT_PATH = os.path.join(REPO_DIR, "overnight-report.md")
LOG_PATH = os.path.join(REPO_DIR, "overnight-audit.log")
NODE_BIN = "/opt/homebrew/bin/node"
NPX_BIN = "/opt/homebrew/bin/npx"

# Verified Arun Kumar Yadav copy replacements (safe visible-text swaps only).
# Strictly excludes any banned employer names (Encriss Technologies, Scope Entertainment).
TEXT_REPLACEMENTS = [
    ("hello@rekhchandsahu.com", "iamarunkyadav@gmail.com"),
    ("hello.rekhchand@gmail.com", "iamarunkyadav@gmail.com"),
    ("rekhchandsahu", "iamarunkyadav"),
    ("rekhchand_design", "iamarunkyadav"),
    ("rekhchandsahu.com", "iamarunkyadav.com"),
    ("Rekhchand Sahu", "Arun K. Yadav"),
    ("hello@stabondar.com", "iamarunkyadav@gmail.com"),
    ("Stas Bondar", "Arun Yadav"),
    ("stabondar.com", "iamarunkyadav.com"),
    ("HALF OF THE JOURNAL", "ARUN VISUAL JOURNAL"),
    ("Half of Eight", "Arun K. Yadav"),
    ("halfof8.com", "iamarunkyadav.com"),
    ("Loopsii", "Unblox"),
]

# Employer anonymization safety check (must be 0 everywhere in dist/)
FORBIDDEN_TERMS = ["encriss", "scope entertainment"]

# Watchlist for leftover placeholder mentions reported in morning audit
PLACEHOLDER_WATCH = [
    "stabondar",
    "stas bondar",
    "rekhchand",
    "half of eight",
    "halfof8",
    "loopsii",
    "creative developer",
    "independent of the year",
]

MISSING_LAB_WEBGL_ASSETS = [
    "Video-mask.BiUbVwq1.png",
    "logo-mask.Sz_JTJ3U.svg",
    "cloud.7X8VmfOr.png",
    "noise.rhdFmL1a.webp",
    "logo.B65Wliuk.glb",
    "model-1.B_txL4GN.glb",
]


def log(msg: str) -> None:
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def get_all_routes() -> list[str]:
    """Return every live route backed by an index.html inside dist/."""
    routes = []
    for root, _, files in os.walk(DIST_DIR):
        if "index.html" in files:
            rel = os.path.relpath(root, DIST_DIR)
            if rel == ".":
                routes.append("/")
            else:
                routes.append("/" + rel.replace(os.sep, "/") + "/")
    return sorted(set(routes))


def fix_viewport(html: str) -> tuple[str, int]:
    pat = re.compile(
        r'<meta\s+name=["\']viewport["\']\s+content=["\']width=device-width["\'](\s+data-next-head=["\']["\'])?\s*/?>',
        re.I,
    )
    return pat.subn(
        lambda m: f'<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"{m.group(1) or ""}>',
        html,
    )


def fix_double_prefixes(text: str) -> tuple[str, int]:
    total = 0
    for sub in ("lab", "product", "visual"):
        text, n = re.subn(rf"/{sub}/{sub}/", f"/{sub}/", text)
        total += n
    return text, total


def fix_lab_preload(text: str) -> tuple[str, int]:
    if not ("modulepreload" in text or "vite:preloadError" in text or "__vite__mapDeps" in text):
        return text, 0
    pat = re.compile(r'return\s*([`"\'])/\1\s*\+\s*([a-zA-Z0-9_$]+)')
    def repl(m):
        q, var = m.group(1), m.group(2)
        return f"return {q}/lab/{q}+{var}.replace(/^\\/?(?:lab\\/)?/,{q}{q})"
    return pat.subn(repl, text)


def fix_product_font_urls(css: str) -> tuple[str, int]:
    font_map = [
        ('url(../_astro/Instrument Serif-Ultralight.fq-4W-Eu.woff2)format("woff2")', 'url("/fonts/instrument-serif-regular.ttf") format("truetype")'),
        ('url(../_astro/Instrument Serif-UltralightItalic.DRFp7sTr.woff2)format("woff2")', 'url("/fonts/instrument-serif-italic.ttf") format("truetype")'),
        ('url(../_astro/Sora-Regular.978PBIaN.woff2)format("woff2")', 'url("/fonts/sora-var.ttf") format("truetype")'),
        ('url(../_astro/Sora-Book.8gtBOkHq.woff2)format("woff2")', 'url("/fonts/sora-var.ttf") format("truetype")'),
        ('url(../_astro/Geist Mono-Regular.CcDbH3Bk.woff2)format("woff2")', 'url("/fonts/geist-mono-var.ttf") format("truetype")'),
    ]
    n = 0
    for old, new in font_map:
        if old in css:
            css = css.replace(old, new)
            n += 1
    return css, n


def run_pass(pass_num: int, dry_run: bool) -> dict:
    log(f"--- Pass {pass_num} started (dry_run={dry_run}) ---")
    stats = {
        "pass": pass_num,
        "html_files": 0,
        "viewport_fixes": 0,
        "double_prefix_fixes": 0,
        "preload_fixes": 0,
        "font_fixes": 0,
        "text_replacements": 0,
        "js_checked": 0,
        "js_errors": [],
        "forbidden_hits": [],
        "placeholder_hits": {},
        "missing_viewport": [],
        "broken_product_font_urls": 0,
        "unrebased_astro_refs": [],
        "missing_lab_webgl": [],
    }

    for hp in sorted(glob.glob(os.path.join(DIST_DIR, "**/*.html"), recursive=True)):
        stats["html_files"] += 1
        rel = os.path.relpath(hp, DIST_DIR)
        with open(hp, "r", encoding="utf-8", errors="ignore") as f:
            txt = f.read()
        orig = txt

        txt, n_vp = fix_viewport(txt)
        stats["viewport_fixes"] += n_vp

        txt, n_dp = fix_double_prefixes(txt)
        stats["double_prefix_fixes"] += n_dp

        if rel.startswith("lab" + os.sep):
            txt, n_pl = fix_lab_preload(txt)
            stats["preload_fixes"] += n_pl

        for old, new in TEXT_REPLACEMENTS:
            if old in txt:
                count = txt.count(old)
                txt = txt.replace(old, new)
                stats["text_replacements"] += count

        if not dry_run and txt != orig:
            with open(hp, "w", encoding="utf-8") as f:
                f.write(txt)

        low = txt.lower()
        for term in FORBIDDEN_TERMS:
            if term in low:
                stats["forbidden_hits"].append(f"{rel}: '{term}'")

        for term in PLACEHOLDER_WATCH:
            c = low.count(term)
            if c > 0:
                stats["placeholder_hits"][term] = stats["placeholder_hits"].get(term, 0) + c

        if os.path.basename(hp) == "index.html" and "initial-scale=1" not in low:
            stats["missing_viewport"].append(rel)

        for sub in ("lab", "product"):
            if rel.startswith(sub + os.sep):
                hits = re.findall(rf"(?<!/{sub})/_astro/[^\s\"'`)]+", txt)
                if hits:
                    stats["unrebased_astro_refs"].append(f"{rel}: {len(hits)}")

    pcss = os.path.join(DIST_DIR, "product/_astro/Layout.DfNT2NHB.css")
    if os.path.exists(pcss):
        with open(pcss, "r", encoding="utf-8", errors="ignore") as f:
            css = f.read()
        css, n_f = fix_product_font_urls(css)
        stats["font_fixes"] += n_f
        if not dry_run and n_f > 0:
            with open(pcss, "w", encoding="utf-8") as f:
                f.write(css)
        stats["broken_product_font_urls"] = len(re.findall(r"url\([^)]*_astro[^)]*\)", css))

    if os.path.exists(NODE_BIN):
        for jp in sorted(glob.glob(os.path.join(DIST_DIR, "lab/_astro/*.js"))):
            with open(jp, "r", encoding="utf-8", errors="ignore") as f:
                js = f.read()
            js_new, n_pl = fix_lab_preload(js)
            if n_pl > 0:
                stats["preload_fixes"] += n_pl
                if not dry_run:
                    with open(jp, "w", encoding="utf-8") as f:
                        f.write(js_new)

        for sub in ("lab", "product"):
            for jp in sorted(glob.glob(os.path.join(DIST_DIR, f"{sub}/_astro/*.js"))):
                stats["js_checked"] += 1
                res = subprocess.run([NODE_BIN, "--check", jp], capture_output=True, text=True)
                if res.returncode != 0:
                    stats["js_errors"].append(f"{os.path.relpath(jp, DIST_DIR)}: {res.stderr.strip()[:160]}")

    for asset in MISSING_LAB_WEBGL_ASSETS:
        if not os.path.exists(os.path.join(DIST_DIR, "lab/_astro", asset)):
            stats["missing_lab_webgl"].append(asset)

    log(
        f"Pass {pass_num} done: html={stats['html_files']} "
        f"vp_fix={stats['viewport_fixes']} preload_fix={stats['preload_fixes']} "
        f"font_fix={stats['font_fixes']} text_fix={stats['text_replacements']} "
        f"js_err={len(stats['js_errors'])} forbidden={len(stats['forbidden_hits'])}"
    )
    return stats


def deploy_vercel() -> tuple[bool, str, str]:
    log("Starting Vercel production deploy...")
    res = subprocess.run(
        [NPX_BIN, "vercel", "--prod", "--yes"],
        cwd=REPO_DIR,
        capture_output=True,
        text=True,
    )
    output = (res.stdout or "") + "\n" + (res.stderr or "")
    deployed_url = ""
    urls = re.findall(r"https://[a-zA-Z0-9._-]+", output)
    for u in reversed(urls):
        if "vercel.app" in u:
            deployed_url = u.rstrip("/")
            break
    if res.returncode == 0:
        log(f"Vercel deploy succeeded. URL: {deployed_url or 'check output'}")
        return True, output.strip()[-1500:], deployed_url
    log(f"Vercel deploy FAILED (exit {res.returncode}).")
    return False, output.strip()[-1500:], deployed_url


def check_live_routes(base_url: str, routes: list[str]) -> list[tuple[str, str, int]]:
    log(f"Checking {len(routes)} live routes on {base_url} (via curl) ...")
    results = []
    for route in routes:
        url = base_url.rstrip("/") + route
        res = subprocess.run(
            ["/usr/bin/curl", "-sS", "--max-time", "15", "-o", "/dev/null", "-w", "%{http_code} %{size_download}", url],
            capture_output=True,
            text=True,
        )
        if res.returncode == 0 and res.stdout.strip():
            parts = res.stdout.strip().split()
            code = parts[0]
            size = int(float(parts[1])) if len(parts) > 1 else 0
            results.append((route, code, size))
        else:
            err = (res.stderr or "curl failed").strip()[:40]
            results.append((route, f"ERR {err}", 0))
    ok = sum(1 for _, st, _ in results if st == "200")
    log(f"Live route check complete: {ok}/{len(results)} returned HTTP 200")
    return results


def write_report(
    pass_results: list[dict],
    deployed: bool | None,
    deploy_out: str,
    deployed_url: str,
    live_results: list[tuple[str, str, int]],
) -> None:
    now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    last = pass_results[-1]
    lines = [
        "# Overnight Portfolio Audit Report",
        "",
        f"Generated: {now}",
        f"Repository: `{REPO_DIR}`",
        f"Total passes run: {len(pass_results)}",
        f"HTML files scanned per pass: {last['html_files']}",
        f"JS files syntax-checked per pass: {last['js_checked']}",
        "",
        "## Pass Summary",
        "",
        "| Pass | Viewport Fixes | Preload Fixes | Font Fixes | Text Fixes | JS Errors | Forbidden Hits |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in pass_results:
        lines.append(
            f"| {s['pass']} | {s['viewport_fixes']} | {s['preload_fixes']} | "
            f"{s['font_fixes']} | {s['text_replacements']} | {len(s['js_errors'])} | {len(s['forbidden_hits'])} |"
        )

    lines += [
        "",
        "## Health Checks (Final Pass)",
        f"- Missing `initial-scale=1` viewport tags: {len(last['missing_viewport'])}",
        f"- Broken Product `_astro` font URLs: {last['broken_product_font_urls']}",
        f"- Un-rebased `/_astro/` HTML refs: {len(last['unrebased_astro_refs'])}",
        f"- Forbidden employer mentions (must be 0): {len(last['forbidden_hits'])}",
        f"- JS syntax errors: {len(last['js_errors'])}",
    ]

    if last["js_errors"]:
        lines += ["", "### JS Errors"] + [f"- `{e}`" for e in last["js_errors"][:20]]
    if last["forbidden_hits"]:
        lines += ["", "### Forbidden Term Hits (URGENT)"] + [f"- `{e}`" for e in last["forbidden_hits"]]
    if last["unrebased_astro_refs"]:
        lines += ["", "### Un-rebased `/_astro/` Refs"] + [f"- `{e}`" for e in last["unrebased_astro_refs"]]

    lines += ["", "### Remaining Placeholder Watchlist (Review Manually)"]
    if last["placeholder_hits"]:
        for k, v in sorted(last["placeholder_hits"].items(), key=lambda x: -x[1]):
            lines.append(f"- `{k}`: {v} occurrences across HTML files")
    else:
        lines.append("- None found.")

    lines += ["", "### Missing Lab WebGL Assets"]
    if last["missing_lab_webgl"]:
        for a in last["missing_lab_webgl"]:
            lines.append(f"- `lab/_astro/{a}`")
    else:
        lines.append("- All checked assets present.")

    lines += ["", "## Auto-Deploy Status"]
    if deployed is None:
        lines.append("- Skipped (`--dry-run` or blocked by errors).")
    elif deployed:
        lines.append(f"- **Succeeded** (`vercel --prod --yes`). Live URL: `{deployed_url}`")
    else:
        lines.append("- **Failed** (`vercel --prod --yes`).")
    if deploy_out:
        lines += ["", "```text", deploy_out, "```"]

    if live_results:
        ok = sum(1 for _, st, _ in live_results if st == "200")
        lines += [
            "",
            f"## Live Route Check ({ok}/{len(live_results)} HTTP 200)",
            "",
            "| Route | Status | Bytes |",
            "| --- | --- | --- |",
        ]
        for route, status, size in live_results:
            lines.append(f"| `{route}` | {status} | {size} |")

    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    log(f"Report written to {REPORT_PATH}")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--passes", type=int, default=3)
    parser.add_argument("--delay", type=int, default=2)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--no-deploy", action="store_true")
    parser.add_argument("--url", default="")
    args = parser.parse_args()

    pass_results = []
    for i in range(1, args.passes + 1):
        pass_results.append(run_pass(i, args.dry_run))
        if i < args.passes and args.delay > 0:
            time.sleep(args.delay)

    last = pass_results[-1]
    safe_to_deploy = (
        not args.dry_run
        and not args.no_deploy
        and len(last["js_errors"]) == 0
        and len(last["forbidden_hits"]) == 0
    )

    deployed = None
    deploy_out = ""
    deployed_url = args.url
    live_results = []
    if safe_to_deploy:
        deployed, deploy_out, detected_url = deploy_vercel()
        if not deployed_url:
            deployed_url = detected_url
        if deployed and deployed_url:
            time.sleep(5)
            live_results = check_live_routes(deployed_url, get_all_routes())
    elif not args.dry_run and not args.no_deploy:
        log("Auto-deploy skipped because JS errors or forbidden term hits were detected.")

    write_report(pass_results, deployed, deploy_out, deployed_url, live_results)
    return 0


if __name__ == "__main__":
    sys.exit(main())
