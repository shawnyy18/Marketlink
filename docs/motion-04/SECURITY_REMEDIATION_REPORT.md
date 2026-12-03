# Phase 04 Security Remediation Report

**Validated:** 2026-12-03

## Result

The three package findings reported in Phase 03 were revalidated against current `npm audit` output, the installed dependency tree, npm registry metadata, and official GitHub Security Advisories. Minimal compatible updates resolve all currently reported findings without changing the website architecture or production dependencies.

`npm audit --audit-level=low` now reports **0 vulnerabilities**.

## Before and after

| Package | Dependency role | Before | After | Reason |
|---|---|---:|---:|---|
| `sharp` | Direct development dependency | 0.35.3 | 0.35.6 | Includes patched libheif and librsvg builds |
| `vite` | Direct development dependency | 8.2.1 | 8.4.1 | Compatible Vite 8 release outside audited vulnerable ranges |
| `postcss` | Vite transitive development dependency | 8.5.26 | 8.5.34 | Resolved by the compatible Vite dependency tree |
| `source-map-js` | PostCSS transitive development dependency | 1.2.1 | 1.3.0 | Includes offset validation fix introduced in 1.2.2 |

No production dependency or animation package changed. No override, suppression, `--force`, or audit exception was used.

## Revalidated advisories

### Sharp

Dependency path before remediation: `marketlink-distribution → sharp@0.35.3`.

| Advisory | Severity | Affected range | Exploit prerequisites | Patched |
|---|---|---|---|---|
| [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c) | High | `<0.35.4` | Processing attacker-controlled image input through affected libheif paths; Sharp itself has no network interface | 0.35.4 |
| [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) / CVE-2026-96889 | High | `<0.35.5` | Runtime-specific conditions while processing malicious SVG input through affected librsvg paths | 0.35.5 |

Exposure was limited to local/CI asset-processing scripts. Sharp is not included in the browser bundle. Version 0.35.6 is within the existing 0.35 release line and satisfies the current Node requirement.

### source-map-js

Dependency path before remediation: `marketlink-distribution → vite@8.2.1 → postcss@8.5.26 → source-map-js@1.2.1`.

| Advisory | Severity | Affected range | Exploit prerequisites | Patched |
|---|---|---|---|---|
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) / CVE-2026-93749 | High | `>=1.0.0 <1.2.2` | A malicious indexed source map with an extremely large section offset must be parsed, causing synchronous event-loop blocking | 1.2.2 |

Exposure was limited to build/development source-map processing. The resolved 1.3.0 version is accepted by the PostCSS dependency range and is not shipped as a website runtime module.

### Vite and launch-editor

Dependency path before remediation: `marketlink-distribution → vite@8.2.1`.

The audit grouped the following records under Vite:

- [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv): Windows editor command argument escaping.
- [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw): editor CLI flag interpretation.
- [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm): Windows `fs.existsSync()` bypass enabling a command-execution path.
- [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw): cross-origin script execution through custom middleware.
- [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22): development-server file access outside `server.fs.allow` in matching-path cases.
- [GHSA-vfpm-58rq-9qcg](https://github.com/advisories/GHSA-vfpm-58rq-9qcg): partial file exposure through `?vite-wasm-instance`.

These findings require development-server/editor-launch exposure; they do not execute in the generated static website. Updating to Vite 8.4.1 preserves the current major version and removes the installed version from the current audit ranges. As with any minor build-tool update, output and browser behavior were regression-tested.

## Validation evidence

| Check | Result |
|---|---|
| Clean `npm ci` from updated lockfile | Pass |
| `npm ls sharp vite source-map-js --all` | Correct patched tree |
| `npm audit --audit-level=low` | 0 vulnerabilities |
| Controlled Sharp WebP resize/encode | Pass, 320×531 WebP |
| Vite 8.4.1 production build | Pass |
| Existing browser regression checks | 34/34 pass |
| Hero motion checks | 15/15 pass |
| Scroll story and catalog checks | 39/39 pass |
| Total browser checks | 88/88 pass |

The production bundle remains functionally equivalent. Main CSS stayed at 7.99 kB gzip; shared GSAP stayed at 27.55 kB gzip; ScrollTrigger story changed from 18.55 to 18.54 kB gzip. The small main-JavaScript hash/size change is attributable to the updated build tool output.

## Remaining findings

None reported by the package manager as of this validation. This is a time-specific dependency audit result, not a permanent guarantee. Continue routine audits and avoid exposing the Vite development server to untrusted networks.
