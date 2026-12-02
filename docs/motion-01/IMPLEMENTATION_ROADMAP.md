# Motion Website Implementation Roadmap

This roadmap begins **after Phase 01 review and approval**. No motion implementation, dependency installation, source-code change, deployment, or push is authorized by this document.

## Guiding order

Fix truth, delivery, and indexability before adding spectacle:

`Content approval → rendering/SEO foundation → motion prototype → section rollout → QA → release`

## Phase 01 — Audit and creative direction

**Status:** Complete for review.

Deliverables:

- Repository and production baseline.
- Desktop/mobile production screenshots.
- Creative direction.
- Section-by-section motion specification.
- Technical SEO/performance baseline.
- Repository skill for future motion work.
- Implementation roadmap.

Exit gate:

- Stakeholders review the findings and approve, revise, or reject the creative direction.
- No motion implementation begins before that decision.

## Phase 02 — Content, architecture, and measurement foundation

### 2.1 Content approval

- Complete the existing client content-alignment questionnaire.
- Approve hero, About, wholesale, credibility, supplier, geographic, and exclusivity wording.
- Confirm which distribution process stages may be shown.
- Confirm public contact details, inquiry destination, service area, and legal/privacy requirements.
- Inventory approved real photos and usage rights.

### 2.2 Rendering and SEO foundation

- Add build-time prerendering/static HTML for home and catalog without an unnecessary framework migration.
- Add absolute canonical URLs and social metadata.
- Generate `sitemap.xml` and reference it in `robots.txt`.
- Add only verified Organization/WebSite/catalog structured data.
- Decide whether products require stable detail URLs before adding Product schema.

### 2.3 Measurement baseline

- Record Lighthouse mobile/desktop runs for home and catalog under a documented configuration.
- Check available Search Console/CrUX data separately from lab results.
- Add accessibility automation where practical and complete a manual keyboard/reduced-motion pass.
- Agree on bundle, image, CLS, and motion budgets.

Exit gate:

- Critical business copy is approved.
- The inquiry path has an approved implementation plan.
- Primary content is available in initial HTML.
- Baseline metrics and budgets are recorded.

## Phase 03 — Motion foundation and hero prototype

### Architecture decisions

- Prototype the hero with CSS/Web Animations first where feasible.
- Add GSAP core only if coordinated timelines materially simplify the implementation.
- Add ScrollTrigger only when the approved process story requires scroll-linked behavior.
- Create a route/page motion initializer that returns cleanup functions.
- Create shared motion tokens and a reduced-motion mode.
- Keep final-state styles in CSS; JavaScript applies enhancement states only after setup succeeds.

### Prototype scope

- M01 header settle.
- M02 hero typography.
- M03 hero product staging.
- M04 fact-strip reveal.

### Prototype tests

- Desktop, tablet, 390px, and 320px layouts.
- Reduced motion.
- Keyboard navigation and early CTA interaction.
- Reload at nonzero scroll positions.
- Slow CPU/network and animation-library failure.
- LCP/CLS comparison against Phase 02 baseline.

Exit gate:

- Stakeholders approve the motion tone and intensity.
- Hero performance stays within the approved budget.
- Final content remains readable and actionable when motion is disabled.

## Phase 04 — Home-page storytelling rollout

Implement in small, reviewable groups:

1. M05 featured product shelf reveal.
2. M06 category route.
3. M07 distribution process story.
4. M08 About image mask after real imagery is approved.
5. M09 credibility sequence.
6. M10 inquiry route and functional feedback.

For each group:

- Implement desktop, mobile, and reduced-motion behavior together.
- Run build, browser QA, keyboard checks, and performance comparison.
- Remove effects that do not improve comprehension.
- Capture review screenshots/video only after functional checks pass.

Exit gate:

- Home-page motion feels coherent rather than cumulative.
- No unsupported business claim was introduced.
- The inquiry form is operational or clearly labeled as non-operational.

## Phase 05 — Catalog motion and interaction refinement

- Add M11 batch entrance only to newly rendered visible products.
- Add M12 native dialog transition.
- Preserve immediate search and filter response.
- Avoid per-card ScrollTriggers and reanimation on every keystroke.
- Verify product selection still flows into the inquiry form.
- Consider stable filter/category URLs only as a separate SEO/product decision.

Exit gate:

- Catalog remains fast with 114 items.
- Search, filters, load-more, dialog, and deep inquiry selection pass automated and manual tests.
- Long mobile browsing does not become animation-heavy.

## Phase 06 — Full QA and release readiness

### Functional regression

- Navigation and anchor links.
- Mobile menu, Escape, focus return, and scroll lock.
- Product filters, search, load-more, query initialization, and no-result state.
- Dialog open/close/focus/inquiry handoff.
- Form validation, submission, error, retry, and success flows.

### Motion QA

- Setup/cleanup is idempotent.
- No orphaned ScrollTriggers/listeners after rerender or navigation.
- Refreshing mid-page produces the correct state.
- Resizing across breakpoints does not duplicate timelines.
- Reduced-motion mode contains no scrubbing, pinning, parallax, or count-up effects.
- Touch behavior does not depend on hover.

### Visual QA

- 320, 390, 768, 1024, and 1440px widths.
- Portrait and landscape mobile/tablet.
- 200% and 400% zoom.
- Long product names and missing/slow images.
- No horizontal overflow, clipping, or sticky/pin overlap.

### SEO/performance/accessibility QA

- Source HTML, canonicals, sitemap, robots, and structured data.
- Lighthouse lab comparison with Phase 02 under the same configuration.
- Available field data reported separately.
- Keyboard, screen-reader spot check, contrast, focus order, and live regions.
- Animation disabled/library blocked fallback.

### Release controls

- Produce a preview deployment only when authorized.
- Obtain stakeholder content and visual sign-off.
- Document rollback and deployment ownership.
- Do not promote to production until acceptance criteria pass.

## Recommended animation stack

### Base layer

- CSS transitions and keyframes for navigation, buttons, card hover, filters, and dialog states.
- IntersectionObserver for simple once-only group reveals if GSAP is not needed on that route.

### Coordinated layer

- GSAP core for hero and multi-element section timelines, if approved after prototype.
- ScrollTrigger only for the category route/process story where scroll linkage is intentional.
- Inline SVG for route paths and nodes.

### Explicitly not recommended initially

- Smooth-scroll replacement libraries.
- WebGL/Three.js.
- Lottie for core storytelling.
- Autoplay background video.
- A framework migration solely for animation.

The current framework-free Vite architecture can support the proposed motion. The larger architectural priority is build-time HTML, not React/Vue migration.

## Work-package boundaries

Suggested implementation pull requests or review units:

1. `seo/prerender-foundation`
2. `motion/foundation-hero`
3. `motion/home-storytelling`
4. `motion/catalog-interactions`
5. `qa/motion-release-readiness`

Keep content updates separate when possible so business approvals are reviewable without animation noise.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Unapproved business story | Legal/brand credibility | Require named content approver before implementation |
| Client-only rendering | SEO and failure-mode weakness | Pre-render essential HTML before motion |
| GSAP overhead relative to current bundle | Performance regression | Prototype, route-split, budget, and use CSS for micro-motion |
| Per-element scroll triggers | Jank and memory cost | Group triggers; one timeline per narrative section |
| Mobile pinning/parallax | Scroll fatigue and bugs | Default to static vertical mobile narrative |
| Large/irregular product imagery | Paint cost and visual inconsistency | Responsive sizing, containment, image QA, no continuous transforms |
| Form remains local-only | Lost customer inquiries | Connect and test an approved backend before launch |
| Deployment configuration absent | Release/rollback uncertainty | Document Vercel project ownership and release procedure |
| No field performance data | Weak performance confidence | Connect Search Console/analytics or collect RUM after approval |

## Decisions required from the team

1. Approve or revise “The Distribution Line.”
2. Approve GSAP evaluation and dependency policy.
3. Approve the public distribution-process wording.
4. Provide approved real operational photography.
5. Confirm the inquiry backend and privacy requirements.
6. Confirm canonical `www` hostname and deployment owner.
7. Decide whether products need individual, indexable detail pages.
8. Agree on performance budgets and browser/device support.

## Phase 01 stop point

This roadmap is the final Phase 01 artifact. Application source files, package dependencies, environment variables, production, and remote branches remain unchanged. Continue only after review.
