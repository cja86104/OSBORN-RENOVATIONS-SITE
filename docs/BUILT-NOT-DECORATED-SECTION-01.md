# Built, Not Decorated — Section 1 handoff

**Status (16 December 2026): accepted to proceed.** Chris authorized Section 2 after this handoff. No physical iPhone or Vercel refinement result was reported. This is the first authorized visual refinement of accepted Phases 2-5. It leaves Phase 6 intake independent and unmodified. No release, commit, push, database or deployment was performed.

## What changed

- After the existing `AnatomySection`, the home page now opens a graphite architectural service explorer rather than presenting a conventional services list later in the page.
- The existing house sketch is the visual bridge. A CSS scroll-driven reveal is progressive enhancement; no forced pause, camera or shader change. The ground and upper floor outer walls/openings derive directly from the same house dimensions. Interior fixtures, foundation, roof and systems are schematic representations, not engineered plans. The basement view is explicitly a foundation footprint rather than a fabricated modelled basement.
- Six native radio controls select the relevant drawing and service links: Kitchen (initial choice matching the approved concept), Bathroom, Basement, Exterior, Structure, Systems. All seventeen services are mapped exactly once using the existing approved descriptions. No room hotspot or 3D camera morph is introduced; selection is through the labelled rail. The drawings work without JavaScript or WebGL. Older browsers without CSS `:has` show all content and no inert selector.
- Graphite recessed and raised steel treatments use semantic surface tokens, tested for text, control and focus contrast. No new palette value, external media, font or dependency. The portfolio still publishes only when a real released project exists; no kitchen photo has been received into this repository in this section.
- Visual self-review of actual Chromium and iPhone 15 WebKit screenshots found excess desktop row spacing and an oversized mobile sketch; fixed, rebuilt and visually rechecked.

## Exact source locations

Paths below are relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

**Created:** `app/content/service-explorer.ts`; `app/components/services/ServiceExplorer.tsx`; `app/components/services/ServiceExplorer.module.css`; `app/components/services/ServiceExplorer.module.d.css.ts` (generated); `app/components/services/ServicePlan.tsx`; `app/components/services/plan-geometry.ts`; `tests/unit/service-explorer.test.tsx`; `tests/e2e/service-explorer.spec.ts`; `docs/superpowers/specs/2026-12-16-built-not-decorated-design.md`; `docs/superpowers/plans/2026-12-16-built-not-decorated.md`; this handoff.

**Changed:** `app/routes/home.tsx` (insertion, removes superseded list); `app/routes/home.module.css` and `app/routes/home.module.d.css.ts` (remove obsolete list styles); `app/content/home.ts` (approved concept heading); `app/styles/materials.css` (graphite recess/raised semantic tokens); `tests/unit/routes-render.test.tsx` (order); `tests/unit/design-tokens.test.ts` (new contrast gate); `OSBORN-WEBSITE-BLUEPRINT.md` (approved refinement, status, design and amendment history, corrects already documented Phase 6 authorization); `docs/ASSET-REGISTER.md` (drawing provenance); `AGENTS.md` and `CLAUDE.md` (scope and gate instructions).

**Deleted:** no files. Removed old home service list markup and unused associated CSS declarations only. Other local work already existed and was not modified by this section (including intake server, API, migration/test changes, README and build-output checks).

## Verification evidence

| Check | Result |
| --- | --- |
| Node / npm | 24.24.0 / 11.21.3; existing Windows installation, no reinstall, dependency or system changes |
| `npm run test -- tests/unit/service-explorer.test.tsx` (RED) | Exit 1, missing new module as expected before implementation |
| `npm run css-types` | Exit 0; regenerated declarations |
| `npm run test -- tests/unit/service-explorer.test.tsx tests/unit/routes-render.test.tsx` | Exit 0, 12/12 |
| `npm run verify` (final, after visual correction) | Exit 0: lint, strict typecheck, 292/292 unit tests, optimized build and 20/20 build-output tests. Both existing transfer-budget gates passed. Vite still warns about the minified lazy 3D chunk exceeding its generic 500 kB threshold; measured build output 143.21 kB gzip, within project 250 KiB gate; do not suppress the warning. |
| Initial strict checks | Ten lint failures from numeric template interpolation, fixed using typed SVG line attributes. A design-token unit failure identified raw palette references in component CSS; moved them into semantic material tokens and added a direct contrast test. No check weakened. |
| `npm run test:e2e -- tests/e2e/service-explorer.spec.ts --project=desktop-chromium --project=mobile-webkit --workers=2` with installed browser path | All 14 test cases reported `ok` individually before visual spacing refinement. Runner did not exit during web-server teardown; interrupted (exit 1), not a successful overall command. |
| Final built-site direct Playwright + real static server browser checks | Chromium and emulated iPhone 15 WebKit: each 320, 390, 768, 1280 px, all six selections, all 17 links, 44px targets, no overflow; keyboard, focus, selected drawing, real services navigation, no-script and reduced motion verified. Desktop completed; initial WebKit direct assertion raced route transition, corrected harness to await target visibility (as checked by the official spec), re-run WebKit exit 0. No app change or weakened assertion. |
| Final visual inspection | `test-results/osborn-explorer-desktop-chromium.png` and `test-results/osborn-explorer-mobile-webkit.png` (ignored local captures; both reviewed). No clipping or unexpected gaps seen in selected Kitchen state. |
| Physical iPhone Safari / Vercel / full Playwright regression | Not run; Chris's acceptance checks. DB tests not run (outside visual section). |

## Gates and limits

The visual controls and all service destinations work, verified static content and no-script fallback remain, all relevant local code and production-output gates pass, and no new renderer/asset/download/secret/schema/dependency is introduced. The existing 3D source and stills are unchanged, but the full prior 3D Playwright regression and physical iPhone Safari still need Chris's acceptance run. The design is implemented as a visual handoff rather than a literal 3D-to-plan camera animation. Independent fresh review by another reviewer was not performed; the changed source, test results and rendered screens were reviewed directly. Later sections and integration of the supplied kitchen work await Chris's go-ahead, consent and project details.
