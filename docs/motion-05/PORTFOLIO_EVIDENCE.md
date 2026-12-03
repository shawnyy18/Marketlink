# Portfolio Evidence

## Case-study summary

Marketlink's motion website had strong visual and interaction quality but returned an empty application shell in its initial HTML. Phase 05 converted the framework-free Vite application to build-time generated, route-specific HTML without changing frameworks, duplicating content, or weakening the GSAP and ScrollTrigger experience.

## Problem

- Empty initial `#app` on home and products routes.
- Complete dependence on browser JavaScript for meaningful content.
- No canonical links, XML sitemap, or structured data.
- Duplicate live `/products` and `/products/` URL variants.
- Need to preserve a validated 88-check motion/functionality baseline.

## Technical decision

I extracted a pure `renderPage(route)` boundary from the existing application and invoked it through Vite's `transformIndexHtml`. The browser entry now progressively enhances the build-rendered DOM instead of rebuilding the page.

Why this is notable:

- No React/Next migration.
- No headless-browser prerender dependency.
- No separate SEO templates.
- No crawler-specific rendering.
- Existing product data powers cards and catalog ItemList schema.
- Existing route-level motion chunks and reduced-motion behavior remain intact.

## Evidence

### Raw HTML

Before:

```html
<div id="app"></div>
```

After:

```html
<div id="app" data-static-rendered="true">
  <header>...</header>
  <main id="main-content">
    <h1>...</h1>
    ...
  </main>
  <footer>...</footer>
</div>
```

### Automated validation

- 62 technical SEO checks cover raw output, metadata, schema, sitemap, robots, JavaScript-disabled content, progressive enhancement, and routing policy.
- The established 88 browser checks remain the regression baseline for the hero, ScrollTrigger story, catalog, responsive layouts, accessibility, module-failure fallback, and image loading.
- The reusable repository skill passes the official structural validator.

### Performance framing

- Home HTML: 0.56 kB to 8.25 kB gzip.
- Products HTML: 0.54 kB to 5.68 kB gzip.
- Client JavaScript: approximately +0.27 kB gzip.
- Established motion chunks: unchanged.
- Local measured CLS: still 0 for desktop home, mobile home, and desktop catalog.

The additional HTML is the intended content payload, not duplicate hidden markup.

## Files that demonstrate the work

- `vite.config.js` — static route generation and conservative JSON-LD.
- `src/main.js` — shared route renderer and in-place application enhancement.
- `src/client.js` — browser bootstrap.
- `tests/seo.mjs` — raw, browser, no-JavaScript, schema, sitemap, and routing-policy checks.
- `public/sitemap.xml` and `public/robots.txt` — canonical discovery controls.
- `vercel.json` — trailing-slash policy without a soft-404 catch-all.
- `.agents/skills/technical-seo-web-development/SKILL.md` — reusable evidence-based workflow.

## Interview talking points

1. I measured the raw response and browser DOM separately, which exposed the real rendering gap.
2. I selected the smallest architecture that fit the repository: Vite static generation from shared synchronous templates.
3. I used observed redirects to choose the canonical host instead of assuming it.
4. I kept schema conservative because accurate structured data is more important than maximum schema volume.
5. I tested no-JavaScript content and ensured JavaScript did not duplicate page landmarks.
6. I preserved creative motion as an enhancement, including reduced-motion and failure fallbacks.
7. I reported local lab results as local lab results and did not claim indexing, rankings, Lighthouse scores, or field Core Web Vitals.

## Limitations stated transparently

- The implementation is local and not deployed.
- Search-engine crawling and indexing are not verified.
- The live duplicate product URL remains until deployment applies the redirect policy.
- The inquiry form still does not deliver messages to a business endpoint.
- Production analytics, Search Console, and field performance data were outside this phase.

## Recommended visual evidence

The `docs/motion-05/screenshots/` directory contains final desktop and mobile captures generated from the validated local build. For a portfolio presentation, pair those images with a short raw-HTML diff and the validation counts rather than presenting an SEO score without comparable audit conditions.
