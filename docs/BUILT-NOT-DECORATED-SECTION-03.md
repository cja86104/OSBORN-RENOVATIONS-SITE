# Built, Not Decorated - Section 3 handoff

**Status (16 December 2026): accepted by Chris to proceed.** Chris authorized Section 3 after Section 2 and subsequently approved Section 3. Physical iPhone and Vercel refinement results have not been reported. Section 4 is authorized.

## Delivered

- Architectural paper process timeline: the original five verified stages, with connected square milestones in one horizontal sequence at 68em and above and a vertical sequence below. Real ordered list, same DOM reading order and copy at every width, no scripts, animation or new assets.
- Graphite owner/contact composition: exact approved promise and attribution, verified registration and insurance statement sourced from `ABOUT.credentials`, and a native link to the actual About route. The existing contact block retains the phone, verified email, response promise, hours, area and clientele. At 70em and above the two columns have a fine vertical seam; below that they stack with a horizontal seam. The process now precedes the owner/contact closing; the redundant Contact kicker is removed. No portrait, project or new factual claim was added.
- Existing opening, Anatomy, service explorer, lead exhibits, conditional real portfolio and Phase 6 intake behavior remain unchanged. No new package, dependency, renderer, media, schema, server, deployment or Git mutation.

## Files

| Path | Change |
| --- | --- |
| `app/components/content/ProcessSteps.tsx` | Ordered markup, milestone and content grouping; list semantics retained for WebKit. |
| `app/components/content/ProcessSteps.module.css` | Responsive connecting rail, milestone nodes and text layout. |
| `app/components/content/ProcessSteps.module.d.css.ts` | Regenerated exact CSS types. |
| `app/routes/home.tsx` | Chapter order, owner and contact grouping, source-backed credentials and actual About link. |
| `app/routes/home.module.css` | Split graphite closing and narrow-screen stacking using existing tokens. |
| `app/routes/home.module.d.css.ts` | Regenerated exact CSS types. |
| `tests/unit/routes-render.test.tsx` | Assert chapter order, all stage content, unchanged promise, credentials and real contact destinations. |
| `tests/e2e/process-and-owner.spec.ts` (new) | Stage orientation, real content/links, keyboard operation, no-script/reduced motion, 44px targets and overflow at five widths. |
| `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md` | Section 2 accepted to proceed; Section 3 status, scope and blueprint amendment v1.0.15. |
| `docs/superpowers/specs/2026-12-16-built-not-decorated-design.md`, `docs/superpowers/plans/2026-12-16-built-not-decorated.md` | Section 3 design, decisions and gates. |
| `docs/BUILT-NOT-DECORATED-SECTION-02.md` | Record subsequent authorization without asserting physical device/preview results. |
| `docs/BUILT-NOT-DECORATED-SECTION-03.md` (new) | This handoff. |

**Deleted files:** none. The separate promise surface and old Contact kicker are superseded by the integrated closing; no verified content was deleted. Local-only browser runner/config in ignored `.superpowers/`; screenshots in ignored `test-results/`.

## Verification

| Command / check | Result |
| --- | --- |
| `npm run test -- tests/unit/routes-render.test.tsx` (RED) | Exit 1, 9 passed/1 failed as expected before Section 3 markup existed. |
| `npm run css-types` | Exit 0; regenerated the two affected CSS declaration files. |
| `npm run verify` | Exit 0: ESLint, strict TS/CSS typecheck, 297/297 unit tests, optimized prerendered production build and 20/20 build-output tests. Asset, initial JS and lazy 3D transfer budget checks passed. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/section-03-browser.mjs` | Exit 0, 127 passed, 1 existing desktop-only skip in 45.8s. Runner hosts the exact production build on an ephemeral local port and calls Playwright for process-and-owner, service-exhibits, service-explorer and routing on desktop Chromium and emulated iPhone 15 WebKit. All 14 new test instances passed. No request/asset/page errors were detected by the existing fixture. |
| Visual read-back | Inspected actual Chromium 1440px and emulated WebKit 390px crops from `test-results/osborn-construction-process-{desktop-chromium,mobile-webkit}.png` and `test-results/osborn-owner-and-contact-{desktop-chromium,mobile-webkit}.png`. Rails connect, text is legible, no clipped/overlapping content, and links/credentials remain visible. Read changed source and blueprint amendments back. |

Existing `npm` unknown `http-proxy` warning and Vite's lazy 3D chunk minification warning (563.63 kB minified, 143.21 kB gzip; within the existing 250 KiB budget) remain unsuppressed. Existing routing test for keyboard skip link explicitly skips mobile emulation; this section's keyboard-about and no-script cases passed on both engines.

## Limits and acceptance

- Physical iPhone Safari, Vercel preview and formal accessibility review are still outstanding for this refinement. The entire independent Anatomy, menu and portfolio browser suites were not run in this focused regression. Their working source, publication rules and prior acceptance remain untouched; no new independent reviewer was involved. No actual calls or emails were sent.
- Project photos and releases remain outstanding; Section 2's three approved slots are retained. Phase 6 database tests and independent server work are out of scope. Existing untracked `debug.log` and other pre-existing working-tree changes were left untouched.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
- Design decisions within Section 3: process before promise/contact, 68em/70em breakpoints, graphite closing and existing About destination for the owner story. No new business claims or changes to the shared ContactBlock.

Chris approved proceeding to Section 4 on 16 December 2026: opening and full homepage composition, then cross-route visual consistency and regression review.
