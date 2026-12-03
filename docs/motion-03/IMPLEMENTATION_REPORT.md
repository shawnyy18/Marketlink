# Phase 03 Implementation Report

## Outcome

Phase 03 adds a signature scroll-driven product story and restrained catalog interaction while preserving the Phase 02 hero, catalog filtering, product dialogs, inquiry behavior, semantic content, and framework-free Vite architecture.

## Implemented work

- Added a five-product Connected Catalog section using existing optimized product assets.
- Added GSAP ScrollTrigger as a subpath import from the existing GSAP dependency; no new package was installed.
- Used CSS sticky positioning instead of ScrollTrigger pinning to preserve native layout and avoid pin spacers.
- Added one bounded scrubbed timeline for product, route, label, and background coordination.
- Added a normal-flow mobile/tablet and reduced-motion presentation.
- Added product-card hover and keyboard-focus parity.
- Added capped catalog batch transitions using the Web Animations API rather than loading GSAP on the products route.
- Added an `aria-live` result count while preserving synchronous filter accuracy and focus.
- Added cleanup for ScrollTrigger, GSAP media contexts, catalog animations, and custom events.
- Added 39 focused Phase 03 browser checks and repeatable screenshot/performance scripts.

## Why pinning was not used

The product stage is sticky in CSS while the five text steps create the required scroll length. This achieves the visual behavior of a short pinned story without JavaScript pinning, scroll interception, or generated spacer elements. Testing showed that the simpler model maintained layout stability and keyboard behavior while still producing a distinctive desktop experience.

## Source changes

- `src/main.js`: story data, semantic story markup, catalog update events, responsive module loading, and lifecycle cleanup.
- `src/styles.css`: product-story art direction, sticky desktop stage, normal-flow responsive layouts, and focus-equivalent card states.
- `src/motion/story.js`: ScrollTrigger timeline, product transitions, labels, route drawing, color states, and cleanup.
- `src/motion/catalog.js`: capped Web Animations API entrances and cleanup.
- `tests/motion-story.mjs`: story, catalog, responsive, touch, reduced-motion, failure, and lifecycle tests.
- `scripts/capture-motion-03.mjs`: sequential visual capture.
- `scripts/measure-motion-03.mjs`: reproducible local lab measurements.
- `package.json`: `qa:story` command.

## Bundle comparison

| Artifact | Phase 02 gzip | Phase 03 gzip | Change |
|---|---:|---:|---:|
| Main CSS | 6.98 kB | 7.99 kB | +1.01 kB |
| Main JS | 11.23 kB | 12.25 kB | +1.02 kB |
| Home hero + shared GSAP | 28.72 kB | 28.91 kB | +0.19 kB |
| Desktop story / ScrollTrigger | — | 18.55 kB | desktop only |
| Catalog enhancement | — | 0.51 kB | products route only |

Total initial JavaScript gzip is approximately 59.71 kB for desktop home, 41.16 kB for mobile home, and 12.76 kB for the product catalog. The desktop story chunk is not requested at 860px and below or in reduced-motion sessions.

## Boundaries preserved

- No inquiry logic or endpoint change.
- No new business or operational claim.
- No dependency upgrade, environment-variable change, push, or deployment.
- No SEO remediation claim; the known initial-HTML, canonical, sitemap, and structured-data work remains separate.
- No Phase 04 implementation.
