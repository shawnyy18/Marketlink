# Security Advisory Review

**Review date:** 2026-12-03
**Evidence:** `npm audit --json`, installed dependency tree, package lock, and npm registry metadata. No package was upgraded in this phase.

## Summary

`npm audit` reports three high-severity package findings. They are development/build-tool dependencies and are not shipped as executable browser dependencies in the production bundle. They still matter on developer and CI systems, particularly when processing untrusted files or exposing a development server. None originates from GSAP or ScrollTrigger.

No finding is an immediate blocker for this local motion implementation. Remediation should be isolated in a dependency-maintenance branch and followed by the full build and browser suites.

## Findings

### Sharp 0.35.3 — direct development dependency

Dependency path: `marketlink-distribution → sharp@0.35.3`.

| Advisory | Affected range | Issue | Compatible fixed version |
|---|---|---|---|
| [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c) | `<0.35.4` | Vulnerabilities inherited from `libheif` | `>=0.35.4` |
| [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w) / CVE-2026-96889 | `<0.35.5` | Use-after-free in `librsvg` dependency | `>=0.35.5` |

Exposure: Sharp is used by local image optimization/import tooling. It is not imported by the website runtime. Risk is concentrated in developer/CI processing of malicious or untrusted image input.

Fix path: update Sharp to at least 0.35.5; the registry currently reports 0.35.6. This remains within the declared `^0.35.3` range, but image output and optimization scripts should be regression-tested.

### source-map-js 1.2.1 — transitive development dependency

Dependency path: `marketlink-distribution → vite@8.2.1 → postcss@8.5.26 → source-map-js@1.2.1`.

| Advisory | Affected range | Issue | Compatible fixed version |
|---|---|---|---|
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) | `>=1.0.0 <1.2.2` | Event-loop denial of service through indexed source-map section offsets | `>=1.2.2` |

Exposure: source-map parsing occurs in the development/build toolchain. The risk requires malicious source-map input and does not execute in the production website runtime.

Fix path: update the lockfile to a fixed `source-map-js`. The installed PostCSS range accepts newer 1.x releases; the registry currently reports source-map-js 1.3.0 and PostCSS 8.5.34 depends on `^1.2.4`. Validate CSS output and source-map generation after the isolated update.

### Vite 8.2.1 — direct development dependency

Dependency path: `marketlink-distribution → vite@8.2.1`.

`npm audit` groups six advisories under the Vite package:

| Advisory | Severity | Scope |
|---|---|---|
| [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv) | Moderate | Windows editor command argument escaping |
| [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw) | Moderate | Editor CLI flag interpretation |
| [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm) | High | Windows editor command execution path |
| [GHSA-9jrq-w75r-8gcw](https://github.com/advisories/GHSA-9jrq-w75r-8gcw) | Low | Cross-origin script execution through custom middleware |
| [GHSA-rq7h-c2jc-7f22](https://github.com/advisories/GHSA-rq7h-c2jc-7f22) | Moderate | Files outside `server.fs.allow` under matching paths |
| [GHSA-vfpm-58rq-9qcg](https://github.com/advisories/GHSA-vfpm-58rq-9qcg) | Moderate | Partial file exposure through `?vite-wasm-instance` |

Affected audit range: Vite 8.2.0–8.2.2, with individual advisories extending through 8.2.3. Exposure is limited to development server/editor-launch behavior and build tooling, not the static production website bundle. Risk increases when the dev server is exposed beyond a trusted local network or when editor launch endpoints can receive untrusted requests.

Fix path: npm reports Vite 8.4.1 as the non-major compatible fix. It satisfies the current Node engine used by Vite 8. Upgrading from the project's exact `8.2.1` pin may include normal minor-version behavior changes, so run build, all 88 browser checks, and deployment preview validation in the remediation branch.

## Recommended isolated remediation

1. Create a dedicated dependency-security branch after Phase 03.
2. Update Sharp, Vite, and the source-map-js lock resolution without `--force`.
3. Re-run image optimization against a small controlled sample and compare outputs.
4. Run production build, existing smoke suite, hero suite, story suite, and local preview metrics.
5. Review the resulting lockfile and Vite release notes before merging.
