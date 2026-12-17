# The Detail Room - Section 2B: complete specimen catalog and opening copy

**Status: implemented, acceptance requested (17 December 2026).** Chris approved the Section 2A visual language and authorized continuing to the fourteen remaining assemblies. He separately asked for the two opening paragraphs to be rewritten with Carlisle, PA, and surrounding areas rather than the radius or staffing arrangements. Section 3 is not yet authorized.

## Scope delivered

All 17 verified services have original dimensionless isometric illustrations, four visible anchored callouts each (68 total), and matching accessible static explanations. The initial three Transform specimens are unchanged. The new drawings represent full homes, additions, roofing, siding, windows/doors, decks, plumbing, electrical, heating/air, flooring, drywall/painting, trim, smaller repairs and storm damage. These are illustrations, not evidence of individual projects or construction specifications. The exact canonical service-to-specimen mapping fails on missing, duplicate or unknown entries. No interactive selection or public specimen rendering is added yet. The review page is grouped into all five divisions with native division and service anchors matching the existing public fragment identifiers.

The public home introduction and Services introduction are rewritten from verified content. The Services meta description also uses the new locality phrasing for consistency. The exact service-area radius in company facts and intake is unchanged. No unrelated copy, layout, public routes, service summaries, release contracts, gallery, 3D or intake changes.

## Exact paths (this section)

| Path | Change |
| --- | --- |
| app/detail-room/build-specimens.ts | New two Build assemblies. |
| app/detail-room/protect-specimens.ts | New four Protect assemblies. |
| app/detail-room/systems-specimens.ts | New three Power & Connect assemblies. |
| app/detail-room/finish-specimens.ts | New five Finish & Restore assemblies. |
| app/detail-room/catalog.ts | New fail-closed one-to-one canonical catalog. |
| app/detail-room/geometry.ts | Extended pure projection with sloped solids and invalid-slope checks; existing boxes/visibility checks retained. |
| app/routes/review-detail-room.tsx | Present the complete catalog in the review route, with division and service headings and native index. |
| app/routes/review-detail-room.module.css | Responsive division/index arrangement. |
| app/routes/review-detail-room.module.d.css.ts | Regenerated CSS declaration. |
| app/content/company.ts | Shared public-facing locality phrase derived from confirmed company locality/region; exact radius untouched. |
| app/content/home.ts | Revised only opening introduction. |
| app/content/services.ts | Revised opening introduction and Services meta description. |
| tests/unit/detail-room-geometry.test.ts | Geometry, complete/unique specimen coverage, missing/duplicate/unknown entry rejection, sloped geometry and visible-anchor validation. |
| tests/unit/home-content.test.ts | Assert new public area wording and no staffing/radius language in opening while retaining underlying facts. |
| tests/unit/services-page.test.tsx | Assert the same wording and public-area metadata. |
| tests/e2e/detail-room-specimens.spec.ts | Validate every specimen at all tested widths plus complete no-script content and native links/history. |
| docs/DETAIL-ROOM-SECTION-02A.md | Record Chris's visual-direction approval, without asserting external gates. |
| docs/DETAIL-ROOM-SECTION-02B.md | This section record. |
| docs/CONTENT-SOURCES.md | Record the explicitly requested wording amendment. |
| docs/superpowers/plans/2026-12-17-detail-room.md | Update section authority and narrow copy amendment. |
| docs/superpowers/specs/2026-12-17-detail-room-design.md | Record complete catalog and wording boundaries. |
| AGENTS.md, CLAUDE.md, README.md, OSBORN-WEBSITE-BLUEPRINT.md | Update review contract, current build status and amendment history. |

No source files deleted; no package additions or lockfile changes, asset or release changes, Git mutations or deployments. Browser diagnostics appended to tracked debug.log were removed only after comparing the 52 original lines with HEAD and confirming the 17 appended lines are from the current test window. No diff remains for debug.log. Ignored local browser wrappers/config and screenshots under .superpowers/ are QA only, not shipped.

## Verification - Windows, Node 24.24.0 / npm 11.21.3

| Command or gate | Result |
| --- | --- |
| npx vitest run tests/unit/home-content.test.ts tests/unit/services-page.test.tsx | Red: exit 1, two expected old wording failures. After wording amendment: exit 0, 13 passed. |
| npx vitest run tests/unit/detail-room-geometry.test.ts tests/unit/home-content.test.ts tests/unit/services-page.test.tsx | Exit 0, 19 passed. Geometry validation caught concealed anchors during authoring; re-anchored to corresponding visible assembly parts. |
| npm run css-types | Exit 0, regenerated review route declaration. |
| npm run build:review | Exit 0; /review/detail-room prerendered; currently 841,057 bytes uncompressed HTML, local review only. |
| npm run verify | Exit 0: lint, strict typecheck, all 362 unit tests, optimized production build, 26 build-output tests passed, 1 existing conditional portfolio skip. All existing production budget/isolation/release checks passed. |
| node .superpowers/detail-room-2b-browser.mjs | Exit 0, 10 browser review tests on Chromium desktop and iPhone 15 WebKit device emulation; widths 320/390/768/1280, markers contained/nonoverlapping, no horizontal overflow, no canvas, no-script reading/history. Screenshots of all 17 boards plus both opening sections captured on both profiles; every board visually inspected. Both mobile openings checked. |
| node node_modules/@playwright/test/cli.js test --config=.superpowers/detail-room-2b-production.config.ts | Exit 0, 133 passed, 1 existing desktop-keyboard-only mobile skip, no failures, no retries; production opening-composition, detail-room, routing, service-explorer specs on Chromium and iPhone 15 WebKit emulation. Separate direct request to production /review/detail-room returned HTTP 404. |

The ignored wrappers serve the already-built folders with the repository's static server, using the installed Playwright browsers and unchanged test cases/device profiles; this avoids the known Windows Playwright child-webServer teardown hang. The existing lazy three.js chunk >500 kB warning remains; compressed renderer threshold and exclusion from the initial download still pass. No error suppression, skipped new checks or relaxed thresholds.

## Gate status and handoff

- **Pass:** original illustrations clearly labelled, 17 verified services, canonical native anchor coverage, geometry/callout validation, local rendering and contrast/token tests, responsive reading and no script, production route/geometry exclusion, lint/typecheck/unit/build-output, targeted browser regression and existing budgets. New wording is confined to the requested introductions and aligned Services metadata.
- **Not yet verified:** Chris's approval of all models and wording, physical iPhone Safari, full Playwright suite, independent code review/formal accessibility checks and Vercel. The separate gallery wall and Phase 6 acceptance remain unchanged. Review build includes every board together so Chris can compare them; the full 841 kB uncompressed review HTML must not become the initial public page payload.
- **Next:** only after Chris approves, Section 3 can connect the existing service schedule and selected specimen with native fallback, history, mobile inline reading and measured production performance. Nothing in this section authorizes deployment.

Open http://127.0.0.1:4174/review/detail-room after running npm run build:review and node tests/e2e/serve.ts build-review/client 4174. Use a fourth argument of 0.0.0.0 and the computer's LAN IP in the URL for a physical phone on the same Wi-Fi.

## Follow-up, 17 December 2026

Chris directed continuing to Section 3. The catalog/visual direction is accepted to proceed; physical iPhone Safari, Vercel and formal review were not thereby confirmed. Public integration is documented separately in docs/DETAIL-ROOM-SECTION-03.md.
