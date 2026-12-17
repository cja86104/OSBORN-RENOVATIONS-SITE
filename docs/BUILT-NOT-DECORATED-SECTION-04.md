# Built, Not Decorated - Section 4 handoff

**Status (16 December 2026): accepted by Chris, completing the visual refinement; local gates passed.** Chris accepted Section 4 on 16 December 2026. Physical iPhone Safari and Vercel refinement checks have not been reported. This section closes the visual refinement only; Phase 6 remains independent.

**Subsequent approved amendment (16 December 2026):** Chris requested only the opening house itself in full dusk color with illuminated windows and porch light, and approved the 560 KiB homepage initial-media budget. See [opening color amendment](BUILT-NOT-DECORATED-OPENING-COLOR.md) for the replacement of the former grey drawing. The rest of this handoff is the historical accepted Section 4 record.

## Delivered

- Granite opening composition: the approved headline, introductory copy and native phone link remain visible first. A shaded orthographic illustration uses the approved Anatomy house's dimensions and eight visible model openings, with simplified material treatment and porch envelope. The caption explicitly discloses that it is an architectural illustration, not an actual Osborn project. A native Explore the build anchor leads to the existing Anatomy chapter. At 56em and above the copy and drawing sit side by side; below it, copy and phone action precede the illustration. The opening is prerendered, static, and adds no external image, renderer, dependency, canvas or network request. No marketing or project facts added.
- Homepage narrative retains its approved sequence: opening, Anatomy, service explorer, three lead-service exhibits, conditional published work, five construction stages, and owner/contact. Services and About now end with their unchanged contact blocks on graphite, consistent with the homepage ending. Existing public content, navigation, portfolio release policy, 3D and independent intake logic remain intact.
- The drawing is deliberately simplified, not an engineering plan or photograph. When Section 4 was designed, the existing initial image/font budget had approximately 8 KiB of headroom and released photos were not available. The model-derived static illustration avoided an additional image or renderer; the three previously approved image waiting slots remain unchanged.

## Files

Paths are relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

| Path | Change |
| --- | --- |
| `app/components/content/OpeningSpecimen.tsx` (new) | Model-derived shaded static illustration; no change to the house or its renderer. |
| `app/components/content/OpeningSpecimen.module.css` (new) | Semantic material shading, linework and shadow. |
| `app/components/content/OpeningSpecimen.module.d.css.ts` (new) | Exact generated CSS module declaration. |
| `app/routes/home.tsx` | Opening layout, disclosed illustration, native Anatomy anchor, unchanged verified copy and action. |
| `app/routes/home.module.css` | Responsive composition and visual seam with Anatomy. |
| `app/routes/home.module.d.css.ts` | Regenerated declaration. |
| `app/components/anatomy/AnatomySection.tsx` | Stable anchor ID only. |
| `app/routes/services.tsx`, `app/routes/about.tsx` | Graphite existing contact closing, no content or destination change. |
| `app/styles/materials.css` | Granite semantic specimen colours. |
| `tests/unit/routes-render.test.tsx` | Prerendered opening, source geometry, real destinations, disclosure and valid figure structure. |
| `tests/build-output/static-output.test.ts` | Actual optimized build retains the same static opening and destinations. |
| `tests/e2e/opening-composition.spec.ts` (new) | Responsive reading order at five widths, 44px targets, keyboard and no-script navigation, and graphite contact closings. |
| `tests/e2e/anatomy.spec.ts` | Scope the existing blueprint/caption check to the actual Anatomy chapter; the service schematics now use the same caption wording. |
| `docs/ASSET-REGISTER.md` | Source and disclosure record for the model-derived illustration. |
| `docs/BUILT-NOT-DECORATED-SECTION-03.md` | Record authorization for this section. |
| `docs/superpowers/specs/2026-12-16-built-not-decorated-design.md`, `docs/superpowers/plans/2026-12-16-built-not-decorated.md` | Scope, design decisions, test gates and acceptance. |
| `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md` | Current authorization, scope and status. |
| `docs/BUILT-NOT-DECORATED-SECTION-04.md` (new) | This handoff. |

**Deleted files:** none. No dependency, package lock, provider, database, secret, release policy, Git or deployment change. Local-only browser runner and configuration in ignored `.superpowers/`; browser captures in ignored `test-results/`. Browser-generated diagnostic log appends are not deliverable changes.

## Verification

The initial RED route test failed because the opening ID and specimen did not exist. The first verification found direct palette references in the specimen; they were replaced with semantic surface properties, not suppressed. The first complete browser regression ran 258 cases: 240 passed, two failed on the same older ambiguous Anatomy caption assertion, and 16 existing project-specific cases skipped. The scoped assertion passed on both Chromium and iPhone-emulated WebKit on `--last-failed`. Final source inspection also corrected the figure markup so the caption ends its figure, with the navigation link outside the figure.

| Command / check | Result |
| --- | --- |
| `npm run test -- tests/unit/routes-render.test.tsx` (RED) | Exit 1, 10 passed/1 expected failure before implementation. |
| `npm run css-types` | Exit 0; generated two CSS module declarations. |
| `npm run verify` | Final exact source exit 0: ESLint, strict TypeScript/CSS types, 298/298 unit tests, optimized prerendered production build, 21/21 build-output tests. Asset, initial JavaScript and lazy 3D budgets passed. |
| `npm run build:review` | Exit 0, local review routes built separately. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/section-04-browser.mjs` | Final full regression exit 0 in 2.1 minutes: 242 passed, 16 existing environment-specific skips, zero failures. All 18 Section 4 cases passed. Chromium desktop, emulated iPhone 15 WebKit and both review projects exercised existing Anatomy, explorer, exhibits, process/owner, routing, navigation and portfolio. |
| Visual read-back | Inspected actual 1440px Chromium and 390px iPhone 15 emulated WebKit opening captures at full size, and overview captures of service explorer, exhibits, process, owner/contact, Services, About, privacy, accessibility, 404 and local portfolio review. Text remains legible and the opening/call link precedes the illustration on phones. Verified original contact destinations, no overflow and no new media. |

Existing npm unknown `http-proxy` config and Vite lazy 3D chunk minification warnings remain unsuppressed (563.63 kB minified, 143.21 kB gzip, under the 250 KiB budget). Browser checks use the existing four-project Playwright suite against the exact local production and review builds, hosted by the ignored scratch runner on ephemeral ports.

## Acceptance limits

Physical iPhone Safari, Vercel refinement preview and formal accessibility review remain outstanding; local WebKit is not physical-device proof. No claim of hardware GPU frame performance or live launch. Existing project photo releases remain outstanding and the explicitly approved slots are retained. Phase 6 database/intake tests and server work are out of scope. No calls or emails sent. No further phase or deployment authorized by this section. Acceptance recorded as a documentation-only update; the previously recorded application tests are unchanged and were not rerun.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
