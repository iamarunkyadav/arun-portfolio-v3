# Master Sitemap & Interaction Checklist (`arun-portfolio-v3`)

Side-by-side blueprint and QA checklist for all 3 cloned portfolio websites merged under `https://arun-portfolio-v3.vercel.app/` (`dist/`), synced from `Design Projects Dashboard` (`CMS: Product`, `CMS: Visual`, `CMS: Lab`, and `Blocked Terms`).

Last updated: 21st Dec 2026 (CI Run #10 green in `2m 38s`, commit `c9a3d91`).

## Test Viewport Matrix (5 Screen Sizes)

| Code | Viewport | Width x Height | Target Device Class |
|---|---|---|---|
| `phone` | Phone | `390 x 844` | Mobile (iPhone 14/15/16) |
| `tablet` | Tablet | `768 x 1024` | iPad portrait / breakpoint boundary |
| `laptop-13` | Laptop 13" | `1280 x 800` | Compact laptop |
| `laptop-14` | Laptop 14" | `1440 x 900` | Primary desktop QA viewport |
| `monitor-2k` | Monitor 27" | `2560 x 1440` | Wide QHD monitor |

## Side-by-Side Architecture Overview

| Attribute | Product (`/product/`) | Visual (`/visual/`) | Lab (`/lab/`) |
|---|---|---|---|
| Source CMS Tab | `CMS: Product` | `CMS: Visual` | `CMS: Lab` |
| Framework | Astro + GSAP + Lenis | Next.js (hydrated) | Astro/Vite + OGL WebGL + Barba |
| Local Preview Port | `:4174` | `:4173` | `:4175` |
| Verified Route Count | `12` routes | `2` routes | `9` routes |
| Total (incl. `/` Hub) | `24` routes verified in CI | - | - |
| Key Motion / Interactions | Split-span hero, GSAP vertical services stack, dropdown nav, SFX audio, Snake game | Next.js hydration, live `Asia/Kolkata` clock, `/journal` 3D curved wall -> flat carousel -> Story flip | WebGL shaders, vertical SVG wordmark, hero outlined letters, CopyMail clipboard, looping case videos |
| Known Non-Blocking Items | Commercial Pangram fonts swapped to `/fonts/*.ttf` | Internal JS key `Z.jetbrains` kept for link integrity; 2 dead manifest CSS entries removed | 2 missing `.glb` meshes downgraded to `warning`; 11 `-720.mp4` refs pointed to full `.mp4` |

## Full Route & Interaction Checklist (All 24 Verified Routes)

Legend: `[x]` Automated in CI (`qa_playwright.py`) | `[ ]` Check via `walkthrough_sim.py` or visual spot-check

### 0. Root Hub (1 route)

| Route | Purpose | Core Interactions to Verify | Phone | Tablet | Laptop 13 | Laptop 14 | Monitor 2K | Notes / Skips |
|---|---|---|---|---|---|---|---|---|
| `/` | Portfolio switcher hub | Links to `/product/`, `/visual/`, `/lab/`; no horizontal overflow; clean typography | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` | Entry route |

### 1. Product Portfolio (`/product/` - 12 routes)

| Route | Purpose | Core Interactions & Transitions | Text / Brand Check | Phone | Tablet | Laptop 13 | Laptop 14 | Monitor 2K |
|---|---|---|---|---|---|---|---|---|
| `/product/` | Product homepage | Split-span hero `<h1>`, `.services-sec` unpinned vertical flow, footer scroll (no jitter/freeze), nav dropdowns | `Arun K. Yadav`, Figo, Unblox, Preschool, Wedding + 10 more projects | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/about/` | About page | Scroll reveal, nav return, footer | Arun bio & NID background | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/collection/` | Notes / essays index | Card hover, route navigation | Updated titles | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/collection/custom-styles-still-make-sense/` | Collection article | Scroll progress, prose layout, link back | Readable typography | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/collection/how-i-keep-up-with-news/` | Collection article | Scroll progress, prose layout, link back | Readable typography | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/collection/my-old-portfolios/` | Collection article | Scroll progress, prose layout, link back | Readable typography | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/collection/playing-with-grids/` | Collection article | Scroll progress, prose layout, link back | Readable typography | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/contact/` | Contact page | Email/links clickable, footer | `iamarunkyadav@gmail.com` | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/projects/voy/` | Case study (slug kept) | Hero image, scroll sections, next-project nav | Renamed to **Figo** | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/projects/plutus/` | Case study (slug kept) | Hero image, scroll sections, next-project nav | Renamed to **Unblox** | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/projects/happystack/` | Case study (slug kept) | Hero image, scroll sections, next-project nav | Renamed to **Preschool** | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/product/projects/feedback/` | Case study (slug kept) | Hero image, scroll sections, next-project nav | Renamed to **Wedding** | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |

### 2. Visual Portfolio (`/visual/` - 2 routes)

| Route | Purpose | Core Interactions & Transitions | Text / Brand Check | Phone | Tablet | Laptop 13 | Laptop 14 | Monitor 2K |
|---|---|---|---|---|---|---|---|---|
| `/visual/` | Visual homepage | Next.js hydration settle, live `Asia/Kolkata` clock, project thumbnails & preview video | `iamarunkyadav@gmail.com`, `Preschool-Talks-Web`, `Figo Telemetry V2`, `Unblox`, `Kinder Panda` | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/visual/journal/` | 3D Journal experience | Mode 1: 3D curved wall drag/wheel/hover tilt -> Mode 2: `#slug` flat carousel + dominant bg transition -> Story flip `(i)` -> `Back to Grid` | `Arun Visual Journal` | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |

### 3. Lab Portfolio (`/lab/` - 9 routes)

| Route | Purpose | Core Interactions & Transitions | Text / Brand Check | Phone | Tablet | Laptop 13 | Laptop 14 | Monitor 2K |
|---|---|---|---|---|---|---|---|---|
| `/lab/` | Lab homepage | WebGL canvas boot (<= 2.2s loader failsafe), vertical SVG wordmark, 9 hero outlined letters, Lenis scroll (mobile bypass) | `arunyadav` branding | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/` | Cases index | Thumbnail hover, Vite preload navigation | Case links resolve under `/lab/` | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/bulletproof/` | Case study | Video playback (`.mp4` fixed), scroll animations | No 404s | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/depo-studio/` | Case study | 4 looping `.mp4` videos fixed, scroll animations | No 404s | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/dima-kutsenko/` | Case study | 3 looping `.mp4` videos fixed, footer image | No 404s | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/orb-space/` | Case study | 2 looping `.mp4` videos fixed, 4 copied images | No 404s | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/cases/runway/` | Case study | Video playback (`.mp4` fixed), SVG frame graphics | No 404s | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/contact/` | Contact page | `CopyMail` button copies `iamarunkyadav@gmail.com` | `iamarunkyadav@gmail.com` | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |
| `/lab/privacy-policy/` | Legal / privacy page | Prose readability, link back | Clean owner name (27 hits updated) | `[ ]` | `[ ]` | `[ ]` | `[x]` | `[ ]` |

## What the Automated Walkthrough Simulator Tests (`automation/walkthrough_sim.py`)

- **Run locally anytime:** `python3 automation/walkthrough_sim.py`
- **Fast subset:** `python3 automation/walkthrough_sim.py --site product` (or `visual` / `lab`)
- **Viewports covered:** `390x844`, `768x1024`, `1280x800`, `1440x900`, `2560x1440`
- **Per-route telemetry recorded:**
  - Load timing (`domcontentloaded` + settle)
  - Rendered text length & forbidden/placeholder watch checks
  - Visible broken images & HTTP `>= 400` responses
  - Step-scroll **frame pacing / smoothness** (`avg_fps`, `dropped_frames > 50ms`) via `requestAnimationFrame`
  - Hover probe on up to 3 visible interactive cards/links
  - Horizontal overflow (`scrollWidth > innerWidth + 2`)
  - Explicit **Passed / Warning / Failed / Skipped** log per route & viewport
- **Outputs:**
  - `automation/reports/walkthrough-report.md`
  - `automation/reports/walkthrough-results.json`
  - `automation/reports/walkthrough_shots/*.png`
