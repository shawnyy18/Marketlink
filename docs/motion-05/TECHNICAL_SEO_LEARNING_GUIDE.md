# Technical SEO Learning Guide

## The original problem

The previous source HTML had good basic metadata but an empty application mount:

```html
<div id="app"></div>
```

`src/main.js` generated the page after JavaScript loaded. A modern search engine may execute that JavaScript, but crawling and rendering are separate stages. JavaScript rendering can be delayed, fail, consume more resources, or expose different diagnostic results from the raw response. Other clients and sharing tools may not execute the application at all.

The important interview explanation is: accessible browser DOM after JavaScript is not the same evidence as meaningful initial HTML in the HTTP response.

## Static generation versus client rendering

Client rendering builds the substantive document in the browser. Static generation builds it ahead of time. Phase 05 uses Vite's existing HTML transformation hook to call the same templates that the browser uses.

Relevant code:

- `src/main.js` — `renderPage(routePage)` returns home or catalog markup.
- `vite.config.js` — the `marketlink-static-html` plugin replaces the empty mount during the build.
- `src/client.js` — loads CSS and calls `initApp()` in the browser.
- `src/main.js` — `initApp()` preserves existing nodes and attaches behavior.

This is not a crawler-only snapshot. Users and crawlers receive the same substantive HTML.

## Build sequence

```text
npm run build
  → Vite processes index.html and products/index.html
  → transformIndexHtml selects the route
  → renderPage(route) returns semantic markup
  → JSON-LD is generated from verified route/product data
  → dist/index.html and dist/products/index.html are written
```

At runtime:

```text
browser parses meaningful HTML
  → client.js loads
  → initApp() sees existing content
  → handlers are attached
  → optional motion modules load by route, viewport, and preference
```

## Progressive enhancement

Progressive enhancement means the core content works first, then JavaScript adds convenience and motion. On this site:

- Without JavaScript, users can read the home page, navigate with anchors, and browse the first 24 catalog products.
- With JavaScript, navigation, dialogs, filters, search, load-more, inquiry UI, history behavior, and motion become available.
- With reduced motion, content remains complete while optional motion modules are skipped.
- If a motion import fails, the static final composition remains visible.

This is how advanced motion and technical SEO coexist: motion changes presentation and choreography, not whether content exists.

## Canonical URLs

A canonical tells search systems which URL represents a page when multiple variants can expose the same content. It is a hint, not a forced redirect.

The live apex redirects to `www`, so the implementation uses:

```html
<link rel="canonical" href="https://www.marketlinkdistributioninc.com/products/">
```

The hosting redirect policy should agree with the canonical. `vercel.json` requests trailing slashes so `/products` can redirect to `/products/` after deployment. A canonical alone does not remove the duplicate URL from the web.

## XML sitemap

`public/sitemap.xml` is a discovery list of intended canonical pages. It is not a guarantee of indexing and does not improve content quality by itself. This sitemap contains only `/` and `/products/`; it excludes invented product-detail URLs, invalid routes, and duplicates. No `lastmod` value is included because no reliable publication date exists.

## robots.txt

`public/robots.txt` permits crawling and declares the sitemap. Robots rules control crawler access; they are not a reliable way to remove a URL from an index. Blocking rendering assets would also make pages harder to evaluate, so no such block is added.

## Structured data

JSON-LD describes page entities in machine-readable form. In `vite.config.js`, `structuredData(page)` generates:

- `Organization` with verified name, URL, and logo.
- `WebSite` with the canonical site identity.
- `BreadcrumbList` for the catalog hierarchy.
- `ItemList` for the actual catalog sequence.

It does not create `Offer` or rich Product claims, because price, availability, and offer details are not verified. Valid JSON-LD makes content understandable; it does not guarantee a rich result.

## Soft 404s

A soft 404 occurs when an invalid or missing page returns a success status, often with a generic application shell. This wastes crawl attention and sends ambiguous indexing signals.

Vite preview serves its application fallback for unknown paths, so it cannot prove production 404 behavior. The correct checks are:

- inspect the actual hosting configuration;
- avoid catch-all rewrites that force every path to `200`;
- request a random invalid production URL and inspect the status.

The current production deployment returned a real `404` during this phase. The new `vercel.json` contains no catch-all rewrite.

## Testing the implementation

Build and inspect raw files:

```sh
npm run build
rg -n '<h1|<main|rel="canonical"|application/ld\+json' dist/index.html dist/products/index.html
```

Run automated route and no-JavaScript validation:

```sh
npm run preview -- --host 127.0.0.1 --port 4173
SITE_URL=http://127.0.0.1:4173 npm run qa:seo
```

Run the complete regression group:

```sh
SITE_URL=http://127.0.0.1:4173 npm run qa
SITE_URL=http://127.0.0.1:4173 npm run qa:motion
SITE_URL=http://127.0.0.1:4173 npm run qa:story
```

Inspect live HTTP behavior independently:

```sh
curl -sS -I https://marketlinkdistributioninc.com/
curl -sS -I https://www.marketlinkdistributioninc.com/products
curl -sS -I https://www.marketlinkdistributioninc.com/products/
curl -sS -I https://www.marketlinkdistributioninc.com/not-a-real-route
```

## How to explain the solution in an interview

A concise answer:

> The Vite site originally returned an empty application mount and relied on JavaScript for all meaningful content. I separated pure rendering from browser initialization, reused the existing route templates in a Vite HTML-transform plugin, and made the client enhance the generated DOM in place. I then aligned canonicals with observed production redirects, added a canonical-only sitemap, conservative JSON-LD from the shared dataset, and automated raw-HTML plus no-JavaScript tests. The motion modules remain optional and route-scoped, so the creative experience is preserved without making content dependent on animation.

## Common mistakes avoided

- Migrating frameworks for a two-route static-generation problem.
- Maintaining separate SEO markup and browser markup.
- Testing only the rendered DOM.
- Choosing the apex canonical without checking redirects.
- Adding fabricated price, address, availability, review, or offer schema.
- Treating a sitemap as proof of indexing.
- Treating Vite preview fallback behavior as production status behavior.
- Hiding content until animations initialize.
- Claiming field Core Web Vitals from one local run.

## Safe future extension

When a verified new route is added, update the HTML build input, its unique metadata, the route renderer, sitemap inventory, structured data only where supported, and the SEO test matrix. Then confirm direct production status and redirect behavior after an approved deployment.
