#!/usr/bin/env python3
"""
Read-only Google Sheets CMS sync for Design Projects Dashboard.
- Authenticates via GOOGLE_SERVICE_ACCOUNT_JSON (raw JSON string or file path).
- Skips archived, hidden, and draft rows.
- Validates field character limits (title <= 48, short_title <= 24, summary <= 180, role <= 40).
- Scans for forbidden terms before overwriting content/cms_data.json.
- Exits non-zero on validation/auth failure so downstream patching/deploy stops.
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


def extract_rows(values: list[list[Any]], skip_statuses: set[str]) -> list[dict[str, str]]:
    if not values:
        return []
    header_idx = None
    for i, row in enumerate(values[:15]):
        norm = [normalize_header(c) for c in row]
        if any(k in norm for k in ("project", "title", "project_name", "name")):
            header_idx = i
            break
    if header_idx is None:
        header_idx = 0

    headers = [normalize_header(c) for c in values[header_idx]]
    items: list[dict[str, str]] = []

    for raw_row in values[header_idx + 1:]:
        if not any(str(c).strip() for c in raw_row):
            continue
        record: dict[str, str] = {}
        for col_idx, key in enumerate(headers):
            if not key:
                continue
            val = raw_row[col_idx] if col_idx < len(raw_row) else ""
            record[key] = str(val).strip()

        status = (record.get("status") or "").lower()
        if any(skip in status for skip in skip_statuses):
            continue

        title = (
            record.get("title")
            or record.get("project_name")
            or record.get("project")
            or record.get("name")
            or ""
        )
        if not title:
            continue

        short_title = (
            record.get("short_title")
            or record.get("short_name")
            or title[:24].strip()
        )
        summary = (
            record.get("summary")
            or record.get("description")
            or record.get("details")
            or ""
        )
        role = record.get("role") or record.get("category") or ""

        items.append({
            "title": title,
            "short_title": short_title,
            "summary": summary,
            "role": role,
            "status": record.get("status", ""),
            "priority": record.get("priority", ""),
            "client": record.get("client") or record.get("stakeholder") or "",
            "follow_up": record.get("follow_up") or record.get("next_follow_up") or "",
        })
    return items


def validate_projects(
    projects: list[dict[str, str]],
    limits: dict[str, int],
    forbidden_terms: list[str],
) -> list[str]:
    errors: list[str] = []
    for idx, proj in enumerate(projects, start=1):
        label = f"Row {idx} ({proj.get('title', 'untitled')})"
        for field, max_len in limits.items():
            val = proj.get(field, "")
            if len(val) > max_len:
                errors.append(
                    f"{label}: field '{field}' length {len(val)} exceeds limit {max_len}."
                )
        combined = " ".join(proj.values()).lower()
        for term in forbidden_terms:
            if term.lower() in combined:
                errors.append(f"{label}: contains forbidden term '{term}'.")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Design Projects Dashboard CMS.")
    parser.add_argument("--dry-run", action="store_true", help="Validate without overwriting cms_data.json")
    parser.add_argument("--input-json", default="", help="Optional local JSON file for offline validation tests")
    args = parser.parse_args()

    cfg = load_json(CONFIG_PATH)
    cms_cfg = cfg["cms"]
    limits: dict[str, int] = cms_cfg["field_limits"]
    forbidden: list[str] = cfg.get("forbidden_terms", [])
    skip_statuses = {s.lower() for s in cms_cfg.get("skip_statuses", ["archived", "hidden", "draft"])}
    out_path = REPO_ROOT / cms_cfg["output_path"]

    if args.input_json:
        data = load_json(Path(args.input_json))
        projects = data.get("projects", [])
    else:
        raw_creds = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
        if not raw_creds:
            print("ERROR: GOOGLE_SERVICE_ACCOUNT_JSON environment variable is missing.", file=sys.stderr)
            return 2

        try:
            from googleapiclient.discovery import build

            creds = load_credentials(raw_creds)
            service = build("sheets", "v4", credentials=creds, cache_discovery=False)
            spreadsheet_id = cms_cfg["spreadsheet_id"]
            sheet_name = cms_cfg["sheet_name"]
            result = (
                service.spreadsheets()
                .values()
                .get(spreadsheetId=spreadsheet_id, range=f"'{sheet_name}'!A1:M100")
                .execute()
            )
            values = result.get("values", [])
            projects = extract_rows(values, skip_statuses)
        except Exception as exc:
            print(f"ERROR: Google Sheets sync failed: {exc}", file=sys.stderr)
            return 3

    errors = validate_projects(projects, limits, forbidden)
    if errors:
        print("CMS VALIDATION FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    payload = {
        "schema_version": "1.0",
        "source_spreadsheet_id": cms_cfg["spreadsheet_id"],
        "synced_at_utc": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "project_count": len(projects),
        "projects": projects,
    }

    if args.dry_run:
        print(f"Dry-run OK: {len(projects)} valid active projects (no file written).")
        return 0

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {len(projects)} valid projects to {out_path.relative_to(REPO_ROOT)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
