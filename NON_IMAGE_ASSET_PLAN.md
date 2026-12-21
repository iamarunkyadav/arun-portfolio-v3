# Non-Image Asset Replacement Plan

Generated across all 3 portfolio sites in `arun-portfolio-v3` (`dist/product`, `dist/visual`, `dist/lab`).
Raster images are already replaced (`332` total: `102` Lab, `157` Visual, `73` Product).
Below are every non-image asset format, exact file names, priority, and what file format to supply or convert.

## 1. Product Website (`dist/product/`)
- **Raster images replaced:** 73 unique `cdn.sanity.io/images/...` assets (296 URL occurrences rewritten to `/product/replaced-images/prod-img-001..073.webp`).
- **Remaining non-image assets:**

| Asset / Group | Count & Size | Format Needed | Priority | Action Plan |
| :--- | :--- | :--- | :--- | :--- |
| **Sanity CDN SVG Diagrams** (`6eb98829...1440x760.svg`, `8bca1242...1440x1440.svg`, `8e41ab7a...1440x760.svg`, `929cdfa7...1440x1440.svg`, `b910b895...1440x1440.svg`, `d6a67978...1440x1747.svg`, `ea6c89af...1440x1440.svg`) | 7 external `.svg` files | `.svg` (or `.webp`/`.png` artwork) | **High** | Replace these large case-study illustrations/diagrams (`1440x760` to `1440x1747`) with your own exported Figma SVGs or high-res WebPs. |
| **Card & Brand Icons** (`_astro/ico-card-*.svg`, `_astro/logo-snake.X_X4UX4o.svg`, `favicon.5e1f15b6b0.svg`) | 16 local `.svg` files (495 B to 10.5 KB) | `.svg` | **Medium** (High for `favicon` & `logo-snake`) | Keep small UI arrows/social icons (`ico-arrow-pixel`, `ico-email`, `ico-instagram`, `ico-linkedin`). Supply custom SVGs for `favicon.5e1f15b6b0.svg` and the 8 `ico-card-*.svg` illustrations if you want bespoke iconography. |
| **Inline HTML SVGs** | 136 inline `<svg>` tags across 12 HTML files | `.svg` / JSX / HTML markup | **Low** | Mostly decorative UI icons, dividers, and layout marks. Leave intact unless a specific logo mark appears visually wrong. |
| **Interactive SFX Audio** (`sfx/card-flip.wav`, `click.wav`, `complete.wav`, `eat.wav`, `error.wav`, `game-over.wav`, `key-press.wav`, `level-up.wav`, `match.wav`) | 9 local `.wav` files (16 KB to 236 KB) | `.wav` (or `.mp3`/`.ogg`) | **Low** | Used for Snake game and UI micro-interactions. Keep as-is unless you want custom sound design. |
| **Sanity CDN Videos** (`cdn.sanity.io/files/...`) | 34 external `.mp4`/`.webm` files | `.mp4` / `.webm` | **Keep (for now)** | Excluded from replacement per your instruction. Later, export compressed `.mp4`/`.webm` project clips to self-host and drop external Sanity dependency. |

## 2. Visual Website (`dist/visual/`)
- **Raster images replaced:** 157 local files (`1` favicon preserved).
- **Remaining non-image assets:**

| Asset / Group | Count & Size | Format Needed | Priority | Action Plan |
| :--- | :--- | :--- | :--- | :--- |
| **3D Book Model** (`models/book.glb`) | 1 `.glb` file (824.6 KB) | `.glb` (glTF binary) | **High** | Drives the interactive 3D book scene. Export your own Blender/Spline model as `.glb` (compressed with Draco if >1 MB) with the same filename `models/book.glb`. |
| **Preview Videos** (`video/fuji_preview_1920.mp4`, `journal_preview_1920.mp4`, `sukima_preview_1920.mp4`) | 3 `.mp4` files (3.6 MB to 13.5 MB) | `.mp4` (H.264, 1080p/1920px) | **Keep (for now)** | Excluded per your instruction. Replace later with your own 1920px looping showcase reels. |
| **UI & Award Icons** (`favicon/favicon.svg`, `icons/down.svg`, `img/main-page/{award,like,link_internal,play,view}.svg`) | 7 `.svg` files (209 B to 795 B) | `.svg` | **Medium** (High for `favicon.svg`) | Swap `favicon/favicon.svg` with your monogram SVG; keep the 6 tiny UI icons as-is. |
| **Fonts** (`InterDisplay-Regular/Medium.ttf`, `486` subset `.woff2` files) | 4 `.ttf` + 486 `.woff2` | `.ttf` / `.woff2` | **Low** | Already clean neutral `Inter Display` / subset webfonts. Change only if you want a new brand typeface. |
| **Leftover URL refs / IDs** (`index-85b0299ae377b5eb.js` `tokyo-liminal` ID) | 2 internal ID hits | Code ID (not a file) | **Low** | Internal slug linking to `thumb_liminal.jpg`. Keep unchanged so card routing stays intact; update `journal.json` only if you swap the story copy (`mineral deposits`, `Russia`). |

## 3. Lab Website (`dist/lab/`)
- **Raster images replaced:** 102 local files (`5` masks/utility icons preserved).
- **Links fixed:** Replaced external `loopsii.com` anchor links in `index.html` and `contact/index.html` with `https://arun-portfolio-v3.vercel.app/`.
- **Remaining non-image assets:**

| Asset / Group | Count & Size | Format Needed | Priority | Action Plan |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Outlined Wordmark SVG** (`_astro/text.scdV_5dM.svg`) | 1 `.svg` file (54.7 KB) | `.svg` (outlined vector paths) | **High** | Large custom vector typography/graphic used in the Lab layout. Export your own outlined SVG wordmark from Figma/Illustrator at matching viewBox ratio. |
| **Locations Graphic & Mask SVGs** (`_astro/locations-b.BopCIwnH.svg`, `_astro/locations-b-mask.e8XWLqvX.svg`) | 2 `.svg` files (17.0 KB & 18.7 KB) | `.svg` | **High** | Map/location visual and its matching clip/mask SVG. Export a matching Chandigarh/India pair from Figma/Illustrator so the mask stays aligned. |
| **Decorative Line & Brand Masks** (`_astro/line.DUs27XAu.svg`, `_astro/logo-mask.Sz_JTJ3U.svg`, `favicon.svg`) | 3 `.svg` files (139 B to 18.8 KB) | `.svg` | **Medium** | Replace `favicon.svg` and `logo-mask.Sz_JTJ3U.svg` with your mark; `line.DUs27XAu.svg` can stay as-is. |
| **Video Mask Texture** (`_astro/Video-mask.BiUbVwq1.png`) | 1 `.png` (1.2 KB) | `.png` (alpha mask) | **Keep** | Preserved mask driving the WebGL video reveal. Only replace with an identical-dimension alpha PNG if redesigning the reveal shape. |
| **Inline HTML SVGs** | 71 inline `<svg>` tags across 9 HTML files | `.svg` | **Low** | Mostly buttons, pills, arrows, and decorative marks. |
| **Showreel & Case Videos** (`st-b-showreel.mp4` + 11 case `.mp4` files under `videos/{runway,dima,bulletproof,depo,orb}/`) | 12 `.mp4` files | `.mp4` (H.264) | **Keep (for now)** | Excluded per your instruction. Replace later with your own project screen recordings at matching filenames. |

## How To Replace Next (Zero Manual Wiring Needed)
1. Drop your converted/exported replacement files into `/Users/arunkyadav/Documents/site-clone/Sample Assets/` grouped by format (`svg/`, `glb/`, `mp4/`, `wav/`).
2. Tell me which **High Priority** items you dropped in (for example: `models/book.glb`, `text.scdV_5dM.svg`, the 7 Product Sanity SVGs, or `favicon.svg`).
3. I will back up the originals, copy your files into the exact hashed slots or update references, run syntax checks, and log them in `IMAGE_REPLACEMENT_MAP.md`.
