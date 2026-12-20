import type { RoomKey } from "./types";

export interface RoomConfig {
  key: RoomKey;
  label: string;
  subdomain: string;
  themeName: string;
  navCtaLabel: string;
  navCtaHref: string;
  heroTitle: string;
  heroSubtitle: string;
  heroHint?: string;
  indexHeading: string;
  crossLinks: { label: string; room: RoomKey }[];
  grain: {
    fps: number;
    opacity: number;
    scale: number;
    contrast: number;
    clumping: number;
    chroma: number;
    vignette: number;
    blendMode: "overlay" | "soft-light" | "screen";
  };
}

export const ROOM_ORDER: RoomKey[] = ["product", "visual", "lab"];

export const ROOM_CONFIGS: Record<RoomKey, RoomConfig> = {
  product: {
    key: "product",
    label: "Product",
    subdomain: "product.iamarunkyadav.com",
    themeName: "Product Archival Light",
    navCtaLabel: "Resume PDF",
    navCtaHref: "mailto:iamarunkyadav@gmail.com?subject=Resume%20Request%20-%20Arun%20Kumar%20Yadav",
    heroTitle: "Product systems built to ship.",
    heroSubtitle:
      "UI/UX, AI workflows, and physical-digital systems by Arun Kumar Yadav. M.Des NID Gandhinagar.",
    heroHint: "Selected work below. Click any plate for context, role, and scale.",
    indexHeading: "INDEX",
    crossLinks: [
      { label: "Visual Direction", room: "visual" },
      { label: "Lab & Prototypes", room: "lab" },
    ],
    grain: {
      fps: 0,
      opacity: 0.04,
      scale: 0.8,
      contrast: 1.1,
      clumping: 0.2,
      chroma: 0.0,
      vignette: 0.0,
      blendMode: "overlay",
    },
  },
  visual: {
    key: "visual",
    label: "Visual",
    subdomain: "visual.iamarunkyadav.com",
    themeName: "Visual Cinema Dark",
    navCtaLabel: "Book a Project",
    navCtaHref: "mailto:iamarunkyadav@gmail.com?subject=Visual%20Direction%20Inquiry",
    heroTitle: "Tour visuals, identity, and motion.",
    heroSubtitle:
      "Concert identities, festival campaigns, packaging, and 3D direction. Portfolio archive of 89+ works.",
    indexHeading: "SELECTED CAMPAIGNS",
    crossLinks: [
      { label: "Product Systems", room: "product" },
      { label: "Lab & Prototypes", room: "lab" },
    ],
    grain: {
      fps: 0,
      opacity: 0.08,
      scale: 1.1,
      contrast: 1.25,
      clumping: 0.4,
      chroma: 0.1,
      vignette: 0.2,
      blendMode: "soft-light",
    },
  },
  lab: {
    key: "lab",
    label: "Lab",
    subdomain: "lab.iamarunkyadav.com",
    themeName: "Lab Drafting Graphite",
    navCtaLabel: "Lab Notes",
    navCtaHref: "#experiment-log",
    heroTitle: "Shaders, toys, and working tools.",
    heroSubtitle:
      "WebGL cel-shaders, 3D-printed play kits, AR/VR prototypes, and local AI systems built in the studio.",
    indexHeading: "EXPERIMENT LOG",
    crossLinks: [
      { label: "Product Systems", room: "product" },
      { label: "Visual Direction", room: "visual" },
    ],
    grain: {
      fps: 0,
      opacity: 0.06,
      scale: 0.9,
      contrast: 1.15,
      clumping: 0.3,
      chroma: 0.0,
      vignette: 0.12,
      blendMode: "overlay",
    },
  },
};
