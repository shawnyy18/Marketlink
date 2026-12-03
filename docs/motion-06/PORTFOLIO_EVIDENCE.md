# Phase 06 Portfolio Evidence

## Project summary

Marketlink Distribution Inc. began as a clean but conventional client-rendered Vite site. The completed release candidate is an asset-driven motion experience with build-generated semantic HTML, deliberate responsive behavior, verified accessibility fallbacks, and a maintainable catalog architecture.

## Original limitations

- Empty initial application mount in raw HTML.
- No canonicals, sitemap, or structured data.
- Static corporate hero without asset-specific choreography.
- No scroll-led product narrative.
- No dedicated motion lifecycle, failure, or reduced-motion validation.
- Development dependency advisories.
- Inquiry UI without delivery backend.

## Motion techniques implemented

- GSAP hero timeline with product-specific entrances, coordinated typography, seal, category markers, and SVG route drawing.
- Product-category marker timing aligned to the corresponding hero assets.
- Fine-pointer depth added only after the entrance completes.
- CSS-sticky desktop product stage observed by one bounded ScrollTrigger timeline.
- Transform/opacity product transitions and SVG route progress across five catalog selections.
- Web Animations API catalog transitions, capped to the visible batch.
- Normal-flow mobile story instead of scaled-down sticky behavior.

## Why GSAP and ScrollTrigger

GSAP coordinates a multi-layer commercial hero more clearly than independent CSS delays, while its match-media context provides explicit cleanup. ScrollTrigger is limited to the one section whose narrative genuinely depends on scroll progress. CSS sticky supplies the layout, so no JavaScript pin spacer or scroll hijacking is required.

## Mobile and accessibility strategy

- Mobile product travel is shorter and composition-specific.
- Desktop-only story JavaScript is not requested at 860px or below.
- Reduced-motion sessions skip all optional motion imports.
- Failed motion imports leave the final composition and semantic story visible.
- Keyboard focus, touch filters, dialogs, navigation Escape handling, and live result counts are tested.
- Phase 06 Lighthouse findings for contrast, label/name consistency, and image aspect ratio were corrected.

## Asset optimization

Five hero derivatives use actual product assets and total approximately 265 kB, about 39% below their selected source files. Product originals remain intact. Image dimensions reserve layout space and the animation architecture avoids video, canvas, and additional paid assets.

## Technical SEO remediation

The Vite build now calls the same route render functions used by the client and injects meaningful home/catalog HTML before JavaScript. The browser enhances those nodes in place. The implementation adds:

- Unique metadata and absolute canonicals.
- Open Graph and Twitter metadata.
- Canonical-only XML sitemap and robots declaration.
- Accurate Organization, WebSite, BreadcrumbList, and catalog ItemList JSON-LD.
- No-JavaScript and raw-HTML automated checks.
- Trailing-slash deployment policy without a catch-all soft 404.

## AI-assisted development and review workflow

AI assistance was used for repository/asset inventory, architecture comparison, implementation support, test generation, visual inspection, security/SEO review, and evidence synthesis. Decisions were constrained by existing assets, verified catalog data, client branding rules, automated browser evidence, and explicit human approval boundaries. Unverified business claims, provider choices, and production mutations were deliberately excluded.

## Measured release-candidate results

- Node 24 clean install and production build: pass.
- Package audit: zero vulnerabilities.
- Automated regression: 175/175 checks.
- Final local Lighthouse median, desktop: 100/100/100/100; LCP 486 ms; CLS 0; TBT 0 ms.
- Final local Lighthouse median, mobile: 100/100/100/100; LCP 821 ms; CLS 0; TBT 57.5 ms.
- All 114 product images decode in browser tests.
- No tested console errors or horizontal overflow.

These are local lab measurements, not hosted or field results.

## Visual evidence

- [Desktop hero final](screenshots/hero-desktop-final.png)
- [Mobile hero final](screenshots/hero-mobile-final.png)
- [Desktop story — Snapea](screenshots/story-desktop-01-snapea.png)
- [Desktop story — Goody Root Beer](screenshots/story-desktop-03-goody.png)
- [Desktop story — Harry Dark Chocolate](screenshots/story-desktop-05-harry.png)
- [Mobile story — Snapea](screenshots/story-mobile-01-snapea.png)
- [Mobile story — Harry Dark Chocolate](screenshots/story-mobile-05-harry.png)
- [Reduced-motion story](screenshots/story-reduced-motion.png)
- [Filtered product catalog](screenshots/catalog-desktop-filtered.png)
- [Corrected About logo composition](screenshots/about-desktop.png)

A motion recording was not created because the installed Playwright environment does not provide its optional FFmpeg recording binary. Sequential hero/story/catalog screenshots provide equivalent review evidence without installing unrelated system dependencies.

## Remaining limitations

- The release candidate is not hosted because the existing Marketlink Vercel project is not accessible through the authorized account.
- Current production remains the old client-rendered build.
- Hosted Lighthouse, deployment-protection, redirect, and preview-indexing checks remain pending.
- The inquiry form does not deliver messages.
- No CrUX, Search Console, or field INP dataset is available.
