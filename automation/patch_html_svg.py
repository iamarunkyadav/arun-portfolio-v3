#!/usr/bin/env python3
"""
Deterministic HTML/SVG DOM patcher using BeautifulSoup4 (lxml).
- Reads rules from content/replacements.json (no fragile regex on split-span HTML).
- Handles Product split-span <h1>, nav dropdowns, project cards, case-study <h1>.
- Handles Lab SVG aria-labels, privacy-policy copy, viewport meta, double prefixes,
  and Product @font-face CSS paths.
- Preserves existing route slugs to prevent 404s.
"""

from __future__ import annotations

import argparse
import glob
import json
import sys
from pathlib import Path
from typing import Any

from bs4 import BeautifulSoup, NavigableString

REPO_ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = REPO_ROOT / "automation" / "config.json"
REPLACEMENTS_PATH = REPO_ROOT / "content" / "replacements.json"


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def resolve_scope(dist_dir: Path, scope: str) -> list[Path]:
    pattern = str(dist_dir / scope)
    return sorted(Path(p) for p in glob.glob(pattern, recursive=True) if Path(p).is_file())


def fix_viewport_dom(soup: BeautifulSoup) -> int:
    changes = 0
    for meta in soup.find_all("meta", attrs={"name": lambda v: v and v.lower() == "viewport"}):
        content = meta.get("content", "")
        if "initial-scale=1" not in content.lower():
            meta["content"] = "width=device-width, initial-scale=1, viewport-fit=cover"
            changes += 1
    return changes


def fix_double_prefix_attrs(soup: BeautifulSoup) -> int:
    changes = 0
    for tag in soup.find_all(True):
        for attr in ("href", "src", "poster", "data-src"):
            val = tag.get(attr)
            if not isinstance(val, str):
                continue
            new_val = val
            for sub in ("lab", "product", "visual"):
                double = f"/{sub}/{sub}/"
                while double in new_val:
                    new_val = new_val.replace(double, f"/{sub}/")
            if new_val != val:
                tag[attr] = new_val
                changes += 1
    return changes


def apply_selector_rule(soup: BeautifulSoup, rule: dict[str, Any]) -> int:
    selector = rule["selector"]
    action = rule["action"]
    changes = 0
    nodes = soup.select(selector)

    for node in nodes:
        if action == "set_attr":
            attr = rule["attr"]
            val = rule["value"]
            if node.get(attr) != val:
                node[attr] = val
                changes += 1
        elif action == "set_inner_html":
            frag = BeautifulSoup(rule["value"], "lxml")
            new_contents = list(frag.body.contents) if frag.body else []
            rendered = "".join(str(c) for c in new_contents)
            current = "".join(str(c) for c in node.contents)
            if current.strip() != rendered.strip():
                node.clear()
                for child in new_contents:
                    node.append(child)
                changes += 1
        elif action == "map_text":
            mapping: dict[str, str] = rule["map"]
            txt = node.get_text(strip=True)
            if txt in mapping:
                node.string = mapping[txt]
                changes += 1
        elif action == "replace_text_contains":
            needle = rule["contains"]
            val = rule["value"]
            if needle in node.get_text():
                node.string = val
                changes += 1
        elif action == "map_text_nodes":
            mapping = rule["map"]
            for descendant in list(node.descendants):
                if isinstance(descendant, NavigableString):
                    orig = str(descendant)
                    updated = orig
                    for old, new in mapping.items():
                        if old in updated:
                            updated = updated.replace(old, new)
                    if updated != orig:
                        descendant.replace_with(updated)
                        changes += 1
    return changes


def apply_global_text_nodes(soup: BeautifulSoup, pairs: list[dict[str, str]]) -> int:
    changes = 0
    skip_tags = {"script", "style", "noscript"}
    for node in list(soup.find_all(string=True)):
        parent_name = node.parent.name if node.parent else ""
        if parent_name in skip_tags:
            continue
        orig = str(node)
        updated = orig
        for pair in pairs:
            old, new = pair["old"], pair["new"]
            if old in updated:
                updated = updated.replace(old, new)
        if updated != orig:
            node.replace_with(updated)
            changes += 1
    return changes


def patch_product_css(dist_dir: Path, font_map: list[dict[str, str]], dry_run: bool) -> int:
    css_path = dist_dir / "product/_astro/Layout.DfNT2NHB.css"
    if not css_path.exists():
        return 0
    css = css_path.read_text(encoding="utf-8", errors="ignore")
    orig = css
    changes = 0
    for item in font_map:
        old, new = item["old"], item["new"]
        if old in css:
            css = css.replace(old, new)
            changes += 1
    if not dry_run and css != orig:
        css_path.write_text(css, encoding="utf-8")
    return changes


def main() -> int:
    parser = argparse.ArgumentParser(description="Patch HTML/SVG files via BeautifulSoup DOM selectors.")
    parser.add_argument("--dry-run", action="store_true", help="Report changes without writing files")
    args = parser.parse_args()

    cfg = load_json(CONFIG_PATH)
    repl = load_json(REPLACEMENTS_PATH)
    dist_dir = REPO_ROOT / cfg["dist_dir"]

    if not dist_dir.is_dir():
        print(f"ERROR: dist directory not found: {dist_dir}", file=sys.stderr)
        return 1

    rules_by_file: dict[Path, list[dict[str, Any]]] = {}
    for rule in repl.get("html_selectors", []):
        for target in resolve_scope(dist_dir, rule["scope"]):
            rules_by_file.setdefault(target, []).append(rule)

    all_html = sorted(dist_dir.rglob("*.html"))
    total_files_changed = 0
    total_edits = 0
    global_pairs = repl.get("text_replacements", [])

    for html_path in all_html:
        raw = html_path.read_text(encoding="utf-8", errors="ignore")
        soup = BeautifulSoup(raw, "lxml")

        file_edits = 0
        file_edits += fix_viewport_dom(soup)
        file_edits += fix_double_prefix_attrs(soup)
        for rule in rules_by_file.get(html_path, []):
            file_edits += apply_selector_rule(soup, rule)
        file_edits += apply_global_text_nodes(soup, global_pairs)

        if file_edits > 0:
            total_files_changed += 1
            total_edits += file_edits
            if not args.dry_run:
                html_path.write_text(str(soup), encoding="utf-8")

    css_edits = patch_product_css(dist_dir, repl.get("product_font_map", []), args.dry_run)
    total_edits += css_edits

    mode = "DRY-RUN" if args.dry_run else "APPLIED"
    print(
        f"[{mode}] HTML scanned={len(all_html)} files_changed={total_files_changed} "
        f"css_font_fixes={css_edits} total_edits={total_edits}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
