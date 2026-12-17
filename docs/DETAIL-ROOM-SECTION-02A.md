# The Detail Room - Section 2A handoff

**Status: implemented; visual direction acceptance requested (17 December 2026).** Chris said "go" following Section 1, which authorizes beginning Section 2, not confirmation of outstanding physical iPhone, Vercel or formal review gates. The [design](superpowers/specs/2026-12-17-detail-room-design.md) and [plan](superpowers/plans/2026-12-17-detail-room.md) require review of the visual language before expanding to all 17. Three completed lead-service specimens are available only in the local review build. Production /services remains Section 1.

## Changes (relative to the repo root)

| Path | Change |
| --- | --- |
| `app/detail-room/geometry.ts` | New typed dimensionless box geometry and deterministic isometric projection. Bounds and leader endpoints fit the board; rejects invalid/duplicate parts, empty and duplicate/unknown callouts, and projected anchors concealed by later opaque faces. |
| `app/detail-room/transform-specimens.ts` | Three individually authored models; 124 bathroom, 131 kitchen, 33 basement parts and four anchored callouts each. No pretend job or engineering dimensions. |
| `app/components/services/ServiceSpecimen.tsx`, `app/components/services/ServiceSpecimen.module.css`, `app/components/services/ServiceSpecimen.module.d.css.ts` | Reusable static clipped-face schematic with numbered leader/dot markers and readable ordered explanations; graphite mounting, inherited colours and explicit illustration caption; desktop board beside list, narrow widths stacked. |
| `app/styles/materials.css` | Graphite specimen-only shading roles from existing palette; no new raw colours or text/surface pairing. |
| `app/routes/review-detail-room.tsx`, `app/routes/review-detail-room.module.css`, `app/routes/review-detail-room.module.d.css.ts` | Local Transform review page with actual lead-service names, summaries, native direct links and three complete specimens. |
| `app/routes.ts`, `react-router.config.ts`, `playwright.config.ts` | Register and prerender review route only in review mode; run specimen browser spec on the existing two review projects. |
| `tests/unit/detail-room-geometry.test.ts`, `tests/unit/build-mode.test.ts`, `tests/build-output/static-output.test.ts`, `tests/e2e/detail-room-specimens.spec.ts` | Geometry validity/visibility, exact lead-service coverage, route isolation including no specimen geometry in production, actual browser marker containment and nonoverlap, no-script reading/history and reflow. |
| `docs/superpowers/specs/2026-12-17-detail-room-design.md`, `docs/superpowers/plans/2026-12-17-detail-room.md`, `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/DETAIL-ROOM-SECTION-01.md`, this record | Scoped approval, design contract, execution and review instructions. |

No files deleted; earlier Section 1 working changes remain intact. Browser diagnostics appended to tracked debug.log were removed only after matching every original committed line and verifying the appended timestamps; the file now has no Git diff. No new package, image/font/model asset, photo release, WebGL, public route, service claim, homepage, gallery, intake, global tool, Git or deployment change.

## Verification (Windows, Node 24.24.0 / npm 11.21.3)

| Command or gate | Actual result |
| --- | --- |
| `npx vitest run tests/unit/detail-room-geometry.test.ts tests/unit/build-mode.test.ts` | Red before implementation: exit 1, missing geometry module and missing review route. Both then passed; final geometry tests additionally cover concealed anchors. |
| `npm run css-types` | Exit 0, generated the two new CSS Module declarations. |
| Initial `npm run verify` | Exit 1: 25 strict lint errors from implicit mixed string/number concatenation. Fixed explicit conversions. Next run reached unit tests; 358 passed, one design-token test failed because the component referenced palette tokens directly. Fixed by adding graphite-specific specimen face shading roles to materials.css, preserving the original token policy and tests. |
| Final `npm run verify` | Exit 0. ESLint, strict TypeScript, 360/360 unit tests, optimized production build, 26 build-output passed and 1 existing portfolio-free conditional skip. Production isolation asserts absence of review route, title and geometry. |
| Final `npm run build:review` | Exit 0. /review/detail-room prerendered in build-review/client only. 272,567 bytes uncompressed HTML for all three models together on this review page; not in production. |
| `node .superpowers/detail-room-specimens-browser.mjs` | Exit 0. Uses the existing static server and installed Playwright browsers (process-local PLAYWRIGHT_BROWSERS_PATH), desktop Chromium and iPhone 15 WebKit, 2 workers, no retries. Final spec: 10 passed, 0 failed. 320/390/768/1280 px, marker containment/nonoverlap, no horizontal overflow, no canvas, labels visible, no-script native links/history. |
| `node node_modules/@playwright/test/cli.js test --config=.superpowers/detail-room-final.config.ts detail-room.spec.ts routing.spec.ts` | Exit 0, using the existing static server serving final build/client at ephemeral localhost port; desktop Chromium and iPhone 15 WebKit, 2 workers, no retries. 101 passed, 1 pre-existing desktop-keyboard-only skip in mobile, 0 failed. Direct production /review/detail-room request returned HTTP 404. |
| Visual/reflow inspection | Screenshots of all three final specimens in Chromium desktop and iPhone 15 WebKit emulation. Reviewed leader endpoints and model layout, corrected foreground-occluded targets, enlarged the board and paired callouts beside it on desktop. 320px/20px root-size reflow inspected for both engines; no horizontal overflow or out-of-board markers. |

Use the repo's standard Playwright suite for the formal run. The local ignored browser wrapper separates serving already-built files from Playwright's known Windows child-webServer teardown issue; it keeps the same specs and device profiles. Build still emits the existing minified shared lazy three.js chunk warning (>500 kB), with compressed renderer gate passing. No checks or thresholds weakened.

## Approval and next work

Run `npm run build:review`, then `node tests/e2e/serve.ts build-review/client 4174` and open http://127.0.0.1:4174/review/detail-room. For a physical phone on the same Wi-Fi, append 0.0.0.0 to the server command and open the computer's LAN IP with port 4174 and the same route.

- **Passed:** local gates, geometry and anchor validity, faithful verified service scopes, original monochrome schematic review (not a photograph, technical specification or interactive 3D model), responsive native reading, production isolation. All existing production budget/release guards passed.
- **Outstanding:** Chris's visual approval; physical iPhone Safari and formal accessibility review, full Playwright suite and Vercel release check on the eventual public integration. No independent code reviewer or deployment was performed. The gallery wall and Phase 6 status are unchanged.
- **Intentionally not implemented:** the other fourteen specimens and shared interactive service selector. Section 2B may start only after Chris approves the visual direction. Section 3 needs separate integration authorization. The review page contains all three completed specimens for comparison; public integration must keep its measured initial JS/media limits and avoid sending all seventeen rendered face trees as a first download.

## Follow-up, 17 December 2026

Chris approved the visual direction and authorized Section 2B. This is not confirmation of the physical iPhone, Vercel or formal review gates. The complete catalog and the independently requested opening-copy refinement are recorded in docs/DETAIL-ROOM-SECTION-02B.md.
