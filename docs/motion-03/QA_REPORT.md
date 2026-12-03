# Phase 03 QA Report

## Validation result

| Suite | Result |
|---|---:|
| Production build | Pass |
| Existing browser regression suite | 34/34 pass |
| Phase 02 hero motion suite | 15/15 pass |
| Phase 03 story/catalog suite | 39/39 pass |
| Total automated browser checks | 88/88 pass |

The final suites ran against the Vite production preview, not only the development server.

## Covered behavior

- Existing hero initialization and final state.
- Five semantic product-story steps and five desktop stage products.
- Scroll progress through first, third, and fifth product states.
- ScrollTrigger/stage cleanup on page lifecycle end.
- Catalog filtering accuracy and result count.
- Keyboard focus retention during category changes.
- Product-card focus-equivalent depth feedback.
- Mobile touch filtering and product dialog opening.
- Reduced-motion module avoidance and static product availability.
- Failed story-module fallback.
- All 114 catalog images decoding.
- No tested console errors.
- No horizontal overflow at 320, 390, 768, 1024, and 1440px.

## Visual evidence

- [Desktop step 01 — Snapea](screenshots/story-desktop-01-snapea.png)
- [Desktop step 03 — Goody Root Beer](screenshots/story-desktop-03-goody.png)
- [Desktop step 05 — Harry Dark Chocolate](screenshots/story-desktop-05-harry.png)
- [Mobile step 01 — Snapea](screenshots/story-mobile-01-snapea.png)
- [Mobile step 05 — Harry Dark Chocolate](screenshots/story-mobile-05-harry.png)
- [Reduced-motion normal-flow story](screenshots/story-reduced-motion.png)
- [Filtered desktop catalog](screenshots/catalog-desktop-filtered.png)

Visual inspection confirmed strong product scale, readable text, stable sticky positioning, coherent route progress, distinct product silhouettes, intentional mobile cards, and preserved catalog hierarchy.

## Bundle results

| File | Raw | Gzip |
|---|---:|---:|
| Main CSS | 33.18 kB | 7.99 kB |
| Main JS | 52.70 kB | 12.25 kB |
| Shared GSAP/tokens | 70.20 kB | 27.55 kB |
| Existing hero module | 3.52 kB | 1.36 kB |
| Desktop story + ScrollTrigger | 45.36 kB | 18.55 kB |
| Catalog enhancement | 0.92 kB | 0.51 kB |

## Available lab measurements

Environment: local Vite production preview, unthrottled headless Chrome. These are reproducible lab observations, not Lighthouse scores or real-user field data.

| Route/device | CLS | LCP | Long tasks | Script transfer |
|---|---:|---:|---:|---:|
| Desktop home, 1440×1000 | 0 | 208 ms | 1 | 60,339 bytes |
| Mobile home, 390×844 | 0 | 68 ms | 0 | 41,667 bytes |
| Desktop catalog, 1440×1000 | 0 | 80 ms | 0 | 13,711 bytes |

The local timings are not representative of real networks or devices. Lighthouse and CrUX data were unavailable, so no Lighthouse performance/accessibility score or field metric is claimed.

## Accessibility result

- Meaningful story content is semantic HTML in reading order.
- Decorative animated stage is hidden from assistive technology.
- Product links remain keyboard accessible before and during scrolling.
- Category filtering retains keyboard focus and announces result count politely.
- Hover states have focus equivalents.
- Reduced-motion and module-failure states preserve all five products.
- No autoplay, scroll hijacking, or hover-only functionality was introduced.

## Limitations

- No motion video was produced because the installed Playwright environment still lacks its optional FFmpeg binary. Sequential frames provide the requested evidence.
- No field performance dataset or automated accessibility scoring tool was available.
- The known SEO baseline remains unchanged.
- Three development-toolchain findings remain documented for isolated remediation.
