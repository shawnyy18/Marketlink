# Vercel Preview Validation

## Access result

The available authorized Vercel connector returned one Hobby team:

- Team: `Shawn Ashlee Guarin's projects`
- Slug: `shawn-ashlee-guarins-projects`
- Visible projects: `personal-portfolio`, `main-company`

The Git deployment context shows those projects linked to their corresponding GitHub repositories. It does not expose a Marketlink project or a link to `shawnyy18/Marketlink`.

The local repository has no `.vercel/project.json` or `.vercel/repo.json`. Vercel CLI 44.2.8 is installed, but it cannot safely resolve an existing Marketlink target from this checkout.

## Action taken

No Vercel project was created, linked, mutated, or deployed. This follows the requirement not to create a duplicate project when the existing production project may belong to another Vercel account or team.

No production domain was assigned, no preview was promoted, and no production setting was changed.

## Project configuration findings

| Required finding | Result |
| --- | --- |
| Existing Marketlink project | Not visible in authorized account |
| Production domain | Publicly observed: `www.marketlinkdistributioninc.com` |
| Hosting platform | Public response headers identify Vercel |
| Connected Git repository | Unknown for the production project |
| Production branch | Unknown |
| Build command | Repository recommendation: `npm run build`; hosted setting unknown |
| Output directory | Repository recommendation: `dist`; hosted setting unknown |
| Framework preset | Repository is Vite; hosted setting unknown |
| Node.js setting | Repository pinned to `24.x`; hosted setting unknown |
| Environment variable names | No application environment references in source; project metadata unavailable |
| Deployment protection | Unknown |
| Preview indexing protection | Unknown |
| Hosted redirect configuration | Current production does not normalize `/products`; release repository requests trailing slashes |

Environment values were not requested, retrieved, or exposed. Unrelated projects were not inspected for environment variables.

## Protected preview result

**Not created — access blocker.**

There is no preview URL to report. Hosted release-candidate SEO, motion, Lighthouse, refresh, redirect, and protection checks could not be executed and are not claimed as passed.

## Current production HTTP evidence

Checked on 2026-12-03:

| Request | Current production result |
| --- | --- |
| `http://marketlinkdistributioninc.com/` | `308`, Vercel |
| `https://marketlinkdistributioninc.com/` | `308` to `https://www.marketlinkdistributioninc.com/` |
| `https://www.marketlinkdistributioninc.com/` | `200` |
| `/products` | `200` |
| `/products/` | `200` |
| `/robots.txt` | `200`; current minimal allow rule |
| `/sitemap.xml` | `404` |
| Random invalid route | `404` |

Raw current-production home and products responses are approximately 1.2 kB and contain `<div id="app"></div>`. They do not contain the release candidate's static-render marker, canonical implementation, or JSON-LD. This is current-production evidence only.

## Exact steps to unblock preview validation

1. Sign into the Vercel account/team that owns the existing Marketlink project, or invite the currently connected account to that project with deployment access.
2. Confirm the project is the one serving `marketlinkdistributioninc.com`; do not create a new project merely because it is absent from the current team.
3. Confirm its Git connection points to `shawnyy18/Marketlink` and record the production branch.
4. Confirm build settings: Vite preset, `npm run build`, output `dist`, root directory at the repository root, and Node `24.x`.
5. List only environment-variable names and scopes. Do not reveal values. The current application source requires no runtime secrets.
6. Confirm preview deployment protection is enabled. Prefer Vercel Authentication or an existing approved protection policy; do not disable it for testing.
7. Confirm preview responses carry effective no-index protection, such as an appropriate `X-Robots-Tag`, and that production remains indexable.
8. From this exact release commit, either create a Git preview from `release/marketlink-motion-v1` or link this directory to the verified existing project and run a preview-only deployment. Do not use `--prod`.
9. Access a protected deployment with `vercel curl` or an expiring authenticated share URL rather than disabling protection.
10. Re-run route, SEO, browser, reduced-motion, and Lighthouse validation against that URL.
11. Check actual redirects: `/products` should make one permanent redirect to `/products/`; invalid paths should return genuine `404` responses.
12. Do not promote until the protected preview passes and business approval is recorded.

## Hosted validation matrix pending

- Meaningful raw home and products HTML.
- JavaScript-disabled content.
- Canonicals and social metadata.
- Sitemap and robots responses.
- JSON-LD parsing.
- Trailing-slash redirect and redirect-chain length.
- Genuine 404.
- Direct route refresh.
- Preview no-index and authentication protection.
- Hero, marker, story, catalog, keyboard, touch, reduced-motion, and failure states.
- Hosted desktop/mobile Lighthouse medians.
