# Built, Not Decorated - approved opening color amendment

**Authorized by Chris, 16 December 2026; implemented and verified locally; accepted by Chris on 16 December 2026.** After accepting the four-section refinement, Chris asked to replace only the grey house at the opening with the completed Anatomy house itself, in color, with illuminated windows and porch light. He expressly approved isolating the house and the 560 KiB homepage initial-media limit.

## Delivered

Two transparent WebP stills are rendered from the actual existing completed scene at full dusk (progress 6), not a regenerated design or a real project photograph. The local capture hides landscaping, lawn/ground, driveway, path and survey stakes, retains the porch, step, windows and lamps, and uses the same scene geometry, material colors, dusk lighting and renderer settings. A modest capture-only camera zoom fills the existing opening without clipping. The live scene, renderer, existing 14 stage stills, headline, copy, contact action, disclosure, native Anatomy link, layout and later sections remain unchanged. The responsive image is prerendered and eager, with intrinsic size, accessible alt text and no new public WebGL work.

| Asset | Size |
| --- | ---: |
| `public/anatomy/opening-720.webp` (720 x 600) | 18,744 bytes |
| `public/anatomy/opening-1440.webp` (1440 x 1200) | 36,022 bytes |
| Existing initial media, excluding opening | 503,565 bytes (491.76 KiB) |
| Conservative build-output total, largest opening candidate | 539,587 bytes (526.94 KiB; approved limit 560 KiB) |

## Files

All paths relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

| Path | Purpose |
| --- | --- |
| `app/components/content/OpeningSpecimen.tsx`, `OpeningSpecimen.module.css`, `OpeningSpecimen.module.d.css.ts` (all in the same component directory) | Replace the former inline drawing with the two-size house-only WebP; remove unused former drawing CSS and regenerate exact types. |
| `app/styles/materials.css` | Remove the four old specimen-only tokens; approved site textures and palette unchanged. |
| `app/anatomy/review-opening.ts` (new) | Review-only full-dusk capture using the existing actual scene and model, with surroundings hidden. |
| `app/routes/review-anatomy.tsx` | Local-only `?view=opening` capture entry, existing stage mode retained. |
| `app/anatomy/stills.ts` | Clarify that existing stage stills remain script-only. No behavior change. |
| `scripts/render-opening-stills.ts` (new) | Reproducible responsive export, separate from existing still script. |
| `public/anatomy/opening-720.webp`, `public/anatomy/opening-1440.webp` (new) | Actual derived stills. |
| `tests/unit/anatomy-opening-review.test.ts` (new), `tests/unit/routes-render.test.tsx` | Validate retained geometry/illumination, absent surroundings and real prerendered image. |
| `tests/build-output/static-output.test.ts`, `tests/e2e/opening-composition.spec.ts` | Responsive image/asset budget, original stage isolation, image decode and responsive/wayfinding checks. |
| `docs/ASSET-REGISTER.md`, `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md`, `docs/superpowers/specs/2026-12-16-built-not-decorated-design.md`, `docs/superpowers/plans/2026-12-16-built-not-decorated.md`, `docs/BUILT-NOT-DECORATED-SECTION-04.md` | Record the narrowly approved change and asset provenance without altering prior acceptance history. |
| `docs/BUILT-NOT-DECORATED-OPENING-COLOR.md` (new) | This handoff. |

**Deleted files:** none. No new dependency, production renderer, provider, data, intake, Git or deployment changes. No released photos fabricated or published. The service exhibits still have the approved image slots. Existing stage still files are unchanged.

## Verification

- `npm run build:review` and `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node scripts/render-opening-stills.ts`: exit 0; both responsive variants captured from the real scene. Reviewed the smaller WebP and actual production screenshots at 1440px Chromium and 390px emulated iPhone 15 WebKit. Both show the house alone, with the original red exterior and warm windows/porch light, no clipping or geometry obscuring the text. Desktop chose 720px; iPhone's higher device pixel ratio selected 1440px.
- `npm run test -- tests/unit/routes-render.test.tsx tests/unit/anatomy-opening-review.test.ts` RED: 11 passed, 1 expected failure on the prior drawing. Capture scene test passed.
- `npm run css-types`: exit 0. First `npm run verify` rejected a confusing void-expression shorthand in the export script; corrected to a block-bodied callback, no suppression.
- Final `npm run verify`: exit 0. ESLint, strict TypeScript, 299/299 unit tests, optimized production build and 21/21 build-output checks passed. Production still contains one lazy 3D chunk (563.63 kB minified, 143.21 kB gzip); original 500 KiB base media budget and 560 KiB amended total pass. Existing npm proxy and lazy-chunk minification warnings remain unmodified.
- Final `npm run build:review`: exit 0. `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/opening-color-browser.mjs`: exit 0, 90 passed, 4 existing browser-specific skips, 0 failures (1.3 minutes). Focused production Chromium and emulated iPhone WebKit suites: opening-composition, anatomy, service-explorer and service-exhibits. Screenshots: `test-results/osborn-opening-color-desktop.png` and `test-results/osborn-opening-color-iphone.png` (ignored local evidence). Other routes and review menu/portfolio were not rerun in this focused regression; their previous accepted evidence remains unchanged.

Accepted by Chris on 16 December 2026. Physical iPhone Safari, Vercel preview, formal accessibility review and released project photography remain outstanding; no deployment or further section authorized. The previous four-section acceptance remains intact.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
