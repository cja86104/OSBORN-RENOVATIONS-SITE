# Round-two photo intake and homepage basement — P0 handoff

**Status (16 December 2026): implemented, locally verified, acceptance requested.** Chris approved the Osborn in the Making photo exhibition concept and placed the second source ZIP in the private workspace. He explicitly approved the selected basement image and a 300 KiB combined-largest deferred homepage exhibit allowance. The detailed gallery design, data/route proposal, responsive UX, asset workflow and P1-P6 build gates are recorded in [OSBORN-IN-THE-MAKING-GALLERY.md](OSBORN-IN-THE-MAKING-GALLERY.md); start P1 only after Chris approves its exact publication scope and route contract.

## Actual photo intake

- The workspace ZIP `C:\workspace\OSBORN-RENOVATIONS-PHOTOS\01-original-archives\Pic round 2.zip` is 18,232,477 bytes; verified SHA-256 `85bc69118afc1cc54db9a348391b094db5d39167f65e8558ee187097bebaf09d`. ZIP CRC passed, 70 JPEG entries decoded. This is the local user-supplied file, not a claimed Library download.
- 119 combined source entries, 115 distinct original files, 4 exact aliases (F02/F01, F06/F05, F08/F07, F38/A07). All six archive hashes and all 119 referenced byte counts/digests checked; the original ZIPs and first-batch files are unchanged. Visually similar but distinct bytes preserved. Category counts are private image counts, not verified job counts: 46 kitchens, 38 bathrooms, 25 basement/lower-level candidates, 2 exteriors, 1 other interior, 3 unrelated nonportfolio photos. Grouping is provisional; no matching project or before/after inferred.
- Private collection updated: `02-sorted-photos/`, five `03-contact-sheets/F-round-two-*.png`, `photo-inventory.json`, `photo-inventory.csv`, `archive-inventory.json`, `README.md`, `05-round-two-review/round-two-review.json`, and `04-public-derivative-review/basement-{720,1440}.webp`, `homepage-exhibit-release-records.json`. Exactly 70 temporary staged photo copies were removed only after checking original/canonical hashes and containment; original source ZIPs and canonical originals were not deleted.
- F51 is used for the basement exhibit: full lower-level room, neutral walls, wood-look floor, recessed lighting, daylight and stair railing. Reviewed both source and output. 3:2 crop and truthful WebP conversion only, without alteration of work; no identifying address or person visible. Exact source provenance and Chris's authorization are recorded privately. No independent homeowner consent document or project story assumed.
- The homepage now displays real kitchen, bath and basement photography with the existing service links and captions. The 3D, service explorer, 17 verified services, independent Phase 6 intake, case-study publication gates, earlier photographs and approved texture/layout are preserved. The About portrait remains the only approved pending image slot. No gallery route, placeholder gallery, project record or work-page navigation added.
- 40,814 / 92,560 bytes for basement small/large. Combined three largest variants 270,018 bytes = 263.69 KiB, below the Chris-approved 300 KiB. 60/120 KiB per-image caps, 500/560 KiB initial media and existing initial JS and lazy 3D budgets remain. Browser checks prove actual initial-load deferral.

## Exact repo file changes

All paths are relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

**Created**
- `public/services/exhibits/basement-720.webp`, `public/services/exhibits/basement-1440.webp`: two approved derivatives.
- `docs/OSBORN-IN-THE-MAKING-GALLERY.md`: complete implementation supplement, design direction, private input location, data/release and route proposals, mobile and accessible filmstrip, performance targets, exact proposed paths and gate-by-gate P0-P6 plan.
- `docs/ROUND-TWO-PHOTO-INTAKE.md`: this handoff.

**Changed**
- `app/content/service-exhibits.ts`: select F51 derivatives; no invented project/caption claim.
- `config/service-exhibit-releases.ts`: build-only authorization and exact file SHA-256.
- `tests/unit/service-exhibits.test.tsx`, `tests/unit/check-exhibit-photos.test.ts`, `tests/build-output/static-output.test.ts`, `tests/e2e/service-exhibits.spec.ts`: now assert all three actual photos, budget, missing/withdrawn photos, the remaining About waiting slot, specific deferred requests and unchanged real links. The original no-JS, null, and project-selection tests remain.
- `docs/ASSET-REGISTER.md`, `docs/HOMEPAGE-EXHIBIT-PHOTOS.md`: new authorization/derivatives and historical cross-reference.
- `OSBORN-WEBSITE-BLUEPRINT.md`: v1.0.21, approved exhibition concept and conditional proposed route diagram/contract, P0-P6 sequence and D06a/status.
- `AGENTS.md`, `CLAUDE.md`: direct instructions for future builders to read and follow the exhibition supplement, keep existing gates and stop section-by-section.
- Ignored local scripts `.superpowers/sort-round-two-photos.py`, `.superpowers/export-basement-exhibit-photo.mjs` and refreshed test screenshots. No private source images or archive added to repo.

**Deleted from tracked repository:** none. No new dependency, route, schema, renderer, provider, Git mutation or deployment.

## Validation

| Command / evidence | Result |
| --- | --- |
| Local Python ZIP CRC/SHA-256/member verification, System.Drawing contact-sheet decoding, canonical record SHA-256 validation | Exit 0: all 70 second-round entries + all 119 inventory records matched; all six archives preserved, 115 canonical physical files. |
| `npm run verify` | Exit 0: lint, strict typecheck/typegen, 306/306 unit tests, optimized production build, 22/22 build-output tests. Existing npm proxy and Vite lazy-renderer size notices not suppressed; actual test budgets pass. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/homepage-exhibit-photos-browser.mjs` | Exit 0: 46/46 desktop Chromium and mobile WebKit tests; real image decoding, no initial exhibit requests, all three requested when approached, 320/390/768/1280px, real links, native keyboard, no-JS, opening and explorer regressions. |
| Visual inspection | 1440px desktop and 390px iPhone-emulated WebKit screenshots viewed; all three photos framed correctly, aligned on desktop and naturally stacked on mobile. |
| WebP metadata/container inspection | Six derivatives checked: no EXIF or XMP; encoder ICC color profile retained. |
| Blueprint and handoff readback; `git diff --check` | No unintended scope/paths, no whitespace failures. |

Physical iPhone Safari, Vercel preview, formal accessibility review, full Playwright suite and Phase 6 database/integration remain outstanding/separate. P1-P6 gallery implementation not started; exact route contract/publication scope and future gallery-media budget require Chris's approval. No project details, matching pair or independent homeowner consent inferred. Do not claim the gallery is live yet. P0 acceptance requested.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
