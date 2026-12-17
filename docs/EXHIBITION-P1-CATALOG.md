# Osborn in the Making — P1 catalog handoff

**Superseded (17 December 2026):** the gallery now holds all of John's photos (102, four collections), produced by the re-runnable export described in CLAUDE.md "Adding photos to the gallery"; the 13 photos below keep their files and wording. This document is the historical P1 record.

**Status:** Implemented; carried into P2 by Chris's go-ahead on 16 December 2026. The staged derivatives now live in public/work/gallery/ and assets/exhibition-ready/ no longer exists, so the staging details below are historical. **Date:** 16 December 2026.
**Authority:** master blueprint v1.0.22 and [OSBORN-IN-THE-MAKING-GALLERY.md](OSBORN-IN-THE-MAKING-GALLERY.md). Chris accepted/committed P0, directed P1 to proceed, and explicitly approved the standalone-gallery publication scope and the route contract. Owner-supplied photo clearance was confirmed by Chris for public/private use. This is not a homeowner case-study release, a project story, a route activation or a deployment authorization.

## What exists

| Ordered collection | Photographs | Explicit featured photograph |
| --- | ---: | --- |
| Kitchens | 4 | Blue island and white cabinetry |
| Bathrooms | 5 | Freestanding tub and dual vanities |
| Basements | 4 | Daylight and stairs |

The first edit is deliberately curated, not a dump of the 119 archive entries. Each caption describes only visible features; no inferred project counts, addresses, names, projects, dates or before/after matches. The basement daylight photograph shares a source with the homepage but is a separately authorized, uncropped gallery derivative, not a reuse of the homepage's cropped files. The teal/storage photograph was cropped from the left to omit incidental personal contents; all other gallery selections keep their original oriented frame. The other source photos remain private pending future curation. Ambiguous rooms, low-resolution photos, duplicate angles, unfinished details and potential privacy concerns were not used for this initial collection.

Each photograph has three WebP files: 320px thumbnail, 720px responsive image and the lesser of 1440px or available original/cropped width. Full portrait/landscape aspect ratios are retained. No source upscaling, retouching of construction work or generative imagery. Derivatives are encoded from checked source hashes, not from the private contact-sheet previews. The exporter used the installed Chromium canvas encoder with high-quality smoothing, a 0.86 starting quality and 0.83/0.80/0.77/0.74 quality steps only if needed to meet the byte cap; the final selected quality range was 0.77–0.86. The local scratch exporter is .superpowers/export-exhibition.mjs, not a runtime dependency. All 39 decode, match manifest dimensions and contain only still WebP data plus the canvas encoder's ICC color profile; EXIF/XMP and other ancillary chunks are not allowed.

| Variant | Count | Largest actual file | Per-file limit | Aggregate bytes (staged, not transferred on home) |
| --- | ---: | ---: | ---: | ---: |
| Thumb | 13 | 18,994 B | 20 KiB | 171,892 B |
| 720px | 13 | 56,170 B | 60 KiB | 593,196 B |
| Large, 1072–1440px | 13 | 118,970 B | 120 KiB | 1,332,070 B |
| Total | 39 | — | — | 2,097,158 B |

No initial page/media/JS budget or homepage deferred exhibit/3D budget was raised. The gallery bytes above are disk inventory, never a single page-transfer target.

## File map and gate

- `app/content/exhibition.ts`: ordered service collections, explicit featured photo IDs, stable global photo IDs, accessible label/alt/caption and exact responsive sources/dimensions. Includes a lookup by exact service slug. Do not expose this file in route components before P2.
- `config/exhibition-releases.ts`: build-only opaque release references, scope and SHA-256 for the three exact derivatives of each photo. Never import it into app/browser modules.
- `config/check-exhibition-photos.ts`: fail closed on unknown/duplicate/empty categories, missing feature, bad paths, inaccessible descriptions, invalid sizes, missing/wrong/duplicate authorization, orphan register or release, altered/missing/extra derivatives, metadata, invalid WebP dimensions or byte-budget overruns. The staged tree is an allowlist, and `public/work/gallery` is forbidden in P1.
- `assets/exhibition-ready/work/gallery/{kitchens,bathrooms,basements}/`: 39 reviewed files; repository-portable, outside the public tree. These are the exact final media candidates, not placeholders. The production build does not emit them.
- `docs/ASSET-REGISTER.md`: one planned public-path row per derivative. The rows are explicitly staged until P2.
- `react-router.config.ts`: gate runs before both production and review builds.
- `app/content/projects.ts`: reserves the literal slug `gallery` for the approved route contract. Independent real project/homeowner/owner requirements remain unchanged.
- `tests/unit/exhibition.test.ts`, `tests/unit/check-exhibition-photos.test.ts`, `tests/unit/projects.test.ts`, `tests/build-output/static-output.test.ts`, `tests/e2e/exhibition-staging.spec.ts`: positive and negative checks using genuine staged assets, test-only mutations and actual static response checks.
- Private inventory: see the existing source-intake location in [ROUND-TWO-PHOTO-INTAKE.md](ROUND-TWO-PHOTO-INTAKE.md). Under its `06-gallery-review/` folder, `gallery-release-records.json` maps opaque references to original SHA-256/source ID, crop, exact bytes/digests, authorization and privacy review; `staged-gallery-contact-sheet.png` is the private visual-review sheet. The private originals, review previews, source filenames and clearance log must never be committed. The accepted public derivative files alone are sufficient for a build on another machine.

## P2 — accepted by Chris on 16 December 2026

Once Chris explicitly authorizes P2:

1. Re-read the canonical blueprint, gallery design and this handoff; inspect actual working tree and rerun P1 checks.
2. Implement the real `/work` index and exact `/work/gallery/<service>` category pages, only for nonempty valid categories, with native links and correct direct loads/no-JS/404 fallback. The `/work/<project-slug>` case-study path keeps its independent releases. Preserve project cards/pages, existing homepage, service links, Anatomy and independent intake. No fabricated cases.
3. Atomically move the exact staged derivatives to `public/work/gallery/`, verify their SHA-256, change the checker root to public and replace the P1 prohibition with an exact public-gallery tree allowlist. Remove the obsolete staging directory and update asset-register status. Do not retain two copies or put an unreferenced original in public. Replace the P1-only route/build/asset visibility assertions with real route/asset allowlist, no-leak and withdrawal assertions, rather than deleting the gates.
4. Expose `Our Work` only when at least one separately released collection or existing valid project exists. Keep actual route registry, navigation, sitemap, canonical/noindex behavior and 404 response correct. Use one dominant photo with orientation-aware sizing, genuine captions and existing design tokens. Follow mobile/keyboard/no-JS requirements and measured transfer limits from the gallery design. P3 filmstrip enhancement, P4 homepage preview and P5 actual matched transformations are separate.
5. For withdrawal remove the photograph entry (or the category if empty), choose a real new featured photo when necessary, remove its release, three exact files and register rows, then rebuild. When a whole category goes, also remove its slug from `EXHIBITION_SERVICE_SLUGS` (`app/content/exhibition-routes.ts`; the build refuses a mismatch), reword `WORK_PAGE.galleryDescription` in `app/content/work.ts` so it names only the remaining collections, and update the pins in `tests/unit/exhibition.test.ts`. Preserve separately authorized homepage assets. Never infer independent case-study releases from gallery clearance.

## Acceptance checks

- `npm run verify`: lint, strict typecheck, 318 unit tests and 23 production-output tests (all passed).
- Browser decodes: all 39 derivatives, actual expected dimensions; private visual contact sheet reviewed.
- `npm run test:e2e -- --project=desktop-chromium --project=mobile-webkit tests/e2e/exhibition-staging.spec.ts tests/e2e/service-exhibits.spec.ts --workers=2`: 18 individual cases passed; the standard Playwright runner hung during Windows web-server teardown and was stopped. The same 18 cases were then rerun successfully (clean exit 0, 11.6s) via a temporary local server using the repository's createStaticServer and Playwright list reporter, with the same desktop Chromium/iPhone 15 WebKit configurations. Local diagnostic command: node .superpowers/p1-browser.mjs (scratch scripts are ignored and not needed by the implementation). The gallery test checks 4 paths plus all 39 individual asset requests for real 404s on both engines, and checks the homepage makes no gallery requests/links.
- Browser emulation does not substitute for physical iPhone Safari or Vercel preview. No deployment, Git mutation, new dependency, user-facing page or intake change in P1.
- Existing nonfatal Vite warning: lazy engine chunk exceeds 500 kB uncompressed/minified, remains 143.21 kB gzip (approved 250 KiB cap); npm emits pre-existing http-proxy config deprecation warning. No thresholds were disabled.

Chris authorized P2 on 16 December 2026. The P1-only spec tests/e2e/exhibition-staging.spec.ts was replaced by tests/e2e/exhibition.spec.ts in P2.
