# Portfolio v3 Session Handover Report (21st Dec 2026)

Use this file to resume `arun-portfolio-v3` in a fresh Gemini chat with zero lost context.

## 1. Live Project Identifiers (Preserve Verbatim)
- **Local Repo:** `/Users/arunkyadav/Documents/GitHub/arun-portfolio-v3` (branch: `main`)
- **GitHub Repo:** `https://github.com/iamarunkyadav/arun-portfolio-v3.git`
- **Live Vercel URL:** `https://arun-portfolio-v3.vercel.app/` (custom alias `lab.iamarunkyadav.com` configured on Vercel, DNS pending)
- **Vercel IDs:** `VERCEL_PROJECT_ID=prj_XeumrEIOi6nShpma8131ZBdFmaCL`, `VERCEL_ORG_ID=team_cXNTYcPotB9qELsQFtU1OIdt`
- **Google Sheet CMS (`Design Projects Dashboard`):** `https://docs.google.com/spreadsheets/d/1tlbtgSP_bTU21MvZs44UNCoRMtbI8oN4BH0UuChv2Os/edit`
  - Dedicated tabs: `CMS: Product`, `CMS: Visual`, `CMS: Lab`, `Blocked Terms`, `Project Tracker`, `Client Database`, `Portfolio CMS`, `Dashboard`, `Reference & Data`
- **Skills Version & Update Log Sheet:** `https://docs.google.com/spreadsheets/d/11VMsJQ_c6MrARQtOwJj5vGqfJEp1KRmLxrKq4wJaN6o/edit`
- **GCP Project ID (Sheets API enabled):** `11672040549`
- **Sample Image Source:** `/Users/arunkyadav/Documents/site-clone/Sample Images/optimized/` (`66` unique optimized `.webp` files)
- **Future Non-Image Drop Folder:** `/Users/arunkyadav/Documents/site-clone/Sample Assets/` (`svg/`, `glb/`, `mp4/`, `wav/`)
- **Local CLI Binaries:** `node` at `/opt/homebrew/bin/node`, `git` at `/usr/bin/git`
- **Untouched Backups:** `/Users/arunkyadav/Documents/site-clone/backups/*.zip`
- **24 Verified Routes:** `/`, `/lab/`, `/lab/cases/`, `/lab/cases/{bulletproof,depo-studio,dima-kutsenko,orb-space,runway}/`, `/lab/contact/`, `/lab/privacy-policy/`, `/product/`, `/product/about/`, `/product/collection/`, `/product/collection/{custom-styles-still-make-sense,how-i-keep-up-with-news,my-old-portfolios,playing-with-grids}/`, `/product/contact/`, `/product/projects/{feedback,happystack,plutus,voy}/`, `/visual/`, `/visual/journal/`

## 2. Condensed History of Completed Fixes & Commits
- **`c9a3d91` (Run #10 GREEN in 2m 38s):** Playwright QA + Chromium caching in GitHub Actions.
- **`c59b03b`:** Fixed 3 Lab case-study 404 sources (`Images.DRJ3xob7.js` null `data-src` guard, `Sequence.D-XBIbLs.js` disabled missing `/depo-sequence/001..031.webp` preload + render guard, `cases.DmVZVQey.js` cleared missing `bulletproof`/`runway` font lists).
- **`0e1e7b1`:** Rewrote `270` relative `"_astro/` refs across 6 Lab HTML files to `"/lab/_astro/` and guarded `Projects.DF1vnzmf.js` (`this.gl?.world?.images?.imgsStore`).
- **`68473a2`:** Removed ~844 ms synchronous WebGL shader stall in `dist/lab/_astro/Texture.XDTYAOG1.js` (removed 4 `gl.getShaderInfoLog` calls and blocking `gl.getProgramParameter(..., LINK_STATUS)` while preserving `ACTIVE_UNIFORMS`).
- **`e3e78f6`:** Fixed Lab `.html` 404 links across all 9 Lab HTML files, replaced Lab contact photo, cleaned leftover identity text (`Ukraine -> India`, `Tokyo -> Chandigarh` / `Asia/Kolkata`).
- **`4203c79`:** Removed 7-day `loaded` cookie branch from `dist/lab/_astro/GlobalLoader.hvwwtwe7.js` (normal Chrome vs Incognito mismatch) and clamped WebGL DPR (`Sizes.D2o5-xC6.js` `2 -> 1.25`, `Clock.bBYAYFAt.js` `3 -> 1.5`) for Safari/mobile smoothness.
- **`de7d3b4`:**
  - Replaced `259` local raster images (`102` Lab, `157` Visual).
  - Swapped Lab serif fonts (`Instrument Serif`, `Mixta Pro`) to `Manrope` (Google Fonts link injected in all 9 Lab HTML files + CSS override in `Layout.DDrYtMHP.css`).
  - Rewrote `243` more relative `"_astro/` refs inside 11 Lab JS files.
  - Updated `vercel.json` so `.js|.css|.svg` use `public, max-age=0, must-revalidate` while binary media keeps 1-year `immutable` caching.
  - Built `automation/devtools_audit.py` and wired it into `.github/workflows/portfolio-ci.yml`.
  - Extracted 3 full design systems: `DESIGN_SYSTEM_LAB.md`, `DESIGN_SYSTEM_PRODUCT.md`, `DESIGN_SYSTEM_VISUAL.md`.
- **`9283710`:**
  - Found and replaced all **73 unique `cdn.sanity.io/images/...` raster URLs** (`296` occurrences across 12 files) in `dist/product/` with local WebPs in `dist/product/replaced-images/prod-img-001..073.webp` (**0** Sanity raster refs remaining).
  - Grand total raster images replaced: **332** (`102` Lab, `157` Visual, `73` Product), logged in `IMAGE_REPLACEMENT_MAP.md`.
  - Replaced last 3 external `loopsii.com` links in `dist/lab/index.html` and `dist/lab/contact/index.html`.
  - Created `NON_IMAGE_ASSET_PLAN.md` detailing every non-image asset requiring `.svg`, `.glb`, `.mp4`, or `.wav`.
- **Uncommitted Local Fix (Ready to Push):**
  - `dist/lab/_astro/GlobalLoader.hvwwtwe7.js`: Added `try/catch` around `await this.app.initGl(this.container)` plus a `2.5s` `_unlock` fallback so the page always reveals navigation, text, and Lenis scrolling even if WebGL fails or stalls (`node --check OK`).

## 3. Verified Health Audit (Latest Check)
- Lab JS syntax errors (`dist/lab/_astro/*.js`): **0**
- Lab HTML inline script syntax errors (`dist/lab/index.html`): **0** (all 6 scripts OK)
- Lab broken relative JS imports: **0**
- Lab HTML missing `/lab/` prefix: **0**
- Lab `__vite__mapDeps`: **45/45 present (0 missing)**
- Remaining Product Sanity raster URLs: **0**
- Known non-fatal warnings: `dist/lab/_astro/logo.B65Wliuk.glb` and `model-1.B_txL4GN.glb` (404, no longer block page load due to `GlobalLoader` unlock fallback).

## 4. Open / Optional Next Tasks
1. **Push `GlobalLoader` patch** (`cd /Users/arunkyadav/Documents/GitHub/arun-portfolio-v3 && git add dist/lab/_astro/GlobalLoader.hvwwtwe7.js && git commit -m "Add try/catch and 2.5s unlock fallback to Lab GlobalLoader" && git push origin main`).
2. **Clear Chrome HTTP disk cache** (deleting cookies alone does NOT clear JS/CSS cache): `Cmd + Shift + Delete` -> check **Cached images and files** -> clear -> `Cmd + Shift + R` after GitHub Actions turns green.
3. **Mobile 3D cube fallback (`<= 768px`)**: If black polygon WebGL feedback glitches persist on mobile after cache clear, add a static-card fallback below `768px`.
4. **High-priority non-image swaps (from `NON_IMAGE_ASSET_PLAN.md`)**:
   - Product: 7 `cdn.sanity.io` SVG diagrams (`1440x760` to `1440x1747`), `favicon.5e1f15b6b0.svg`, `logo-snake.X_X4UX4o.svg`.
   - Visual: `models/book.glb` (824.6 KB), `favicon/favicon.svg`.
   - Lab: `_astro/text.scdV_5dM.svg` (54.7 KB), `_astro/locations-b.BopCIwnH.svg` + `locations-b-mask.e8XWLqvX.svg`, `favicon.svg`, `logo-mask.Sz_JTJ3U.svg`.
5. **Custom domain DNS**: Point `lab.iamarunkyadav.com` DNS record to Vercel when ready.

## 5. Automated Setup Guide (Keys, Secrets & Where to Paste Them)
Store all credentials in **GitHub Actions Secrets** (never hardcode keys in source files or chat).

| Credential | Where to Generate | Exact GitHub Secret Name | Where Used |
| :--- | :--- | :--- | :--- |
| **Vercel Token** | Vercel Dashboard -> Account Settings -> Tokens -> Create Token | `VERCEL_TOKEN` | `.github/workflows/portfolio-ci.yml` (`vercel --prod --token=$VERCEL_TOKEN`) |
| **Vercel Project ID** | Vercel Project -> Settings -> General (`prj_XeumrEIOi6nShpma8131ZBdFmaCL`) | `VERCEL_PROJECT_ID` | Vercel CLI deploy step |
| **Vercel Org/Team ID** | Vercel Team -> Settings -> General (`team_cXNTYcPotB9qELsQFtU1OIdt`) | `VERCEL_ORG_ID` | Vercel CLI deploy step |
| **Google Service Account JSON** | Google Cloud Console (project `11672040549`) -> APIs & Services -> Credentials -> Service Account -> Keys -> Add Key (JSON). Enable Google Sheets API & share Sheet with service-account email as Editor. | `GOOGLE_SERVICE_ACCOUNT_JSON` | `automation/sync_cms.py` reading `CMS: Product`, `CMS: Visual`, `CMS: Lab`, `Blocked Terms` |
| **GitHub Token (CLI)** | Run `gh auth login` locally once (or GitHub -> Settings -> Developer settings -> Personal access tokens) | Local OS keychain (no repo secret needed) | Pushing commits & checking CI runs via `gh run list` |
| **Google Apps Script (Optional)** | Google Sheet -> Extensions -> Apps Script -> paste `onEdit` trigger that sends `repository_dispatch` to GitHub API using a fine-grained PAT (`actions: write`) | Store PAT in Apps Script `Script Properties` (`GH_TOKEN`) | Auto-triggers GitHub Actions rebuild immediately when you edit a CMS row |

**Paste Secrets Path:** GitHub Repo -> **Settings** -> **Secrets and variables** -> **Actions** -> **New repository secret**.

## 6. Headed Slow-Motion Preview & Video-Recorded QA Loop
Use Playwright locally to visually catch dropped transitions, glitches, and bugs automatically:
```bash
# Headed slow-motion run with video recording into automation/reports/videos/
python3 automation/walkthrough_sim.py --site lab --headed --slow-mo 250 --record-video
```
- **What it logs:** `avg_fps`, `jank_frames`, `404`s, `console.error`, `pageerror` stack traces, WebGL warnings, broken images, overflow, and `.webm` recordings per route/viewport.
- **Auto-fix loop:** Terminal reads `walkthrough-results.json` + `devtools-audit.json` -> patches offending JS/CSS -> verifies with `/opt/homebrew/bin/node --check` -> re-runs headed check -> pushes on clean pass.

## 7. Ready-to-Paste Prompt for Your New Gemini Chat
> Resume my `arun-portfolio-v3` portfolio project using `/Users/arunkyadav/Documents/GitHub/arun-portfolio-v3/SESSION_HANDOVER_REPORT.md` and `NON_IMAGE_ASSET_PLAN.md`. Check `git status` and the latest GitHub Actions run first, keep all standing rules (no em-dashes or en-dashes, never mention restricted past employer names, always include the Automation Progress Tracker, ultra-short glanceable replies), and help me finish verification and non-image asset swaps.
