# Gallery hover regression correction (18 December 2026)

**Status:** authorized by Chris following the full-photo correction; local implementation and acceptance requested. This is a narrow gallery regression correction, not Detail Room Section 4 or a deployment.

## Root cause and correction

The previous gallery regression's hover check at tests/e2e/exhibition-wall.spec.ts failed in Filmstrip mode, even in isolation. With the committed pre-correction build (f8959ac) served locally, the diagnostic .superpowers/hover-diagnostic.mjs kept the pointer off the canvas after the same 1.5s wait as the old test. The far-side pixels still changed on the next 700ms sample; they stopped changing on the following sample. After settling, the Filmstrip pointer produced a nearby change with exact far-side equality. On the Wall, the former percentage-based pointer position instead hit a gap (grab cursor and identical nearby image), revealing a false-positive test case as well.

The failure was premature sampling of the mode-switch animation, not evidence of neighboring photos reacting to hover after the reel has settled. The renderer now exposes its actual pending/settled draw state on the canvas (data-wall-motion); this derives from needsDraw and the scheduled animation frame, remains pending when drawing is deferred offscreen or before shader compilation, and changes only when the state changes. Existing animation math, timing, layouts, request/texture policy and pointer handlers are unchanged. No timer, new render loop, or extra DOM writes per stable frame. Tests wait for network idle and real renderer settlement before sampling; they choose an actual visible photo centre using the same camera and layout maths, require a pointer hit and changed near-side pixels, and still require exact byte equality for the untouched far-side screenshot. No pixel tolerance, skipped assertions or reduced motion override.

## Files

- Changed app/gallery/engine.ts (observable real render lifecycle).
- Changed tests/e2e/exhibition-wall.spec.ts (deterministic, stronger hover regression in both Wall and Filmstrip).
- Changed AGENTS.md, CLAUDE.md, OSBORN-WEBSITE-BLUEPRINT.md, docs/GALLERY-FULL-PHOTO-CORRECTION.md and docs/superpowers/specs/2026-12-17-exhibition-wall-design.md (scope and current evidence); added this record.
- No deleted source files, new dependencies, releases, assets, routes, server or intake changes, Git mutations or deployment.

## Verification

Windows Node 24.24.0, npm 11.21.3. Browser checks use the existing Playwright Chromium and iPhone 15 WebKit profiles and the repository static server via ignored .superpowers/full-photo.mjs, with the actual production build, no retries, existing installed binaries selected with process-local PLAYWRIGHT_BROWSERS_PATH.

- Pre-fix untouched/hover diagnostic: exit 0 and results described above; previous original regression had failed with exit 1 both in the broader suite and one-worker isolation.
- npm run verify: exit 0; ESLint, strict TypeScript, 366 unit tests, optimized build, 26 build-output passes / 1 existing condition-specific skip. Existing chunk-size warning; compressed budgets still pass.
- Isolated corrected check: node .superpowers/full-photo.mjs --project desktop-chromium --workers 1 --grep "hovering a photo moves no other photo" --output .superpowers/hover-fixed-isolated; exit 0, 1 passed. Both modes tested by that single case.
- Full affected browser regression: node .superpowers/full-photo.mjs --output .superpowers/hover-fixed-gallery-results; exit 0, 93 passed, 29 existing device-specific skips, zero failed (1.7 minutes). All three gallery specs: exhibition, photo-exhibition and exhibition-wall. The strengthened hover case passed in both the isolated and wider runs; the desktop and mobile full-photo close checks remained green. No new skip, retry or weakened gate.
- Read-back and git diff --check passed. Restored only 25 browser-generated debug.log lines after confirming the original 52-line prefix exactly; the tracked debug log is unchanged.
- Physical iPhone Safari, Vercel and formal full-site review still require Chris. Section 4 stays paused.
