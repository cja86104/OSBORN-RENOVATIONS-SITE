# The Detail Room — Section 1 handoff

**Status: implemented, acceptance requested (17 December 2026).** Chris authorized starting the approved Services concept. The master blueprint and [design](superpowers/specs/2026-12-17-detail-room-design.md) and [plan](superpowers/plans/2026-12-17-detail-room.md) control this work. The prior conversation's concept and group membership were recovered; the full earlier write-up was not available. Section 1 is the implementation breakdown recorded here: opening and complete native schedule, not the later interactive specimen viewer. No further section is authorized yet.

## Changes (all paths under `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`)

| Path | Change |
| --- | --- |
| `app/content/service-divisions.ts` | New explicit service schedule; resolution fails on unknown, duplicated, omitted or conflicting entries. |
| `app/content/services.ts` | The approved opening statement; all existing service names, slugs, summaries, intro, metadata and contact copy unchanged. |
| `app/routes/services.tsx` | Granite editorial opening, material division index with genuine native links, five grouped sections in paper/concrete, exact existing service fragments, graphite contact. |
| `app/routes/services.module.css`, `app/routes/services.module.d.css.ts` | Responsive opening, plates and service schedule; inherited material tokens and focus, target indication, compact phone spacing; regenerated declarations. |
| `tests/unit/service-divisions.test.ts`, `tests/unit/services-page.test.tsx` | Exact divisions and full original coverage, invalid catalog rejection, opening, semantic heading levels and anchors. |
| `tests/e2e/detail-room.spec.ts`, `tests/e2e/routing.spec.ts` | New responsive, direct deep-link, native no-script, keyboard and history regression; update expected intentional heading change. |
| `tests/build-output/static-output.test.ts` | Verify all 17 prerendered article anchors and descriptions, absence of renderer in the Services initial JS graph, 200 KiB JS and 500 KiB media limits. |
| `docs/superpowers/specs/2026-12-17-detail-room-design.md`, `docs/superpowers/plans/2026-12-17-detail-room.md`, this record | Design, scoped implementation plan and measured evidence. |
| `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md` | Record the narrow authorized Section 1 and the subsequent gates; keep existing workstream status intact. |

No source files deleted. Read back and reviewed changed code, styles, declarations, tests and route contracts; the initial screenshot review identified awkward heading wrap and excessive phone spacing, corrected and rechecked. Browser tooling appended diagnostics to the existing tracked `debug.log`; only the test-generated appended lines were removed, leaving its committed content unchanged. No package, raw/released asset, global tooling, intake, homepage, gallery or Git/deployment change.

## Verification (Windows, Node 24.24.0 / npm 11.21.3, 17 December 2026)

| Gate / command | Actual result |
| --- | --- |
| `npm run test -- tests/unit/services-page.test.tsx` before implementation | Exit 1; new opening/sections assertion failed against the original flat Services page as expected. |
| `npm run css-types` | Exit 0, regenerated the Services CSS Module declaration. |
| Final `npm run verify` | Exit 0: ESLint and strict TypeScript clean; 356/356 unit tests; optimized production build; 26 build-output passed, 1 pre-existing portfolio-free conditional skip. |
| `npm run test:e2e -- tests/e2e/detail-room.spec.ts tests/e2e/routing.spec.ts tests/e2e/service-explorer.spec.ts tests/e2e/service-exhibits.spec.ts tests/e2e/exhibition.spec.ts --project=desktop-chromium --project=mobile-webkit --workers=2` | First run exercised both browsers, but Windows webServer teardown hung after the test results; interrupted (exit 1). No test was disabled to work around teardown. |
| Final `node node_modules/@playwright/test/cli.js test --config=.superpowers/detail-room-final.config.ts` | Exit 0. Same five specs, same desktop Chromium and iPhone 15 WebKit devices, 2 workers, no retries; served **final** `build/client` with the existing `createStaticServer` on an ephemeral localhost port, without Playwright's child webServer cleanup. 159 passed, 1 existing desktop-only keyboard skip on mobile, 0 failures (72 s). Existing installed browsers selected with process-local `PLAYWRIGHT_BROWSERS_PATH=C:\Users\cjall\AppData\Local\ms-playwright`. |
| Manual visual / reflow review | Final desktop 1280x900 and emulated iPhone 15 WebKit screenshots reviewed; no horizontal overflow at either size or at 320px with 20px root font in both engines. Automated 320/390/768/1280px schedule/link checks passed. |
| Built Services transfer budgets | 120.83 KiB gzip initial JS (16 transitive static files, no WebGLRenderer; 200 KiB cap). 491.76 KiB conservative initial media (8 files including largest texture variants; 500 KiB cap). No new images or fonts. |

Build emits the pre-existing Vite warning for the shared lazy three.js chunk >500 kB minified; the existing compressed 250 KiB renderer gate passes and Services does not import it initially. No size/check limit changed.

## Acceptance gates

- **Passed:** one h1, five division headings and 17 faithful existing services (lead order preserved); all old and new fragments, browser history, no-script/reduced motion, real navigation and contact; unchanged prerender/noindex and 404 behavior.
- **Passed:** local verification, new budget check, targeted desktop/mobile browser tests, visual/reflow review. No mock content, dependency, case study, unauthorized asset, or intake change.
- **Outstanding:** Chris's visual acceptance, physical iPhone Safari, Vercel preview check, full Playwright suite and separate formal accessibility review. WebKit emulation is not physical Safari evidence. The gallery wall and Phase 6 have not been independently accepted by this work.
- **Next section, only after Chris approves:** develop service-specific architectural specimens and callouts. No placeholder graphics or fake working selector were added in Section 1; the native schedule is the durable accessible baseline.

**Follow-up (17 December 2026):** Chris said go after this handoff, authorizing Section 2A. This does not independently verify the outstanding external gates. See docs/DETAIL-ROOM-SECTION-02A.md.
