# Technical SEO, Performance, and Accessibility Baseline

**Production checked:** 2026-12-03  
**Scope:** Home and `/products/`  
**Important:** Measured lab observations, field data, and recommendations are separated below.

## Summary

Marketlink has unique titles/descriptions, crawl-permitting robots directives, sensible rendered headings, internal navigation, optimized product formats, and a small JavaScript/CSS bundle. The largest SEO risk is architectural: the built HTML contains no main content. Search engines that do not execute or successfully render the JavaScript see an empty `#app`. Motion must not deepen that dependency.

Before motion ships, Phase 02 should establish an indexable rendering strategy and complete canonical, sitemap, structured-data, and sharing metadata. Performance work should protect the existing low CLS and small script bundle while setting explicit image/motion budgets.

## Crawl and indexability

| Check | Current state | Risk | Recommended action |
|---|---|---|---|
| HTTPS | Available; apex redirects 308 to `www` | Low | Keep one canonical host and redirect all variants consistently |
| HTTP status | Home and `/products/` return 200 | Low | Add automated release checks |
| `robots.txt` | 200; `User-agent: *`, `Allow: /` | Low | Add sitemap location after sitemap exists |
| XML sitemap | `/sitemap.xml` returns 404 | High | Generate sitemap with canonical home/catalog and future detail URLs |
| Canonical tags | Missing | High | Add absolute self-referencing canonicals using the `www` host |
| Initial HTML content | Empty `#app`; content injected by JS | High | Pre-render/static-render routes or emit semantic HTML during build |
| No-JS experience | Blank body except skip link | High | Ensure content and navigation survive animation/app script failure |
| Redirect consistency | Apex → `www` verified | Low | Verify HTTP→HTTPS and trailing-slash policy in deployment settings |

## Metadata

### Present

- Unique page titles for home and catalog.
- Unique meta descriptions.
- `index, follow` robots meta.
- Language set to English.
- Viewport and theme color.
- Open Graph type, title, description, and image path.
- Favicon.

### Missing or incomplete

- Canonical URL.
- `og:url` and `og:site_name`.
- Absolute `og:image` URL and explicit width/height/type.
- Twitter/X card metadata.
- Social-share image designed for 1200×630 rather than the raw logo asset.
- Structured data.
- Sitemap reference in `robots.txt`.

Do not add address, telephone, price, availability, ratings, or social profiles to metadata/schema until verified.

## Content and headings

### Rendered DOM

- One H1 appears on each route.
- Home sections generally follow H1 → H2 → H3.
- Catalog uses H1 for page introduction, H2 for product collection/CTA/footer groups, and H3 for product names.
- Navigation and CTA links provide useful internal paths between home and catalog.

### Risks

- None of those headings or links exists in the raw built HTML.
- Footer column labels use H2, which may overstate their document-outline importance. This is minor compared with the rendering issue.
- Products have no detail URLs, so individual items are not independently indexable or shareable.
- Filter and search states do not create canonical landing pages; query parameters should not be indexed indiscriminately.
- Current business/about copy is still awaiting client alignment and must be approved before SEO expansion.

## Structured data plan

Implement only after facts are confirmed:

1. `Organization` for Marketlink using the approved legal name, canonical URL, logo, contact point, and verified sameAs profiles.
2. `WebSite` for the canonical site.
3. `BreadcrumbList` for the product catalog and any future category/product routes.
4. `ItemList` for the catalog if products remain a collection without detail pages.
5. `Product` only on stable product-detail URLs and only when names, images, brand, identifiers, sizes, availability, and commercial data are accurate.
6. `LocalBusiness` only if Marketlink's public customer-facing location, hours, service area, and contact details are verified and appropriate for display.

Do not add review, rating, offer, price, inventory, or exclusive-distributor markup without real source data.

## Performance baseline

### Build measurements

Clean build executed from the existing dependency tree with no new installation:

| Asset | Raw | Gzip |
|---|---:|---:|
| Shared JavaScript | 44.45 kB | 9.96 kB |
| Shared CSS | 25.18 kB | 6.24 kB |
| Home HTML | 1.20 kB | 0.56 kB |
| Products HTML | 1.19 kB | 0.54 kB |

The small HTML size partly reflects the architectural problem: nearly all content is in JavaScript.

### Browser measurements

Unthrottled headless Chrome results from production:

| Route / viewport | TTFB | DCL | Load | Synthetic observed LCP | CLS | Initial transfer |
|---|---:|---:|---:|---:|---:|---:|
| Home 1440×1000 | 218 ms | 444 ms | 940 ms | 1,984 ms | 0.00006 | 1.17 MB |
| Products 1440×1000 | 204 ms | 333 ms | 404 ms | 368 ms | 0 | 1.53 MB |
| Home 390×844 | 183 ms | 312 ms | 392 ms | 348 ms | 0 | 0.64 MB |
| Products 390×844 | 122 ms | 202 ms | 344 ms | 220 ms | 0 | 0.46 MB |

These are not Lighthouse results and do not represent Core Web Vitals field data. Cache state and the unthrottled environment can substantially improve the numbers. The desktop home LCP run is the most conservative observed value, but it is still not a field metric.

### Core Web Vitals status

| Metric | Status | Notes |
|---|---|---|
| LCP | Lab-only observation available | No representative throttled Lighthouse or CrUX field result |
| CLS | Near-zero in audited lab runs | Protect explicit dimensions and final-state layouts during motion work |
| INP | Not measured | Requires controlled interactions or real-user field data |

### Asset profile

- `public/assets/products` is approximately 32 MB across 114 products.
- Product files are local and mostly WebP; one product remains PNG.
- Rendered product images carry width/height attributes and most noncritical images are lazy-loaded.
- Some source dimension metadata is extremely large (over 30 megapixels), despite modest compressed file size.
- Home initially transfers roughly 0.6–1.2 MB depending on viewport/cache; initial catalog roughly 0.46–1.53 MB in audited sessions.

### Motion-related performance risks

- Adding GSAP and ScrollTrigger increases the script budget relative to the current ~10 kB gzip application bundle.
- Hiding the hero until a timeline starts can delay or change LCP.
- Per-card ScrollTriggers across 114 products can increase main-thread and memory cost.
- Large fixed/pinned scenes can cause mobile jank and scroll restoration issues.
- Parallax or clip-path animation over large painted areas may cause expensive repaints.
- Video or canvas would dominate the existing media budget.
- Font changes could alter wrapping and cause layout shift unless metrics/fallbacks are controlled.

## Proposed Phase 02 budgets

These are starting guardrails to approve, not measured guarantees:

- Additional motion JavaScript: target ≤ 35 kB gzip on the home route; catalog should avoid loading scroll-story code it does not use.
- No autoplay background video in the first implementation.
- One scroll-story timeline and one route SVG maximum per major section.
- No persistent ScrollTrigger per catalog card.
- Maintain zero horizontal overflow at 320, 390, 768, 1024, and 1440px.
- Maintain lab CLS ≤ 0.02 across tested routes.
- Do not delay hero text or CTA interactivity for animation.
- Establish a throttled Lighthouse baseline before implementation and reject material regression unless explicitly approved for a demonstrated business benefit.

## Accessibility baseline

### Present strengths

- Skip link and visible `:focus-visible` outline.
- Semantic header/nav/main/footer structure after JavaScript rendering.
- One H1 per route.
- Native form labels and required fields.
- Native dialog element.
- Mobile toggle exposes `aria-expanded` and `aria-controls`.
- Product images have descriptive alt text; decorative logo usage uses empty alt where appropriate.
- Reduced-motion CSS currently removes smooth scrolling and shortens transitions.

### Gaps and animation requirements

- The no-JS blank page is an accessibility failure mode as well as an SEO problem.
- Add an explicit mobile-menu Escape/focus-return flow.
- Test contrast using an automated engine and manual review; it was not formally scored in Phase 01.
- Provide a separate reduced-motion design for all future scrubbing, pinning, parallax, counting, and mask travel.
- Preserve accessible text when creating phrase masks or split text.
- Keep focus and live regions stable during catalog rerenders and form status changes.
- Ensure touch users receive equivalent feedback to hover interactions.
- Validate at 200% and 400% zoom and with keyboard-only navigation.

## Recommended technical sequence before motion

1. Decide the rendering strategy: build-time pre-render/static HTML is appropriate for the current two-route Vite site and avoids an unnecessary framework migration.
2. Add canonical URLs, sitemap, absolute social metadata, and approved structured data.
3. Confirm and connect the inquiry endpoint, error/success states, privacy language, and consent handling.
4. Resolve approved business content and real imagery.
5. Capture throttled Lighthouse runs and, if available, Search Console/CrUX field data.
6. Add motion incrementally behind the documented acceptance gates.

## Verification required before release

- View source contains H1, primary copy, navigation, and essential catalog content.
- JavaScript failure still leaves readable, navigable pages.
- Robots and sitemap resolve correctly on the canonical host.
- Canonicals and Open Graph URLs use the production `www` hostname.
- Structured data passes Google's rich-results/schema validation where applicable.
- Browser QA covers motion enabled, reduced motion, and animation failure.
- Lighthouse lab runs are captured for both routes on mobile and desktop under a recorded configuration.
- Any available CrUX/Search Console field data is reported separately, with its date window.
