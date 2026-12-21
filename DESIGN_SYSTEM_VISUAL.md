# Design System Reference: Visual Website (/visual/)

Auto-extracted from `dist/visual/` so you can study every token, layout rule, effect, and asset count and swap parts cleanly.

## 1. Architecture & Tech Stack
Next.js static export (`_next/static/`, restored `__NEXT_DATA__` hydration payload) combining an interactive landing showcase (`/visual/`) with a two-mode 3D gallery (`/visual/journal/`). Text and metadata are patched safely via Babel AST (`patch_js_ast.mjs`) so React hydration never overwrites Arun's content with cloned strings.

## 2. Exact Asset & DOM Inventory

| Asset / Element | Count | Notes |
|---|---:|---|
| HTML Routes | 2 | Compiled static pages in `dist/visual/` |
| CSS Bundles | 4 | Core layout, reset, and component styles |
| JS Bundles | 26 | Hydration, routing, scroll, and WebGL modules |
| Image Files | 158 | `.webp`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.avif` |
| `<img>` Tags (HTML) | 0 | Total rendered image slots across HTML pages |
| Video Files | 3 | `.mp4`, `.webm`, `.mov` |
| `<video>` Tags (HTML) | 0 | Looping reels and case-study media |
| Standalone SVG Files | 7 | Icons, masks, wordmarks, decorative paths |
| Inline `<svg>` Elements | 1 | Embedded clipPaths, arrows, logos, shapes |
| Font Files | 490 | `.woff`, `.woff2`, `.ttf`, `.otf` |
| Overlay / Loader / Transition Mentions | 54 | Curtains, modals, loaders, backdrop wrappers |

## 3. Color Palette & CSS Custom Properties
These colors come directly from the site's compiled stylesheets. The most frequent hex values reveal the dominant surface, ink, and accent roles, while CSS custom properties act as the reusable semantic tokens you can edit globally without touching every component.

### Top Hex Colors (by CSS frequency)
| Hex | Occurrences |
|---|---:|
| `#fff` | 35 |
| `#000` | 16 |
| `#080808` | 3 |
| `#86868b` | 2 |
| `#fc0` | 1 |

### CSS Custom Properties (Sample, first 40)
```css
:root {
  --book-body-size: clamp(0.5rem,0.95cqw,1rem);
  --book-inset-bottom: 16px;
  --book-inset-bottom: 24px;
  --book-inset-side: 16px;
  --book-inset-side: 24px;
  --book-inset-top: 16px;
  --book-inset-top: 24px;
  --book-title-size: clamp(1.75rem,7.5cqw,6rem);
  --button-radius: max(0px,calc(var(--card-radius) - var(--card-inset)));
  --card-inset: 16px;
  --card-inset: 32px;
  --card-radius: 0px;
  --card-radius: 48px;
  --card-radius: var(--card-radius-small);
  --card-radius-small: 30px;
  --content-width: min(1255px,calc(var(--large-card-media) * 16 / 9));
  --corner-control: calc(var(--corner-radius) * 0.09);
  --corner-radius: var(--button-radius);
  --corner-radius: var(--card-radius);
  --far-control: calc(100% - var(--corner-control));
  --feed-gap: 44px;
  --feed-gap: 72px;
  --feed-gap-inner: 32px;
  --font-basic: "interDisplay","interDisplay Fallback";
  --font-basic-ja: "Zen Kaku Gothic New","Zen Kaku Gothic New Fallback";
  --font-dela-gothic: "Dela Gothic One","Dela Gothic One Fallback";
  --font-super: sans-serif;
  --font-ui: var(--font-basic),-apple-system,blinkmacsystemfont,"Segoe UI",system-ui,sans-serif;
  --font-ui: var(--font-basic-ja),sans-serif;
  --height: calc(100vh - 184px);
  --height: calc(100vh - 264px);
  --large-card-chrome: 168px;
  --large-card-media: max(320px,calc(100vh - var(--large-card-chrome)));
  --max-height: calc(var(--max-width) * 1.3333);
  --max-width: calc(90vw - 30px);
  --portrait-areas: "greeting greeting" "contacts portrait";
  --portrait-areas: "greeting portrait" "contacts contacts";
  --portrait-areas: "greeting" "contacts" "portrait";
  --portrait-areas: "greeting" "portrait" "contacts";
  --portrait-areas: "portrait greeting" "contacts contacts";
}
```

## 4. Typography System
Typography pairs high-impact display faces for headings with clean, legible sans-serif or monospace faces for body copy and micro-labels. Editing the `font-family` declaration or CSS variable swaps the feel across an entire site in one change.

| Font Family Declaration | Uses |
|---|---:|
| `Zen Kaku Gothic New` | 363 |
| `Dela Gothic One` | 123 |
| `var(--font-basic)` | 5 |
| `var(--font-ui)` | 3 |
| `var(--font-dela-gothic),sans-serif` | 3 |
| `interDisplay` | 2 |
| `DM Sans,sans-serif` | 2 |
| `InterDisplay` | 2 |
| `interDisplay Fallback` | 1 |
| `interDisplay,interDisplay Fallback` | 1 |
| `Zen Kaku Gothic New Fallback` | 1 |
| `Zen Kaku Gothic New,Zen Kaku Gothic New Fallback` | 1 |
| `Dela Gothic One Fallback` | 1 |
| `Dela Gothic One,Dela Gothic One Fallback` | 1 |
| `inherit` | 1 |

## 5. Grid, Layout, Sizing & Responsive Breakpoints
Fluid sizing relies on viewport units, CSS `calc()`, and responsive `@media` queries so typography, cards, and media scale proportionally from `390px` phones up to `2560px` 2K/4K monitors without horizontal overflow.

Detected **`18` unique `@media` rules** (showing first 20):
```css
@media(hover:hover)and (pointer:fine) { /* ... */ }
@media(hover:none) { /* ... */ }
@media(max-height:500px) { /* ... */ }
@media(max-width:1024px) { /* ... */ }
@media(max-width:1050px) { /* ... */ }
@media(max-width:760px) { /* ... */ }
@media(max-width:768px) { /* ... */ }
@media(max-width:768px)and (min-aspect-ratio:4/5) { /* ... */ }
@media(min-height:620px)and (prefers-reduced-motion:no-preference) { /* ... */ }
@media(min-width:1025px)and (max-width:1440px) { /* ... */ }
@media(min-width:1441px) { /* ... */ }
@media(min-width:640px) { /* ... */ }
@media(min-width:761px) { /* ... */ }
@media(min-width:769px) { /* ... */ }
@media(min-width:769px)and (max-width:1024px) { /* ... */ }
@media(min-width:769px)and (min-height:600px)and (prefers-reduced-motion:no-preference) { /* ... */ }
@media(prefers-reduced-motion:no-preference) { /* ... */ }
@media(prefers-reduced-motion:reduce) { /* ... */ }
```

## 6. Motion, Transitions, WebGL & Interactions
The `/visual/journal/` gallery runs a two-mode spatial experience: (1) an infinite 3D curved wall on `#12101c` indigo-black with cursor-tracked tilt, specular sheen, and floating `overlay.png` parallax (`translateZ(44px)`), and (2) a flat horizontal carousel (`#slug` hash) whose background dynamically shifts (`0.65s`) to the active artwork's dominant color, with a framed Story Card flip inside the carousel.

Detected runtime libraries & engines:
- **Three.js / WebGL**
- **OGL Shader Engine**

## 7. How to Safely Customize This Site
- Replace images in-place (preserving exact filenames and aspect ratios) and log every swap in `IMAGE_REPLACEMENT_MAP.md`.
- Keep `vercel.json` cache headers set to `public, max-age=0, must-revalidate` for `.js`, `.css`, and `.svg` so in-place edits reflect immediately in browsers.
- Edit project titles/copy via the Google Sheet CMS tabs (`CMS: Product`, `CMS: Visual`, `CMS: Lab`) rather than hardcoding fragile regexes.
- Run `python3 automation/devtools_audit.py` and `python3 automation/walkthrough_sim.py` after any visual change to verify zero 404s, zero `pageerror` crashes, and smooth 5-viewport layout.
