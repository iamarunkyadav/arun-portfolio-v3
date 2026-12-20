export type RoomKey = "product" | "visual" | "lab";

export interface ProjectItem {
  id: string;
  room: RoomKey;
  slug: string;
  rank: number;
  live: boolean;
  featured: boolean;
  title: string;
  yearScale: string;
  roleScope: string;
  brief: string;
  build: string;
  result: string;
  link: string | null;
  status: string;
  clientLabel: string;
  valueScore: number | null;
  image: string | null;
  sourceProject: string;
}

export interface RoomCmsPayload {
  room: RoomKey;
  items: ProjectItem[];
  source: "sheets" | "fallback";
  syncedAt: string;
  archiveUrl: string;
  warning?: string;
}

export interface FallbackCmsBundle {
  syncedAt: string;
  sheetId: string;
  archiveUrl: string;
  rooms: Record<RoomKey, ProjectItem[]>;
}
