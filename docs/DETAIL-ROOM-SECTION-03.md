# The Detail Room - Section 3: interactive public specification book

**Status: implemented; acceptance requested (17 December 2026).** Chris directed continuation after Section 2B, authorizing this interactive integration; no physical-device, Vercel or other external acceptance is inferred. Section 4 release review awaits a separate go-ahead.

## Scope delivered and preserved

The existing public /services route retains the opening, five division plates, all 17 verified service names, summaries and anchors, and genuine contact closing. The active service comes from its existing URL fragment; a division fragment opens its first verified service, and a missing/unrelated fragment defaults to the lead bathroom. Native links, browser Back/Forward, direct loading and React Router navigation use the same selection. A selected row has a distinct material border, visible square selection marker and current/expanded state; links remain at least 44 pixels high. On desktop the selected board starts beside its own row in the division schedule, so a direct link to even the last row can show the drawing. The same panel follows its article inline on phones; nothing overlays or traps the visitor.

The single selected board is projected from the original approved assembly. The lead bathroom board is in the prerendered HTML, along with all seventeen summaries and 68 explanations; the Services-only route code contains the compact typed specimen data, not seventeen rendered face trees. Other boards are generated on selection from that data without fetching another image or starting a renderer. No autoplay, animation queue, artificial waits, external assets or additional packages. With scripts unavailable, native fragments reveal the complete matching textual alternative, and the bathroom drawing itself remains available at its default/selected destination. The other 16 graphics require JS; if CSS :has is unavailable and scripts are off, all static explanations remain visible in document order. The diagrams always identify themselves as illustrative, not work performed at an actual Osborn project.

The local-only /review/detail-room page still renders all 17 original boards for comparison. It returns a real 404 in production. No other public route, model geometry, callout wording, service fact, homepage/gallery design, portfolio authorization, intake contract, metadata or deployment changes.

## Exact files

| Path | Change |
| --- | --- |
| app/detail-room/selection.ts | New pure resolver for safe canonical service and division fragments. |
| app/components/services/DetailRoom.tsx | New native specification schedule, hash/Router subscriptions, one selected board, static text panels, semantic current/expanded/region relationships. |
| app/components/services/DetailRoom.module.css | New responsive selected-row layout, target-before-scroll CSS and stale target fallback. |
| app/components/services/DetailRoom.module.d.css.ts | New generated CSS declaration. |
| app/components/services/ServiceSpecimen.tsx | Reuse identical review board and callouts; split board projection behind selected state so no hidden service generates geometry. |
| app/components/services/ServiceSpecimen.module.css | Shared compact/text-only layout for public panels, full-width review styles preserved. |
| app/components/services/ServiceSpecimen.module.d.css.ts | Regenerated CSS declaration. |
| app/routes/services.tsx | Replace flat schedule with DetailRoom; unaltered opening/contact. |
| app/routes/services.module.css | Remove obsolete schedule styling now owned by DetailRoom. |
| app/routes/services.module.d.css.ts | Regenerated CSS declaration. |
| tests/unit/detail-room-selection.test.ts | New all-service, all-division and fallback hash tests. |
| tests/unit/services-page.test.tsx | Pin real native heading links, single prerendered board and all static reading panels. |
| tests/build-output/static-output.test.ts | Require one public lead face tree and all 17 alternatives; maintain review-route absence, no public specimen in other HTML and unchanged initial limits. |
| tests/e2e/detail-room.spec.ts | All former native navigation tests, every service drawing/callout, viewport and four widths, desktop versus inline mobile panel, history, keyboard/larger text/reduced motion, Router entry and reset; no-JS selection. |
| docs/DETAIL-ROOM-SECTION-02B.md | Record Chris's authority to continue without asserting external acceptance. |
| docs/DETAIL-ROOM-SECTION-03.md | This implementation and validation record. |
| docs/superpowers/plans/2026-12-17-detail-room.md | Section 3 authority and execution/verification sequence. |
| docs/superpowers/specs/2026-12-17-detail-room-design.md | Public interaction, native target and no-script/performance contract. |
| AGENTS.md, CLAUDE.md, README.md, OSBORN-WEBSITE-BLUEPRINT.md | Update current build and measured limits, review scope and amendment v1.0.33. |

No source file deleted, no new dependency/lockfile, model geometry or photo, no Git mutations or deployments. Ignored .superpowers/detail-room-3-* QA scripts/configs/output/screenshot/diagnostic files are local-only. They serve already-built static folders with the repository's static server to avoid the known Windows Playwright child-server teardown hang. Process-local PLAYWRIGHT_BROWSERS_PATH selects the existing installed browsers; no system or browser installation changes.

## Gate measurements (Windows Node 24.24.0 / npm 11.21.3)

| Measure | Result | Existing cap |
| --- | --- | --- |
| Services initial JS (transitive initial assets gzip, same build-output calculation) | 136,205 bytes / 133.01 KiB gzip | 200 KiB |
| Initial media (largest textures, fonts, wordmark, favicon) | 503,565 bytes / 491.76 KiB | 500 KiB |
| Services initial document | 151,983 bytes raw / 22,967 bytes gzip | Exactly one rendered lead board; all reading alternatives present |
| New photo/font/renderer transfers | None | Existing budgets unchanged |
| Production /review/detail-room | HTTP 404 | Review-only |

The previous shared lazy three.js chunk minification warning (>500 kB) is unchanged; the existing gzipped lazy renderer threshold and exclusion from first downloads pass. These are measured build sizes, not a physical device performance or real-user Core Web Vitals claim.

## Verification and corrections

- Red test first: `npx vitest run --project unit tests/unit/detail-room-selection.test.ts tests/unit/services-page.test.tsx` exited 1 on the two expected missing integration assertions. After implementation unit checks passed.
- `npm run css-types` generated all three CSS declarations; strict lint/typecheck passed. `npm run verify` initially passed all 366 unit and 26 build-output tests (one existing conditional skip).
- The first production browser run exposed an actual WebKit timing problem: 14 passed, 4 failed at the division anchor on all four viewport widths. A single post-commit anchor correction failed (13 passed, 5 failed); instrumented trace showed React Router scroll restoration overwrote it. Removed that approach. CSS now prefers native :target before the anchor scroll while React updates the selected board and handles stale targets from Router pushState. The exact original 18 browser tests then passed across desktop Chromium and emulated iPhone 15 WebKit; no weakened checks or retry. Added explicit plain-Services reset and large-text keyboard tests.
- The broader production regression passed 185/186, one existing desktop-only keyboard skip in mobile. Review build and the unchanged review-board tests passed all 10 on both profiles. Visual inspection found a lower desktop direct link could show the correct heading with mostly offscreen board. Changed the desktop panel to start beside the selected service row and added an assertion requiring the board itself to be in view for every desktop deep link. This is a grid layout change, not custom scrolling.
- A subsequent `npm run verify` hit a five-second timeout in the unchanged gallery release suite (365 passed, 1 timed out). Isolated `npx vitest run --project unit tests/unit/check-exhibition-photos.test.ts` exited 0, all 10 passed at the unchanged timeout. Re-ran sequentially; final `npm run verify` exit 0, ESLint, strict TypeScript, all 366 unit tests, optimized production build and 26 build-output tests passed, one existing conditional portfolio skip. No gallery code or test changes.
- A local diagnostic browser call initially lacked the process-local installed-browser path; set the same existing PLAYWRIGHT_BROWSERS_PATH used by the successful suites. No package or browser downloaded.
- `npm run build:review` exit 0, unchanged original review board test suite exit 0: 10 passed, 0 failed. Review route with all boards remains local-only. These tests ran before the final desktop row alignment change, which does not touch the review route or specimen board.
- `node .superpowers/detail-room-3-measure.mjs` exit 0; exact production measures above. `git diff --check` passed during implementation.

Final production browser regression: `node .superpowers/detail-room-3-production.mjs` exit 0, 185 passed, one existing mobile skip for a desktop keyboard test, zero failed (2.8 minutes). Two workers, no retries, desktop Chromium and emulated iPhone 15 WebKit, six affected unchanged/extended specs: detail-room, routing, opening-composition, service-explorer, service-exhibits, exhibition. The final storm-damage deep-link screenshot diagnostic exited 0; the entire board was within the measured viewport on desktop (33–626 px of 800) and mobile (191–458 px of 659). The browser test run appended 45 diagnostic lines to debug.log; restored only those appended lines after confirming the exact original 52-line prefix. `git diff --exit-code -- debug.log` exit 0. Formal full Playwright suite, physical iPhone Safari, independent code review/formal accessibility assessment and Vercel remain separate acceptance gates; do not infer them from emulation. No deployment authorized.

## Local preview and next approval

Run `npm run build`, then `node tests/e2e/serve.ts` and open http://127.0.0.1:4173/services (for example http://127.0.0.1:4173/services#storm-damage-repairs). For the review-only complete comparison, run `npm run build:review`, then `node tests/e2e/serve.ts build-review/client 4174` and open http://127.0.0.1:4174/review/detail-room. A physical phone on the same Wi-Fi can use the serving computer's LAN IP after passing 0.0.0.0 as the fourth server argument.

Section 4 release review waits for Chris's go-ahead. Section 3 has not accepted the exhibition wall or Phase 6.
