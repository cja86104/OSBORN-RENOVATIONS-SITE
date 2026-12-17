# Built, Not Decorated - Section 2 handoff

**Status (16 December 2026): accepted to proceed.** Chris authorized Section 2 and explicitly approved the three "Image coming soon" slots pending released client photos. Section 1 was accepted to proceed; Chris subsequently authorized Section 3. Physical iPhone/Vercel refinement results have not been reported. No release, commit, push, database or deployment was performed.

## Implementation

- The home page now progresses from Anatomy through the service explorer into "Every detail. Every trade.": a concrete editorial composition with a featured kitchen exhibit and paired bathroom/basement exhibits on desktop, stacked in reading order on phones. Existing Osborn materials and typography are reused.
- Each exhibit uses the applicable lead service's verified name, summary and real `/services#<slug>` destination; all seventeen services remain accessible in the preceding explorer and Services page. No new business claim or fabricated project was introduced.
- The three image mounts use the existing `ImageSlot`, with a reserved landscape aspect ratio, approved waiting label and accessible name. A configured photo is resolved only from an explicitly selected gallery entry of a published project that includes the matching service. The build first validates existing project release records and photo provenance, then refuses invalid exhibit references. Supplied photos retain their approved alt text and caption and lazy-load with responsive sizes; a real project link appears only for a selected published photo.
- `PROJECTS` and the release registry remain empty. The actual portfolio and its navigation remain unpublished. The new exhibits are a service presentation, not project case studies. The approved 3D renderer, stills, Section 1 controls and independent Phase 6 intake are unchanged.
- To supply a photo, follow the existing portfolio release and asset-register procedure, then select the exact published project slug and gallery photo label in `app/content/service-exhibits.ts`. To withdraw it, clear the selection, restore the waiting-slot test entry, and remove the relevant released material as described in the Phase 5 procedure. No automatic photo choice or inferred subject.

## Exact file locations

Paths are relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

**Created:**

- `app/content/service-exhibits.ts`: typed configuration and fail-closed explicit gallery-photo resolver.
- `app/components/services/ServiceExhibits.tsx`: editorial section using verified service copy and existing ImageSlot.
- `app/components/services/ServiceExhibits.module.css`: responsive material composition and accessible links.
- `app/components/services/ServiceExhibits.module.d.css.ts`: generated CSS Module declarations.
- `tests/unit/service-exhibits.test.tsx`: service coverage, waiting slots, links, selected photo and invalid selection tests.
- `tests/e2e/service-exhibits.spec.ts`: responsive, keyboard, no-script and reduced-motion checks.
- `docs/BUILT-NOT-DECORATED-SECTION-02.md`: this report.

**Changed:**

- `app/content/home.ts`: chapter heading; `app/routes/home.tsx`: insert after explorer before conditional portfolio.
- `app/content/projects.ts`: clarify the withdrawal procedure in a comment only; project data unchanged.
- `react-router.config.ts`: validate each selected exhibit photo after existing release/file checks.
- `tests/unit/home-content.test.ts`: include the heading in wording tests; `tests/unit/routes-render.test.tsx`: assert chapter order.
- `tests/build-output/static-output.test.ts`: list the three newly approved waiting slots; compare sorted exact lists to eliminate filesystem traversal order dependence without weakening the gate.
- `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md`: authorized Section 2, scope and publication/withdrawal instructions, status and amendment v1.0.14.
- `docs/superpowers/specs/2026-12-16-built-not-decorated-design.md`, `docs/superpowers/plans/2026-12-16-built-not-decorated.md`: Section 2 decisions and acceptance gates.
- `docs/BUILT-NOT-DECORATED-SECTION-01.md`: record Chris's authorization to proceed, without claiming physical device or Vercel results.
- `docs/PHASE-05-IN-THE-MAKING.md`, `docs/ASSET-REGISTER.md`: photo selection and withdrawal instructions; actual photos still unavailable.

**Deleted:** none. No package, lockfile, asset, renderer, schema, intake, or other pre-existing working-tree changes were made by this section. Local-only browser command config, capture and check scripts are under ignored `.superpowers/`; screenshots are under ignored `test-results/`.

## Verification

| Command / check | Result |
| --- | --- |
| `npm run test -- tests/unit/service-exhibits.test.tsx` (RED) | Exit 1, missing new component as expected before implementation. |
| `npm run css-types` | Exit 0; generated the new CSS declarations. |
| `npm run test -- tests/unit/service-exhibits.test.tsx tests/unit/routes-render.test.tsx` | Exit 0; 13/13. |
| Initial `npm run verify` | Lint, strict typecheck, 296/296 unit tests, production build passed. Build-output 19/20: waiting-slot list contained all four correct entries but filesystem traversal order differed. Corrected the assertion to compare sorted complete lists; no entries omitted. |
| `npm run test:build` | Exit 0; production build and 20/20 build-output tests. |
| `npm run test:e2e -- --config .superpowers/section-02-playwright.config.ts tests/e2e/service-exhibits.spec.ts tests/e2e/service-explorer.spec.ts --project=desktop-chromium --project=mobile-webkit --workers=2` (static server started in the same shell) | Exit 0; 26/26 passed in 19.6 s, including Section 1 regression. |
| Visual review | Chromium 1440px and emulated iPhone WebKit 390px captures: unnecessary service heading wraps removed, kitchen text/actions centered more evenly against the featured photo. |
| `npm run verify` after final CSS refinement | Exit 0; lint, strict typecheck, unit 296/296, optimized production build, build-output 20/20. Asset/initial JS/3D budgets pass. Vite's existing minified lazy 3D chunk size warning remains (143.21 kB gzip, within the 250 KiB budget); not suppressed. |
| Final runner retry | Initial host call interrupted; a subsequent separately launched static server session was unreachable from the Playwright runner (`ERR_CONNECTION_TIMED_OUT` at localhost). Both sessions stopped, exit 1; no application assertion was reached for those failed requests. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/section-02-final-browser.mjs` | Exit 0; actual final built-site in-process static server, Chromium and emulated iPhone WebKit at 320, 390, 768, 1280px: all three image slots/real service links, all six explorer selections and seventeen service destinations, 44px targets, no horizontal overflow, keyboard service navigation, no-script/reduced motion, no console/page/asset errors. |
| Final capture and read-back | `test-results/osborn-exhibits-desktop-chromium.png` and `test-results/osborn-exhibits-mobile-webkit.png` refreshed from the final production output and visually inspected; headings fit and mounts are aligned, no clipping. Changed source, tests, build configuration and blueprint read back. |

## Blueprint gates and limits

- Verified content, correct chapter order, actual service destinations, all 17 verified services, approved waiting-slot count, responsive composition, keyboard/no-script behavior and published-photo selection validation: passed locally. No standalone image transfers or packages were added.
- Real Osborn images remain absent; selected-image logic and captions are verified with test-only fixtures, not a real released project. No photo can be published without the existing owner release, homeowner consent, asset registration and exact selection. Actual photo suitability and crop review await the assets.
- Full production regression including the entire Anatomy/portfolio/menu suite, Vercel preview, physical iPhone Safari and formal accessibility review remain unverified for this refinement; Chris runs the full Playwright and physical-device checks. Earlier accepted Phases 1-5 are not reclassified. Independent fresh code review by another reviewer was not performed; direct source and rendered layout review was performed. Out-of-scope Phase 6 database tests and server work were not run or modified.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
- Existing untracked `debug.log` and independent Phase 6 changes were present before this section and left untouched. No Git mutation, deployment or unauthorized dependency changes.

Chris authorized proceeding to Section 3 (visual process and owner/trust section) on 16 December 2026.
This historical section was subsequently amended by Chris on 16 December 2026: see [Homepage exhibit photographs](HOMEPAGE-EXHIBIT-PHOTOS.md) for the two standalone authorized homepage images, release-checked derivatives and updated checks. Existing project publication requirements remain unchanged.
