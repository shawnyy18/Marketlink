# Rendering Architecture

## Decision

Phase 05 uses Option A: build-time static HTML generation, combined with the existing progressive enhancement architecture.

The site has two known indexable entries and already expresses its UI with synchronous JavaScript template functions. Vite can call those functions while transforming each HTML entry, which produces useful HTML without adding a browser renderer, a framework, or a duplicate template system.

## Options evaluated

### Option A — Build-time static HTML generation (selected)

Strengths:

- Reuses the existing `homePage()`, `productsPage()`, product-card templates, and product dataset.
- Adds no runtime or build dependency.
- Generates deterministic content for each known route.
- Keeps route-specific dynamic imports and motion architecture intact.
- Is easy to validate by parsing `dist/*.html`.

Tradeoff: `vite.config.js` imports the synchronous application renderer. The renderer must remain browser-global-free while producing markup. Browser-only initialization therefore lives behind `initApp()`.

### Option B — Build-time prerendering (rejected)

A headless browser could execute the application and serialize its DOM. That would work, but it adds browser availability and timing as build requirements, makes animation/module timing relevant to build output, and is harder to keep deterministic. The repository already has reusable synchronous templates, so browser prerendering is unnecessary weight.

### Option C — Hand-authored static templates with enhancement (rejected)

Writing the home and catalog markup directly in their HTML entries would improve raw HTML, but it would duplicate markup and catalog data already held in JavaScript. That creates drift between the no-JavaScript and enhanced experiences. The build-time renderer achieves the same semantic output without a second source of truth.

## Data and render flow

```text
src/data/products.js
        │
        ▼
src/main.js: renderPage(route)
        │
        ├──────────────► Vite transformIndexHtml ──► dist route HTML
        │                                             │
        │                                             ├─ meaningful content
        │                                             └─ route JSON-LD
        │
        └──────────────► src/client.js ──► initApp()
                                             │
                                             ├─ keep existing static nodes
                                             ├─ attach navigation/dialog/form/catalog
                                             └─ load route motion modules
```

## Source responsibilities

- `src/data/products.js`: authoritative catalog data currently used by visible cards and structured ItemList data.
- `src/main.js`:
  - `renderPage(routePage)` returns complete route markup.
  - `initApp()` checks whether the build already supplied children and only renders when the mount is empty.
  - Existing initializers attach behavior to the supplied markup.
- `src/client.js`: browser entry that imports CSS and starts enhancement.
- `vite.config.js`:
  - identifies the route from the HTML entry path;
  - replaces the empty mount with the shared rendered page;
  - injects a route-appropriate JSON-LD graph.
- `index.html` and `products/index.html`: route metadata and build entry shells.

## Why CSS moved to the client entry

`vite.config.js` imports `src/main.js` in Node during the build. Keeping the CSS import in that shared rendering module would couple server-side markup generation to a browser-oriented asset import. `src/client.js` now owns the CSS import, while `src/main.js` stays usable in both build and browser contexts.

## Progressive enhancement contract

The static output is the fallback and the content source, not a temporary loading skeleton. JavaScript must:

1. Detect existing children in `#app`.
2. Avoid replacing them.
3. Attach interaction handlers.
4. Preserve visible content if a dynamic motion import fails.
5. Avoid loading motion when reduced motion is requested.

The attribute `data-static-rendered="true"` provides a testable marker. The SEO suite verifies that one header, main, and footer remain after initialization.

## Catalog behavior

The static catalog exposes the first 24 products to no-JavaScript clients. On initialization, the existing catalog controller renders the interactive state from the same 114-item dataset, preserving search, category filters, load-more behavior, product dialogs, and URL/history behavior. This is progressive replacement inside the catalog grid, not duplication of page landmarks.

## Motion coexistence

Motion remains optional and route-scoped:

- Home loads the hero motion module.
- Desktop home may also load the ScrollTrigger story module.
- Products loads the catalog motion module.
- Reduced-motion users do not load those enhancements.
- Import failure leaves the final static composition visible.

No meaningful text is created exclusively by GSAP, ScrollTrigger, SVG, canvas, or animation state.

## Maintenance rules

- Add a route only when it has unique, substantive content and include it consistently in build inputs, metadata, sitemap generation, routing tests, and JSON-LD as appropriate.
- Keep render functions synchronous and free of browser globals.
- Generate visible cards and schema from verified shared data.
- Never add bot-only rendering.
- Re-run `npm run qa:seo` after changing route markup, metadata, canonical policy, schema, or hosting routes.
