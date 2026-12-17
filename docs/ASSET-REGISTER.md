# Public website asset register

Register as of Phase 4 (checked 15 December 2026 against the shipped files; Phase 3 published no new asset; Phase 4 adds the Anatomy of a Build stills). An entry records an identified reference, not permission to publish. Store only public-approved assets in the website repository. Keep original consent/onboarding documents and private originals outside public source control.

| Asset or asset category | Source / purpose | Status | Production authorization required |
| --- | --- | --- | --- |
| The Anatomy of a Build.png | Saved concept reference; architectural scene and layering | Design reference only; not in repository | Do not ship concept image as website or present as actual completed work |
| Osborn Renovations: Built With Purpose.png | Saved concept reference; editorial and transformation treatment | Design reference only; not in repository | Do not ship concept image as website or present as actual completed work |
| Osborn wordmark and eagle emblem (company logo) | Contractor OS repo `docs/design/2026-12-08-locked-mockups/osborn-wordmark-navy.png` and `osborn-eagle-emblem.png` | **Approved** by Chris, 11 December 2026, as the actual company logo; chalk and graphite recolours approved for the public site. No vector version exists | See published assets below |
| Architectural scene geometry, materials and stills | Phase 4: procedural house in code (`app/anatomy/`), three.js 0.187.0 (MIT, approved by Chris 2026-12-15); no model files | **Created** (Phase 4); stills listed below | Shown only as an illustration, captioned as not an Osborn project |
| Web fonts | Phase 2 typography | **Approved** by Chris, 11 December 2026: Antonio and Hanken Grotesk via Fontsource 5.3.1, OFL-1.1 | See published assets below |
| Photo of John Osborn (About page) | To be supplied by John (questionnaire Q 4.8) | Not received; not in repository. The About page shows its slot as "Image coming soon" (the only placeholder allowed, Chris, 2026-12-16; listed by the build-output test) | Entry below with John's permission before publication; then set `ABOUT.portrait.photo` and remove its line from the pending-slots test |
| Actual Osborn project photos / before-after pairs | Phase 5 editorial portfolio (built 16 December 2026; publishes with the first project) | No approved publication assets recorded | Owner release and homeowner consent recorded privately (IDs in `app/content/project-releases.ts`); accurate caption and alt text; WebP under `public/work/<slug>/` with a row below per file (`public/work/<slug>/<file>`; the build refuses a photo without one); withdrawal: delete the entry, its release record and its files, rebuild |
| Contractor OS public projection | Optional Phase 7 interface | No verified app publication contract | Recorded consent and owner release for each public derivative; version and revocation |

## Published assets (Phase 2)

| Asset identifier | Source and owner | Approved revision / licence | Approval | Public file | Accessibility | Identifying-data review | Removal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Wordmark, chalk | Osborn Renovations logo (owner Osborn Renovations); derived from `osborn-wordmark-navy.png` by colour swap to #F0EFEB only, alpha unchanged, resized to 357 × 96 | Company logo, approved for recolour | Chris, 2026-12-11 | `app/assets/brand/wordmark-chalk.png` (hashed in build) | Alt "Osborn Renovations" when it is the home link | None in image | Delete the file and its imports; rebuild |
| Wordmark, graphite | As above, colour #242526 | As above | Chris, 2026-12-11 | `app/assets/brand/wordmark-graphite.png` (in the repository for light surfaces; not used by any Phase 2 page, so not in the build) | As above | None | As above |
| Favicon | Derived from `osborn-eagle-emblem.png`, resized to 32 × 32 | Company logo | Chris, 2026-12-11 | `public/favicon.png` | Decorative | None | Delete file and its `<link>` |
| Apple touch icon | Emblem resized to 150 × 150 on a #F0EFEB 180 × 180 square | Company logo | Chris, 2026-12-11 | `public/apple-touch-icon.png` | Decorative | None | As above |
| Granite texture (1800, 900 wide) | Generated for this project by Claude (procedural noise, no third-party imagery); owner Allen Code Co. for Osborn Renovations | Approved design asset; fingerprints in `app/styles/textures/manifest.json`; files carry a C2PA content-credentials block (accepted by Chris, 12 December 2026) | Chris, 2026-12-11 | `app/styles/textures/granite-1800.jpg`, `granite-900.jpg` | Decorative background | None | Replace in CSS, delete files and manifest entries |
| Concrete texture (1800, 900 wide) | As above | As above | Chris, 2026-12-11 | `app/styles/textures/concrete-1800.jpg`, `concrete-900.jpg` | Decorative background | None | As above |
| Antonio 700 (latin) | Fontsource `@fontsource/antonio` 5.3.1 | OFL-1.1 | Chris, 2026-12-11 | Self-hosted woff2, with the package's woff fallback, in build assets | — | — | Remove package and imports |
| Hanken Grotesk variable | Fontsource `@fontsource-variable/hanken-grotesk` 5.3.1 | OFL-1.1 | Chris, 2026-12-11 | Self-hosted woff2 (latin, latin-ext and vietnamese subsets) in build assets | — | — | Remove package and imports |

## Published assets (Phase 4)

| Asset identifier | Source and owner | Approved revision / licence | Approval | Public file | Accessibility | Identifying-data review | Removal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Anatomy of a Build stills (7 beats × 720 and 1440 px) | Rendered from this project's own procedural 3D house (`app/anatomy/`) by `npm run stills` (scripts/render-anatomy-stills.ts); owner Allen Code Co. for Osborn Renovations; no third-party imagery | Design asset; regenerate after any model change | Chris, 2026-12-15 (Phase 4 design and prototype) | `public/anatomy/<beat>-720.webp`, `<beat>-1440.webp` (transparent WebP, each ≤ 120 KiB, build-output tested); shown only when 3D is unavailable or declined, never in prerendered HTML | Alt "Illustration of the house: <stage>"; captioned "Illustration, not an Osborn project" | None (an illustration, not a real property) | Delete the files and `stillFor` in app/anatomy/stills.ts; rebuild |

Design references (not shipped): `docs/design/2026-12-11-phase-02-mockup/` holds the approved Phase 2 mockup and its images.

## Built, Not Decorated (16 December 2026)

| Asset identifier | Source and owner | Approved revision / licence | Approval | Public file | Accessibility | Identifying-data review | Removal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Service explorer schematic drawings | Allen Code Co. for Osborn Renovations; external geometry projected from the approved procedural house, interior marks from its framing, finishes and systems; no new photo or external asset | Code-generated illustrations only; not actual project or engineering drawings | Chris, 2026-12-16 (authorized Section 2 after Section 1) | Inline SVG from `app/components/services/ServicePlan.tsx` and `plan-geometry.ts`; no external file | Labelled schematic; associated real services and caption in HTML | No identifying data | Remove explorer and its drawing modules, rebuild |
| Kitchen, bathroom and basement service exhibits | Explicit released gallery photos or separately authorized homepage images selected through `app/content/service-exhibits.ts` | Kitchen, bathroom and basement authorized by Chris, 16 December 2026 | Gallery publication requires existing project release and consent checks; standalone exhibits require exact release-checked derivatives below | See entries below | Existing `ImageSlot` names its waiting state; supplied photo uses its approved alt text and caption | See identifying-data review below | Clear the corresponding selection and restore the pending-slot test entry before removing a project or photo; rebuild |
| Opening completed-house still | Allen Code Co. for Osborn Renovations; captured from the existing actual Anatomy scene at progress 6 by `app/anatomy/review-opening.ts` and `scripts/render-opening-stills.ts`; only the local capture hides ground, trees, lawn, path, driveway and stakes, retaining the attached porch, step and lamps. Original dusk light and colors intact. | Transparent WebP architectural illustration, not an actual Osborn project or construction drawing | Chris, 2026-12-16 (house-only color still and 560 KiB homepage budget approved) | `public/anatomy/opening-720.webp`, `public/anatomy/opening-1440.webp`, 18,744 and 36,022 bytes; used only by `OpeningSpecimen.tsx` | Descriptive alt text and visible illustration disclosure beside Anatomy link | No identifying data | Remove the opening image references and variants; rebuild. Regenerate via npm run build:review then node scripts/render-opening-stills.ts after changes to the model. |

`Built from the ground up.png` is the approved design conversation reference only (not shipped, and no depicted layout is a real project or approved engineering plan).

## Required record for a future published asset

Asset identifier, source and owner, approved revision, intended public route(s), clear license or consent reference, approval date and reviewer, public derivative filename, relevant accessibility description, identifying-data review, and removal/revocation instructions. Never expose a private consent artifact or personal data in a public register. Verify the actual source, not a filename alone. If authorization cannot be established, do not publish.

## Homepage photography amendment (16 December 2026)

Chris confirmed the owner supplied and cleared the photos for public and private use, and authorized the kitchen and bathroom homepage photographs. Separate private authorization records identify the exact sources and derivatives. These are standalone service exhibits, not project stories; no independent homeowner consent documentation, town or project narrative has been inferred. Existing portfolio publication requirements are unchanged. Only the WebP derivatives are published, not private source files or archives.

| Asset identifier | Source and owner | Approved revision / licence | Approval | Public file | Accessibility | Identifying-data review | Removal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Kitchen exhibit | Osborn-owned photograph, private intake ID E14 | 3:2 crop, 720 x 480 WebP | Chris, 2026-12-16; private authorization record | `public/services/exhibits/kitchen-720.webp` | Descriptive room alt and caption | No visible identifying information; no EXIF | Clear selection, corresponding build-only authorization, delete both variants, restore pending slot and rebuild |
| Kitchen exhibit large | Same source | 1440 x 960 WebP | Same | `public/services/exhibits/kitchen-1440.webp` | Same | Same | Same |
| Bathroom exhibit | Osborn-owned photograph, private intake ID C02 | 3:2 crop, 720 x 480 WebP | Chris, 2026-12-16; private authorization record | `public/services/exhibits/bathroom-720.webp` | Descriptive room alt and caption | Right mirror reflection obscured for privacy; no EXIF; fixtures unaltered | Clear selection, corresponding build-only authorization, delete both variants, restore pending slot and rebuild |
| Bathroom exhibit large | Same source | 1440 x 960 WebP | Same | `public/services/exhibits/bathroom-1440.webp` | Same | Same | Same |

The build checks exact derivative SHA-256 hashes via `config/service-exhibit-releases.ts`, the four asset-register paths and responsive selection. It refuses unregistered or extra files in the public exhibit directory. The 500/560 KiB initial-media gates remain; deferred exhibits have a separate 120 KiB per large image, 60 KiB per small image and a 200 KiB combined-largest cap for the original two photos with browser deferral checks. The subsequent basement amendment updates the combined cap to 300 KiB, as approved below.
## Basement exhibit amendment (16 December 2026)

Chris provided round two locally and approved the basement image and a 300 KiB combined-largest *deferred exhibit* allowance. The initial 500/560 KiB media and 3D budgets remain unchanged.

| Asset identifier | Source and owner | Approved revision / licence | Approval | Public file | Accessibility | Identifying-data review | Removal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Basement exhibit | Osborn-supplied photograph, private intake ID F51 | 3:2 crop, 720 x 480 WebP | Chris, 2026-12-16; private authorization record | `public/services/exhibits/basement-720.webp` | Descriptive room alt and caption | Reviewed full frame; no identifiable address/person, source EXIF or XMP | Clear the selection and build-only authorization, delete both variants, restore pending slot and rebuild |
| Basement exhibit large | Same source | 1440 x 960 WebP | Same | `public/services/exhibits/basement-1440.webp` | Same | Same | Same |

The third image is separately authorized for the homepage only. 40,814 bytes (720px) and 92,560 bytes (1440px); all three largest variants total 270,018 bytes (263.69 KiB). The individually tested 60/120 KiB caps are unchanged. No project story or case-study release is inferred.