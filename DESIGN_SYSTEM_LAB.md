# Design System Reference: Lab Website (/lab/)

Auto-extracted from `dist/lab/` so you can study every token, layout rule, effect, and asset count and swap parts cleanly.

## 1. Architecture & Tech Stack
Astro static build with Vite dynamic module preloading (`__vite__mapDeps` patched to `/lab/_astro/`), Barba.js SPA transitions, custom WebGL/OGL shader canvas, GSAP + ScrollTrigger choreography, and Lenis smooth scroll. The Lab aesthetic uses an editorial dark hero (`#111`) with vivid red/orange ink (`var(--red)`), full-bleed project imagery, and now **Manrope** sans-serif replacing the original serif fonts (`Instrument Serif`, `Mixta Pro`).

## 2. Exact Asset & DOM Inventory

| Asset / Element | Count | Notes |
|---|---:|---|
| HTML Routes | 17 | Compiled static pages in `dist/lab/` |
| CSS Bundles | 1 | Core layout, reset, and component styles |
| JS Bundles | 142 | Hydration, routing, scroll, and WebGL modules |
| Image Files | 107 | `.webp`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.avif` |
| `<img>` Tags (HTML) | 166 | Total rendered image slots across HTML pages |
| Video Files | 12 | `.mp4`, `.webm`, `.mov` |
| `<video>` Tags (HTML) | 12 | Looping reels and case-study media |
| Standalone SVG Files | 6 | Icons, masks, wordmarks, decorative paths |
| Inline `<svg>` Elements | 71 | Embedded clipPaths, arrows, logos, shapes |
| Font Files | 0 | `.woff`, `.woff2`, `.ttf`, `.otf` |
| Overlay / Loader / Transition Mentions | 2061 | Curtains, modals, loaders, backdrop wrappers |

## 3. Color Palette & CSS Custom Properties
These colors come directly from the site's compiled stylesheets. The most frequent hex values reveal the dominant surface, ink, and accent roles, while CSS custom properties act as the reusable semantic tokens you can edit globally without touching every component.

### Top Hex Colors (by CSS frequency)
| Hex | Occurrences |
|---|---:|
| `#000` | 21 |
| `#fff` | 14 |
| `#0000` | 12 |
| `#f1f1f1` | 6 |
| `#192227` | 6 |
| `#312726` | 5 |
| `#eed1d0` | 4 |
| `#0a0a0a` | 4 |
| `#f0f0f0` | 4 |
| `#fa8e66` | 3 |
| `#ffffff80` | 3 |
| `#f9a600` | 3 |
| `#111` | 2 |
| `#fff3` | 2 |
| `#ffffff24` | 2 |
| `#ffffff14` | 2 |
| `#e8e8e8` | 2 |
| `#ffffff29` | 2 |
| `#ffffff1f` | 2 |
| `#8fd8ff` | 2 |

### CSS Custom Properties (Sample, first 40)
```css
:root {
  --alpha: 0;
  --alpha: 100;
  --b: 0;
  --bg-color: var(--black);
  --black: #111;
  --bottom: 0;
  --cell: calc(100% / 11);
  --cell: calc(100% / 7);
  --color-ease: .4s ease-out;
  --cw: 1920;
  --cw: 375;
  --cw: 768;
  --dot-color: var(--white);
  --ease: .8s cubic-bezier(.84, 0, .16, 1);
  --fast-ease: .6s cubic-bezier(.84, 0, .16, 1);
  --font-family: "NeueMachina", sans-serif;
  --g: 0;
  --gap: 130;
  --gap: 230;
  --gap: 250;
  --h: 1260;
  --h: 1659;
  --initX: -196;
  --initX: -197;
  --initX: -20;
  --initX: -36;
  --initX: -396;
  --initX: -40;
  --initX: -50;
  --initX: -709;
  --initX: -80;
  --initX: -890;
  --initX: 0;
  --initX: 120;
  --initX: 122;
  --initX: 160;
  --initX: 196;
  --initX: 20;
  --initX: 30;
  --initX: 396;
}
```

## 4. Typography System
Typography pairs high-impact display faces for headings with clean, legible sans-serif or monospace faces for body copy and micro-labels. Editing the `font-family` declaration or CSS variable swaps the feel across an entire site in one change.

| Font Family Declaration | Uses |
|---|---:|
| `Manrope","Space Grotesk",sans-serif` | 5 |
| `NB Akademie Mono,monospace` | 5 |
| `Helvetica Neue LT,Helvetica Neue,Arial,sans-serif` | 5 |
| `Sequel Sans,sans-serif` | 4 |
| `Saans,sans-serif` | 3 |
| `Denim,sans-serif` | 3 |
| `NeueMachina,sans-serif` | 2 |
| `Space Grotesk` | 1 |
| `Sora` | 1 |
| `Geist Mono` | 1 |
| `SF Mono,Menlo,Monaco,monospace` | 1 |
| `Druk Wide,sans-serif` | 1 |
| `Graebenbach Mono,monospace` | 1 |
| `PP Mori,sans-serif` | 1 |
| `NeueMachina", sans-serif` | 1 |

## 5. Grid, Layout, Sizing & Responsive Breakpoints
Fluid sizing relies on viewport units, CSS `calc()`, and responsive `@media` queries so typography, cards, and media scale proportionally from `390px` phones up to `2560px` 2K/4K monitors without horizontal overflow.

Detected **`8` unique `@media` rules** (showing first 20):
```css
@media (hover:hover) { /* ... */ }
@media (prefers-reduced-motion: reduce) { /* ... */ }
@media screen and (max-width: 768px) { /* ... */ }
@media screen and (max-width: 900px) { /* ... */ }
@media screen and (min-width: 1920px) { /* ... */ }
@media screen and (width<=1024px) { /* ... */ }
@media screen and (width<=479px) { /* ... */ }
@media screen and (width>=1025px) { /* ... */ }
```

## 6. Motion, Transitions, WebGL & Interactions
The homepage layers a `GlobalLoader` entrance curtain over a full-screen WebGL canvas (`GL.VZxrKOI1.js`, `World.BsXYt7dS.js`, `Texture.XDTYAOG1.js`). ScrollTrigger drives hero parallax, `SplitText` animates hero lines (note: splitting text nodes causes the main-thread style recalculation measured in DevTools), `ScrambleTextPlugin` handles hover text scrambles, and Barba.js orchestrates page-to-page transitions between `/lab/` and `/lab/cases/*`. Case-study pages feature looping MP4s, hover magnetic buttons (`ButtonHover`), and sticky headers.

Detected runtime libraries & engines:
- **GSAP**
- **Lenis Smooth Scroll**
- **Three.js / WebGL**
- **OGL Shader Engine**
- **SplitText / ScrambleText**
- **Matter.js Physics**

## 7. How to Safely Customize This Site
- Replace images in-place (preserving exact filenames and aspect ratios) and log every swap in `IMAGE_REPLACEMENT_MAP.md`.
- Keep `vercel.json` cache headers set to `public, max-age=0, must-revalidate` for `.js`, `.css`, and `.svg` so in-place edits reflect immediately in browsers.
- Edit project titles/copy via the Google Sheet CMS tabs (`CMS: Product`, `CMS: Visual`, `CMS: Lab`) rather than hardcoding fragile regexes.
- Run `python3 automation/devtools_audit.py` and `python3 automation/walkthrough_sim.py` after any visual change to verify zero 404s, zero `pageerror` crashes, and smooth 5-viewport layout.
