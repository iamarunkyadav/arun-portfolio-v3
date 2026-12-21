#!/usr/bin/env python3
"""
Read-only Google Sheets CMS sync for Design Projects Dashboard.
- Reads ONLY the dedicated portfolio CMS tabs: CMS: Product, CMS: Visual, CMS: Lab.
- Reads dynamic blocked terms from the 'Blocked Terms' tab (merged with config.json).
- Auto-skips any row where LIVE? is FALSE, status is archived/hidden/draft, or
  the row contains a blocked/restricted term (logs a warning instead of crashing CI).
- Writes content/cms_data.json grouped by site + flat projects list + skipped audit log.
"""

from __future__ import annotations

import argparse
import datetime
import json
import os
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = REPO_ROOT / "automation" / "config.json"

SHEETS_SCOPE = "/".join([
    "https:", "", "www.googleapis.com", "auth", "spreadsheets.readonly"
])


def load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def load_credentials(raw_env: str):
    from google.oauth2 import service_account

    if not raw_env:
        raise ValueError("GOOGLE_SERVICE_ACCOUNT_JSON is not set.")

    candidate = Path(raw_env).expanduser()
    if candidate.is_file():
        info = json.loads(candidate.read_text(encoding="utf-8"))
    else:
        info = json.loads(raw_env)

    return service_account.Credentials.from_service_account_info(
        info, scopes=[SHEETS_SCOPE]
    )


def normalize_header(h: str) -> str:
    return "".join(ch.lower() if ch.isalnum() else "_" for ch in str(h)).strip("_")


def fetch_tab_values(service: Any, spreadsheet_id: str, tab_name: str, cell_range: str = "A1:P200") -> list[list[Any]]:
    result = (
        service.spreadsheets()
        .values()
        .get(spreadsheetId=spreadsheet_id, range=f"'{tab_name}'!{cell_range}")
        .execute()
    )
    return result.get("values", [])


def fetch_blocked_terms(service: Any, spreadsheet_id: str, tab_name: str, fallback_terms: list[str]) -> list[str]:
    terms: list[str] = [t.strip().lower() for t in fallback_terms if t.strip()]
    if not tab_name:
        return sorted(set(terms))
    try:
        values = fetch_tab_values(service, spreadsheet_id, tab_name, "A1:D200")
    except Exception as exc:
        print(f"WARNING: Could not read '{tab_name}' tab ({exc}); using config.json forbidden_terms.")
        return sorted(set(terms))

    if not values:
        return sorted(set(terms))

    header_idx = 0
    term_col = 0
    for i, row in enumerate(values[:10]):
        norm = [normalize_header(c) for c in row]
        for col_i, h in enumerate(norm):
            if h in ("term", "blocked_term", "restricted_term", "keyword", "word"):
                header_idx = i
                term_col = col_i
                break

    for row in values[header_idx + 1:]:
        if term_col < len(row):
            val = str(row[term_col]).strip().lower()
            if val and val not in ("term", "blocked term", "restricted term"):
                terms.append(val)

    return sorted(set(terms))


def parse_bool(raw: str, default: bool = True) -> bool:
    val = str(raw).strip().lower()
    if val in ("true", "yes", "1", "y", "live"):
        return True
    if val in ("false", "no", "0", "n"):
        return False
    return default


def extract_cms_rows(
    values: list[list[Any]],
    site_key: str,
    skip_statuses: set[str],
    blocked_terms: list[str],
    limits: dict[str, int],
    auto_skip_blocked: bool,
) -> tuple[list[dict[str, str]], list[dict[str, str]]]:
    if not values:
        return [], []

    header_idx = None
    for i, row in enumerate(values[:15]):
        norm = [normalize_header(c) for c in row]
        if any(k in norm for k in ("display_title", "source_project", "project_name", "title")):
            header_idx = i
            break
    if header_idx is None:
        header_idx = 0

    headers = [normalize_header(c) for c in values[header_idx]]
    active_items: list[dict[str, str]] = []
    skipped_items: list[dict[str, str]] = []

    for row_num, raw_row in enumerate(values[header_idx + 1:], start=header_idx + 2):
        if not any(str(c).strip() for c in raw_row):
            continue

        record: dict[str, str] = {}
        for col_idx, key in enumerate(headers):
            if not key:
                continue
            val = raw_row[col_idx] if col_idx < len(raw_row) else ""
            record[key] = " ".join(str(val).split()).strip()

        title = (
            record.get("display_title")
            or record.get("source_project")
            or record.get("title")
            or record.get("project_name")
            or ""
        )
        if not title:
            continue

        status = (record.get("status") or "").lower()
        if any(skip in status for skip in skip_statuses):
            skipped_items.append({"site": site_key, "row": str(row_num), "title": title, "reason": f"status={status}"})
            continue

        live_raw = record.get("live", record.get("live_", ""))
        if live_raw != "" and not parse_bool(live_raw, default=True):
            skipped_items.append({"site": site_key, "row": str(row_num), "title": title, "reason": "live=FALSE"})
            continue

        combined = " ".join(record.values()).lower()
        hit_term = next((t for t in blocked_terms if t and t in combined), None)
        if hit_term:
            msg = f"WARNING: Auto-skipped {site_key} row {row_num} ('{title}') due to blocked term."
            if auto_skip_blocked:
                print(msg)
                skipped_items.append({
                    "site": site_key,
                    "row": str(row_num),
                    "title": title,
                    "reason": "blocked_term",
                })
                continue
            raise ValueError(msg)

        short_title = (record.get("short_title") or title)[: limits.get("short_title", 32)].strip()
        summary = record.get("brief_1_2_lines") or record.get("brief") or record.get("summary") or ""
        role = record.get("role_1_line_scope") or record.get("role") or ""
        featured_raw = record.get("featured", record.get("featured_", ""))

        item = {
            "site": site_key,
            "rank": record.get("rank", ""),
            "featured": "true" if parse_bool(featured_raw, default=False) else "false",
            "title": title,
            "short_title": short_title,
            "source_project": record.get("source_project", title),
            "year": record.get("year_scale") or record.get("year") or "",
            "role": role,
            "summary": summary,
            "build": record.get("build_2_3_lines") or record.get("build") or "",
            "outcome": record.get("result_outcome") or record.get("outcome") or "",
            "link": record.get("link_archive") or record.get("link") or "",
            "status": record.get("status", ""),
            "value_score": record.get("value_score", ""),
        }

        for field, max_len in limits.items():
            if len(item.get(field, "")) > max_len:
                print(
                    f"WARNING: {site_key} row {row_num} ('{title}') field '{field}' "
                    f"length {len(item[field])} exceeds soft limit {max_len}."
                )

        active_items.append(item)

    return active_items, skipped_items


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Design Projects Dashboard CMS tabs.")
    parser.add_argument("--dry-run", action="store_true", help="Validate without overwriting cms_data.json")
    args = parser.parse_args()

    cfg = load_json(CONFIG_PATH)
    cms_cfg = cfg["cms"]
    limits: dict[str, int] = cms_cfg.get("field_limits", {})
    skip_statuses = {s.lower() for s in cms_cfg.get("skip_statuses", ["archived", "hidden", "draft"])}
    auto_skip_blocked = bool(cms_cfg.get("auto_skip_blocked_rows", True))
    sheet_tabs: dict[str, str] = cms_cfg.get("sheet_tabs", {
        "product": "CMS: Product",
        "visual": "CMS: Visual",
        "lab": "CMS: Lab",
    })
    blocked_tab = cms_cfg.get("blocked_terms_tab", "Blocked Terms")
    out_path = REPO_ROOT / cms_cfg["output_path"]

    raw_creds = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw_creds:
        print("ERROR: GOOGLE_SERVICE_ACCOUNT_JSON environment variable is missing.", file=sys.stderr)
        return 2

    try:
        from googleapiclient.discovery import build

        creds = load_credentials(raw_creds)
        service = build("sheets", "v4", credentials=creds, cache_discovery=False)
        spreadsheet_id = cms_cfg["spreadsheet_id"]

        blocked_terms = fetch_blocked_terms(
            service, spreadsheet_id, blocked_tab, cfg.get("forbidden_terms", [])
        )
        print(f"Loaded {len(blocked_terms)} blocked term(s) (auto_skip={auto_skip_blocked}).")

        sites_data: dict[str, list[dict[str, str]]] = {}
        all_projects: list[dict[str, str]] = []
        all_skipped: list[dict[str, str]] = []

        for site_key, tab_name in sheet_tabs.items():
            values = fetch_tab_values(service, spreadsheet_id, tab_name, "A1:P200")
            active, skipped = extract_cms_rows(
                values, site_key, skip_statuses, blocked_terms, limits, auto_skip_blocked
            )
            sites_data[site_key] = active
            all_projects.extend(active)
            all_skipped.extend(skipped)
            print(f"  - {tab_name}: {len(active)} live, {len(skipped)} skipped")

    except Exception as exc:
        print(f"ERROR: Google Sheets sync failed: {exc}", file=sys.stderr)
        return 3

    payload = {
        "schema_version": "1.1",
        "source_spreadsheet_id": cms_cfg["spreadsheet_id"],
        "source_tabs": sheet_tabs,
        "synced_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "project_count": len(all_projects),
        "skipped_count": len(all_skipped),
        "sites": sites_data,
        "projects": all_projects,
        "skipped_rows": all_skipped,
    }

    if args.dry_run:
        print(f"Dry-run OK: {len(all_projects)} live projects across {len(sheet_tabs)} CMS tabs.")
        return 0

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {len(all_projects)} live projects ({len(all_skipped)} skipped) to {out_path.relative_to(REPO_ROOT)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
