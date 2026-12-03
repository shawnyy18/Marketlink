# Production Release Checklist

## Repository release candidate

- [x] Release branch created from `35d6904`.
- [x] All Phase 01–05A implementation commits included.
- [x] Node runtime pinned to `24.x`.
- [x] Package manifest and lockfile agree.
- [x] Clean `npm ci` passes under Node 24.22.3.
- [x] `npm audit --audit-level=low` reports zero vulnerabilities.
- [x] Production build succeeds.
- [x] No new visual feature or framework introduced.

## Local functional validation

- [x] 34/34 general browser checks.
- [x] 40/40 hero motion/marker checks.
- [x] 39/39 story and catalog checks.
- [x] 62/62 technical SEO checks.
- [x] All 114 product images decode.
- [x] No tested console errors.
- [x] No tested horizontal overflow.
- [x] Keyboard, touch, reduced-motion, and module-failure paths pass.
- [x] Lighthouse issues corrected and revalidated.

## Hosted preview — blocked

- [ ] Gain access to the existing Marketlink Vercel project.
- [ ] Verify project owner/team and production domain.
- [ ] Verify Git repository and production branch.
- [ ] Verify Vite preset, `npm run build`, `dist`, root directory, and Node 24.x.
- [ ] Review environment-variable names and scopes without revealing values.
- [ ] Verify preview deployment protection.
- [ ] Verify preview no-index behavior.
- [ ] Create a preview-only deployment from the exact release commit.
- [ ] Record the deployment ID, URL, commit, build status, and duration.
- [ ] Inspect build logs for warnings/errors.
- [ ] Do not assign or promote a production domain.

## Hosted route and SEO validation

- [ ] Home returns `200` with meaningful raw HTML.
- [ ] `/products/` returns `200` with meaningful raw HTML.
- [ ] `/products` makes one permanent redirect to `/products/`.
- [ ] Random invalid route returns genuine `404`.
- [ ] Direct route refresh works.
- [ ] JavaScript-disabled content is present.
- [ ] Titles, descriptions, canonicals, Open Graph, and Twitter tags match the route.
- [ ] `/sitemap.xml` returns valid canonical-only XML.
- [ ] `/robots.txt` allows production crawling and declares the sitemap.
- [ ] JSON-LD parses and matches visible verified content.
- [ ] Preview remains protected and non-indexable.

## Hosted visual and performance validation

- [ ] Inspect desktop hero entrance, markers, seal, disclaimer, and SVG route.
- [ ] Inspect desktop sticky story at first, middle, and final products.
- [ ] Inspect mobile normal-flow story and navigation.
- [ ] Test catalog search/filter/dialog with keyboard and touch.
- [ ] Verify reduced-motion and intentionally blocked-motion fallbacks.
- [ ] Check console and network failures.
- [ ] Run up to three desktop and mobile Lighthouse passes on the protected preview.
- [ ] Compare hosted medians with local Phase 06 results.

## Inquiry decision

- [x] Current local-draft behavior documented accurately.
- [x] Current status avoids claiming delivery.
- [ ] Business decides whether inquiry delivery is required for launch.
- [ ] If required, approve provider, recipient, sender, privacy terms, and test contacts.
- [ ] Implement server validation, spam controls, delivery, and error handling in a separately approved phase.
- [ ] Perform authorized end-to-end delivery tests.

## Business approval

- [ ] Approve public company story and factual claims.
- [ ] Approve catalog names/categories that still need editorial confirmation.
- [ ] Confirm legal/privacy requirements.
- [ ] Approve final desktop/mobile preview.
- [ ] Record release owner and rollback decision maker.

## Production deployment — do not proceed before approval

- [ ] Freeze the exact tested commit.
- [ ] Confirm all blockers above are closed or explicitly accepted.
- [ ] Stage a production build without domain assignment where the team's process supports it.
- [ ] Test that exact staged build.
- [ ] Promote the tested build; do not rebuild an untested preview as production.
- [ ] Verify production status, redirects, sitemap, robots, canonicals, and inquiry behavior immediately after release.
- [ ] Retain the prior deployment as a documented rollback target.
