import fallbackBundle from "@/data/fallback-cms.json";
import type { FallbackCmsBundle, ProjectItem, RoomCmsPayload, RoomKey } from "./types";

const bundle = fallbackBundle as FallbackCmsBundle;

const DEFAULT_SHEET_ID = "1tlbtgSP_bTU21MvZs44UNCoRMtbI8oN4BH0UuChv2Os";
const DEFAULT_ARCHIVE_URL = "https://photos.app.goo.gl/p54H7x8qSmV3nDZM6";

const TAB_CANDIDATES: Record<RoomKey, string[]> = {
  product: ["CMS: Product", "CMS Product"],
  visual: ["CMS: Visual", "CMS Visual"],
  lab: ["CMS: Lab", "CMS Lab"],
};

const FORBIDDEN_EMPLOYERS = [
  "encriss technologies",
  "encriss",
  "theretailgrid",
  "the retail grid",
  "scope entertainment",
  "the 3am project",
];

const LOCAL_IMAGE_MAP: Record<string, string> = {
  "preschool-talks-web": "/images/preschool.jpg",
  "iprotax brand & icon system": "/images/iprotax.jpg",
  "alpha music festival 5.0": "/images/alpha.jpg",
  "glace winter music festival 2026": "/images/glace.jpg",
  "decodedance & club campaign series": "/images/parul.jpg",
  "the clean mithai": "/images/mithai.jpg",
  "statement denim": "/images/denim.jpg",
  "kinder panda school": "/images/kinder.jpg",
  "planet pets, amani club & masoom rajwani": "/images/planet.jpg",
  "obsidian vector cad": "/images/lab_hero.jpg",
  "unblox cad & 3d printing": "/images/cam_still.jpg",
  "priya's digital wedding invite": "/images/priya.jpg",
};

function sanitizeText(raw: unknown): string {
  if (raw === null || raw === undefined) return "";
  let s = String(raw)
    .replace(/\r\n/g, " ")
    .replace(/\n/g, " ")
    .replace(/\u2014/g, "-")
    .replace(/\u2013/g, "-")
    .replace(/\s+/g, " ")
    .trim();

  const lower = s.toLowerCase();
  for (const term of FORBIDDEN_EMPLOYERS) {
    if (lower.includes(term)) {
      const rx = new RegExp(term, "gi");
      s = s.replace(rx, "Confidential Partner");
    }
  }
  return s;
}

function parseBool(raw: unknown): boolean {
  if (typeof raw === "boolean") return raw;
  const s = String(raw ?? "").trim().toLowerCase();
  return s === "true" || s === "yes" || s === "1";
}

function parseScore(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.round(raw);
  }
  const s = String(raw ?? "").trim();
  if (!s || s === "-") return null;
  const n = Number(s);
  return Number.isFinite(n) ? Math.round(n) : null;
}

function makeSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function inferClientLabel(room: RoomKey, title: string, status: string): string {
  if (status.toLowerCase() === "confidential") return "Confidential Client";
  if (room === "visual") return "Public Campaign";
  if (title.toLowerCase().includes("nid") || title.toLowerCase().includes("unblox")) {
    return "NID / Independent";
  }
  return "Independent / Studio";
}

function parseSheetRows(values: unknown[][], room: RoomKey): ProjectItem[] {
  // Expected Columns B..N mapped from range B6:N50:
  // 0: RANK, 1: LIVE?, 2: FEATURED?, 3: SOURCE PROJECT, 4: DISPLAY TITLE,
  // 5: YEAR / SCALE, 6: ROLE / 1-LINE SCOPE, 7: BRIEF, 8: BUILD,
  // 9: RESULT / OUTCOME, 10: LINK / ARCHIVE, 11: STATUS, 12: VALUE SCORE
  const parsed: ProjectItem[] = [];
  for (let i = 0; i < values.length; i++) {
    const row = values[i] ?? [];
    const title = sanitizeText(row[4]);
    if (!title) continue;

    const live = parseBool(row[1]);
    if (!live) continue;

    const rankNum = Number(row[0]);
    const rank = Number.isFinite(rankNum) && rankNum > 0 ? Math.round(rankNum) : parsed.length + 1;
    const status = sanitizeText(row[11]) || "Live";
    const slug = makeSlug(title);
    const linkClean = sanitizeText(row[10]);

    parsed.push({
      id: `${room}-${rank}-${slug.slice(0, 24)}`,
      room,
      slug,
      rank,
      live,
      featured: parseBool(row[2]),
      title,
      yearScale: sanitizeText(row[5]),
      roleScope: sanitizeText(row[6]),
      brief: sanitizeText(row[7]),
      build: sanitizeText(row[8]),
      result: sanitizeText(row[9]),
      link: linkClean.startsWith("http") ? linkClean : null,
      status,
      clientLabel: inferClientLabel(room, title, status),
      valueScore: parseScore(row[12]),
      image: LOCAL_IMAGE_MAP[title.toLowerCase()] ?? null,
      sourceProject: status.toLowerCase() === "confidential" ? "Confidential" : sanitizeText(row[3]),
    });
  }

  return parsed.sort((a, b) => a.rank - b.rank);
}

export async function getRoomCmsData(room: RoomKey): Promise<RoomCmsPayload> {
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY?.trim();
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() || DEFAULT_SHEET_ID;
  const archiveUrl = process.env.NEXT_PUBLIC_ARCHIVE_URL?.trim() || DEFAULT_ARCHIVE_URL;

  const fallbackItems = (bundle.rooms[room] ?? []).filter((item) => item.live);

  if (!apiKey) {
    return {
      room,
      items: fallbackItems,
      source: "fallback",
      syncedAt: bundle.syncedAt,
      archiveUrl,
      warning: "GOOGLE_SHEETS_API_KEY not set; serving local verified snapshot.",
    };
  }

  for (const tabName of TAB_CANDIDATES[room]) {
    try {
      const range = encodeURIComponent(`'${tabName}'!B6:N50`);
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${apiKey}&valueRenderOption=UNFORMATTED_VALUE`;
      const res = await fetch(url, { next: { revalidate: 60 } });

      if (!res.ok) continue;

      const json = (await res.json()) as { values?: unknown[][] };
      const rows = json.values ?? [];
      const items = parseSheetRows(rows, room);

      if (items.length > 0) {
        return {
          room,
          items,
          source: "sheets",
          syncedAt: new Date().toISOString(),
          archiveUrl,
        };
      }
    } catch {
      // Try next candidate tab name or fall back gracefully below
    }
  }

  return {
    room,
    items: fallbackItems,
    source: "fallback",
    syncedAt: bundle.syncedAt,
    archiveUrl,
    warning: "Live Sheets read unavailable; serving cached snapshot.",
  };
}
