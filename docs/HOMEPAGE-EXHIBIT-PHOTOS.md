# Homepage exhibit photographs - handoff

**Status (16 December 2026): implemented, local verification passed, accepted by Chris on 16 December 2026.** This is a narrow amendment to Built, Not Decorated Section 2. Chris confirmed the photographs were owner-cleared for public and private use and instructed use of the two homepage images. No portfolio project or homeowner-specific project details were created.

## Implementation

- Kitchen: source E14, light cabinetry, dark-base island, patterned backsplash and stainless appliances. Bathroom: source C02, freestanding tub, dual grey vanities and tile. Both are genuine supplied Osborn images. Both use 3:2 crops and responsive 720 x 480 / 1440 x 960 WebP derivatives. The right bathroom mirror reflection is obscured for privacy; fixtures and workmanship are unchanged. All originals remain private. Actual WebP chunks are VP8X, ICCP (encoder color profile), VP8; no source EXIF or XMP.
- Existing homepage layout, service copy, links, 17 services, live 3D, footprint and project publication gates preserved. Kitchen and bathroom mount their photos with factual captions/alt; basement retains its authorized waiting state. No work page or project link is created.
- Build-only authorization records tie Chris's supplied-image clearance to exact derivatives using SHA-256. Original source identity, authorization statement and derivative fingerprints are recorded in the private photo collection. No independent homeowner-specific consent documents or project details have been verified; the existing portfolio publication requirements are untouched.
- Initial media budgets remain 500 KiB excluding opening and 560 KiB including opening. The two below-fold lazy photos are independently checked: 35.22 and 22.50 KiB at 720px, 104.58 and 68.72 KiB at 1440px (173.30 KiB combined largest, below 200 KiB). Browser tests demonstrate no exhibit requests on initial navigation with JS enabled and successful decoding when approached.
- Round two (`Pic round 2.zip`) could not be materialized: the attachment reader reported that it could not reserve a fresh workspace directory, and explicitly prohibited retry. No second-round file or basement photo was inferred/imported. Round one remains intact.

## Files

All paths below are relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

Created:
- `config/check-exhibit-photos.ts`, `config/service-exhibit-releases.ts`: build-only exact authorized derivatives, required registration, stale and extra file rejection.
- `public/services/exhibits/kitchen-720.webp`, `public/services/exhibits/kitchen-1440.webp`, `public/services/exhibits/bathroom-720.webp`, `public/services/exhibits/bathroom-1440.webp`.
- `tests/unit/check-exhibit-photos.test.ts`: authorization, hash, missing file, register, extra-file and withdrawal checks.
- `docs/HOMEPAGE-EXHIBIT-PHOTOS.md`: this handoff.

Changed:
- `app/content/service-exhibits.ts`, `app/components/services/ServiceExhibits.tsx`: explicit, separately authorized homepage photo option; no invented project.
- `react-router.config.ts`: retain project checks and additionally validate standalone exhibits.
- `tests/unit/service-exhibits.test.tsx`, `tests/build-output/static-output.test.ts`, `tests/e2e/service-exhibits.spec.ts`: real image rendering, pending slot count, separate deferred budget, responsive loading/decoding, no false project links and initial deferral.
- `docs/ASSET-REGISTER.md`, `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md`: approval, exact scope, authorization and withdrawal instructions.
- Ignored local scripts `.superpowers/export-homepage-exhibit-photos.mjs`, `.superpowers/homepage-exhibit-photos-browser.mjs` and test-result visual captures. Private collection `C:\workspace\OSBORN-RENOVATIONS-PHOTOS\04-public-derivative-review`, `homepage-exhibit-release-records.json`, `03-contact-sheets\homepage-candidates.png`, and README updated separately from the repository.

Deleted: none. No dependency, intake, schema, model, layout, or deployment change. The browser-appended bytes in tracked debug.log were removed only after matching its original byte prefix; tracked file restored byte-for-byte without a Git mutation.

## Verification

| Check | Result |
| --- | --- |
| Initial `npm run verify` | Exit 1: optional-chain lint preference in conditional project link. Fixed with a nullable optional-chain condition, preserving old behavior. |
| Final `npm run verify` | Exit 0: lint, strict TS/typegen, 306/306 unit tests, optimized production build, 22/22 build-output tests; unchanged initial JS/media and 3D budgets pass. Existing Vite lazy-3D warning remains within gzip limit. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/homepage-exhibit-photos-browser.mjs` | Exit 0: 46/46 targeted Chromium and iPhone 15-emulated WebKit tests; exhibits, explorer, opening, mobile/desktop dimensions, keyboard, script-disabled behavior and real links intact. |
| Actual render inspection | Desktop 1440px and WebKit 390px screenshots reviewed: both rooms correctly framed, sharp and aligned, no clipped content. Original source media unaltered. |
| WebP chunk verification | No EXIF or XMP in the four files; ICC profile is present for color rendering. |
| `git diff --check` | Exit 0; normal Windows line-ending notices only. |

## Limits

Physical iPhone Safari, Vercel preview, formal accessibility review, full Playwright suite, Phase 6 database/integration and future project-level publication remain separate checks. No Git changes were committed or pushed and no deployment performed. No independent second-reviewer claim. Photo archive concept and round-two import await separate review. Chris controls acceptance and next scope.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.

**Subsequent amendment:** Chris placed round two in the private workspace, approved the basement photograph and increased the separately tested deferred exhibit allowance to 300 KiB. See [ROUND-TWO-PHOTO-INTAKE.md](ROUND-TWO-PHOTO-INTAKE.md) and the approved direction [OSBORN-IN-THE-MAKING-GALLERY.md](OSBORN-IN-THE-MAKING-GALLERY.md). Prior two-photo report remains a historical record.
