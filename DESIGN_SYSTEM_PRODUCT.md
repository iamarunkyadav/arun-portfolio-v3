# Design System Reference: Product Website (/product/)

Auto-extracted from `dist/product/` so you can study every token, layout rule, effect, and asset count and swap parts cleanly.

## 1. Architecture & Tech Stack
Astro static site optimized for case-study storytelling, editorial typography, and interactive cards/micro-games (`SnakeGame`, SFX audio hooks). Routes include `/product/`, `/product/about/`, `/product/collection/*`, `/product/contact/`, and `/product/projects/{voy,plutus,happystack,feedback}/` (original slugs preserved for zero 404s).

## 2. Exact Asset & DOM Inventory

| Asset / Element | Count | Notes |
|---|---:|---|
| HTML Routes | 23 | Compiled static pages in `dist/product/` |
| CSS Bundles | 11 | Core layout, reset, and component styles |
| JS Bundles | 40 | Hydration, routing, scroll, and WebGL modules |
| Image Files | 1 | `.webp`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.avif` |
| `<img>` Tags (HTML) | 82 | Total rendered image slots across HTML pages |
| Video Files | 0 | `.mp4`, `.webm`, `.mov` |
| `<video>` Tags (HTML) | 27 | Looping reels and case-study media |
| Standalone SVG Files | 16 | Icons, masks, wordmarks, decorative paths |
| Inline `<svg>` Elements | 136 | Embedded clipPaths, arrows, logos, shapes |
| Font Files | 0 | `.woff`, `.woff2`, `.ttf`, `.otf` |
| Overlay / Loader / Transition Mentions | 1221 | Curtains, modals, loaders, backdrop wrappers |

## 3. Color Palette & CSS Custom Properties
These colors come directly from the site's compiled stylesheets. The most frequent hex values reveal the dominant surface, ink, and accent roles, while CSS custom properties act as the reusable semantic tokens you can edit globally without touching every component.

### Top Hex Colors (by CSS frequency)
| Hex | Occurrences |
|---|---:|
| `#fff` | 34 |
| `#efeeeb` | 20 |
| `#90211d` | 20 |
| `#f2ebde` | 20 |
| `#d3ead0` | 20 |
| `#2b5164` | 16 |
| `#fdfdfd` | 11 |
| `#030303` | 10 |
| `#232323` | 10 |
| `#346279` | 10 |
| `#f6f5f4` | 10 |
| `#f9f6f0` | 10 |
| `#244c20` | 10 |
| `#2f7928` | 10 |
| `#fef0f3` | 10 |
| `#000` | 6 |
| `#007aff` | 1 |
| `#fafafa` | 1 |
| `#e5c6fd` | 1 |
| `#faebd7` | 1 |

### CSS Custom Properties (Sample, first 40)
```css
:root {
  --about-box: calc(var(--box-size) * .5);
  --border-opacity: 0;
  --box-size: calc((100vw - var(--container-spacing) * 2) / 10);
  --box-size: calc((100vw - var(--container-spacing) * 2) / 3);
  --box-size: calc((100vw - var(--container-spacing) * 2) / 4);
  --box-size: calc((100vw - var(--container-spacing) * 2) / 6);
  --box-size: calc((100vw - var(--container-spacing) * 2) / 8);
  --br-sm: 4px;
  --color-border: var(--color-border-t1);
  --color-border: var(--color-border-t2);
  --color-border: var(--color-border-t3);
  --color-border: var(--color-border-t4);
  --color-border-light: var(--color-border-light-t1);
  --color-border-light: var(--color-border-light-t2);
  --color-border-light: var(--color-border-light-t3);
  --color-border-light: var(--color-border-light-t4);
  --color-border-light-t1: rgba(0,0,0,.04);
  --color-border-light-t2: #efeeeb;
  --color-border-light-t3: #f2ebde;
  --color-border-light-t4: #d3ead0;
  --color-border-t1: rgba(0,0,0,.07);
  --color-border-t2: rgba(43,81,100,.1);
  --color-border-t3: rgba(144,33,29,.1);
  --color-border-t4: #d3ead0;
  --color-box: var(--color-box-t1);
  --color-box: var(--color-box-t2);
  --color-box: var(--color-box-t3);
  --color-box: var(--color-box-t4);
  --color-box-t1: #fdfdfd;
  --color-box-t2: #f6f5f4;
  --color-box-t3: #f9f6f0;
  --color-box-t4: #fef0f3;
  --color-primary: var(--color-primary-t1);
  --color-primary: var(--color-primary-t2);
  --color-primary: var(--color-primary-t3);
  --color-primary: var(--color-primary-t4);
  --color-primary-2: var(--color-primary-2-t1);
  --color-primary-2: var(--color-primary-2-t2);
  --color-primary-2: var(--color-primary-2-t3);
  --color-primary-2: var(--color-primary-2-t4);
}
```

## 4. Typography System
Typography pairs high-impact display faces for headings with clean, legible sans-serif or monospace faces for body copy and micro-labels. Editing the `font-family` declaration or CSS variable swaps the feel across an entire site in one change.

| Font Family Declaration | Uses |
|---|---:|
| `var(--font-mono)` | 23 |
| `Instrument Serif` | 22 |
| `Space Grotesk` | 11 |
| `Sora` | 11 |
| `Geist Mono` | 11 |
| `var(--font-display)` | 11 |
| `var(--font-body)` | 8 |
| `inherit` | 3 |
| `Editorial New` | 2 |
| `Neue Montreal` | 2 |
| `Supply Mono` | 1 |
| `sans-serif` | 1 |
| `var(--font-mono)!important` | 1 |

## 5. Grid, Layout, Sizing & Responsive Breakpoints
Fluid sizing relies on viewport units, CSS `calc()`, and responsive `@media` queries so typography, cards, and media scale proportionally from `390px` phones up to `2560px` 2K/4K monitors without horizontal overflow.

Detected **`17` unique `@media` rules** (showing first 20):
```css
@media (max-width: 768px) { /* ... */ }
@media (max-width:1080px) { /* ... */ }
@media (max-width:1080px),(hover:none) and (pointer:coarse) { /* ... */ }
@media (max-width:1280px) { /* ... */ }
@media (max-width:1280px) and (max-width:480px) { /* ... */ }
@media (max-width:1440px) { /* ... */ }
@media (max-width:480px) { /* ... */ }
@media (max-width:768px) { /* ... */ }
@media (max-width:768px),(hover:none) and (pointer:coarse) { /* ... */ }
@media (min-width:1281px) { /* ... */ }
@media (min-width:1480px) { /* ... */ }
@media (min-width:2400px) { /* ... */ }
@media (prefers-reduced-motion) { /* ... */ }
@media (prefers-reduced-motion: reduce) { /* ... */ }
@media (prefers-reduced-motion:reduce) { /* ... */ }
@media screen and (min-width: 1024px) and (max-width: 1919px) { /* ... */ }
@media screen and (min-width: 1920px) { /* ... */ }
```

## 6. Motion, Transitions, WebGL & Interactions
Uses GSAP + ScrollTrigger in an unpinned vertical flow for `.services-sec` (avoiding Lenis horizontal-pin jitter) and lightened `FooterMiddle` transitions (`pin:!1, scrub:.3`) to prevent main-thread freezes. Hover states, subtle card reveals, and inline SVG iconography keep the reading experience snappy (60 FPS on mobile walkthrough checks).

Detected runtime libraries & engines:
- **GSAP**
- **Lenis Smooth Scroll**
- **SplitText / ScrambleText**

## 7. How to Safely Customize This Site
- Replace images in-place (preserving exact filenames and aspect ratios) and log every swap in `IMAGE_REPLACEMENT_MAP.md`.
- Keep `vercel.json` cache headers set to `public, max-age=0, must-revalidate` for `.js`, `.css`, and `.svg` so in-place edits reflect immediately in browsers.
- Edit project titles/copy via the Google Sheet CMS tabs (`CMS: Product`, `CMS: Visual`, `CMS: Lab`) rather than hardcoding fragile regexes.
- Run `python3 automation/devtools_audit.py` and `python3 automation/walkthrough_sim.py` after any visual change to verify zero 404s, zero `pageerror` crashes, and smooth 5-viewport layout.
