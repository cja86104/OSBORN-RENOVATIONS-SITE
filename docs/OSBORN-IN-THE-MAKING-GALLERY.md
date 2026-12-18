# Osborn in the Making — photographic exhibition
**Design and implementation authority supplement | 16 December 2026 | Allen Code Co.**

Status (blueprint v1.0.22): Chris accepted P0 and explicitly authorized P1, including standalone gallery publication scope and the /work + /work/gallery/<service> contract. P1 built 13 curated photographs and 39 derivatives; see docs/EXHIBITION-P1-CATALOG.md. Chris authorized P2 on 16 December 2026 and directed building on the committed gallery (commit c8d76e7): the 39 derivatives are in public/work/gallery/ and /work plus /work/gallery/<service> are in the production build. P2 was accepted by Chris on 16 December 2026: gate review, independent code review (7 minor findings, all fixed) and local gates done; tests/e2e/exhibition.spec.ts replaced the P1-only staging spec; Chris's Playwright run was clean and he reviewed the gallery on desktop and mobile, including the live Vercel deployment. P3 (interactive filmstrip) is next. Stop at each named section.

**Update (17 December 2026):** P3's viewer was built and its browser runs went green; Chris then replaced its plain look with the approved 3D exhibition wall (design docs/superpowers/specs/2026-12-17-exhibition-wall-design.md, plan docs/superpowers/plans/2026-12-17-exhibition-wall.md). Where this supplement and the wall design differ, the wall design wins: all of John's photos (102, four collections not tied to services, Other work included), no per-photo privacy review (John's handover is the permission), small originals shown at true size, gallery first download = fonts, textures and the featured photo (thumbnails lazy). Scrolling over the wall sweeps it, which Chris approved; the wall hands the wheel back to the page at either end so it never traps scrolling, and the viewer (this supplement's P3 behaviour) remains the page for phones, reduced motion, no WebGL and no JavaScript. How to add a section of photos: CLAUDE.md "Adding photos to the gallery". The gallery approval does not authorize case-study publication or deployment.

Read `OSBORN-WEBSITE-BLUEPRINT.md` and `AGENTS.md` / `CLAUDE.md` first. This supplement is the creative/functional brief for the gallery, not a substitute for the canonical blueprint. If a later decision conflicts, read the actual source and ask Chris; do not resolve by guessing.

## 1. Purpose and non-negotiable creative direction

**The Anatomy of a Build demonstrates how Osborn builds. Osborn in the Making demonstrates the quality of the actual work.**

Build a curated architectural photography exhibition, not a stock contractor gallery, generic masonry grid, marketing slideshow, cloned admin dashboard, or decorative page of dozens of identical cards. The visitor actively explores the real work, going from room-scale evidence to close details and, only when verified, genuine transformation stories.

- Full-color authentic Osborn photography is the visual focus. Mount photos in the existing steel/concrete/graphite/paper materials: architectural frames, restrained border/corner linework, strong Antonio typography, Hanken Grotesk body. No additional color palette, third-party font, canvas, 3D renderer, stock or generated project imagery.
- Present one large primary photograph with smaller selectable contact-sheet images. The photographs, not ornamental animation or labels, do the storytelling. Caption visible features in plain language. A title may say what the photo shows, not invent project names, towns, completion dates or customer claims.
- Category selection, filmstrip selection and before/after comparison are intentional visitor actions. Never autoplay, advance on idle, hijack page scroll, require a hover, or lock content until animation finishes.
- The experience must still communicate actual workmanship if 3D is disabled, JavaScript is unavailable, motion is reduced, or the network is slow.
- Keep all accepted homepage sections, 17 verified services, mobile Anatomy reading position, existing portfolio checks, navigation, footer and independent intake intact. Do not copy Contractor OS, commission an integration, add dependencies or touch database/schema/Git/deployment.

## 2. Source collection and current truth

Private collection (not a public repo directory): `C:\workspace\OSBORN-RENOVATIONS-PHOTOS`. If the builder is on another machine, ask Chris for the collection or an authorized transfer; do not re-create missing photos. Never add the originals or private inventories to Git or public/.

| Private path relative to collection | Purpose |
| --- | --- |
| `01-original-archives/` | Six supplied ZIPs, unchanged, including round two |
| `02-sorted-photos/` | 115 distinct original JPEG byte sequences, grouped by visible subject |
| `03-contact-sheets/` | Five first-round sheets, the homepage candidate sheet and five round-two F-series sheets |
| `photo-inventory.json` / `photo-inventory.csv` | 119 archive-member entries; stable IDs, visual category, original filename, hash, aliases and review notes |
| `archive-inventory.json` | Local archive SHA-256, byte count, provenance |
| `04-public-derivative-review/` | Reviewed outputs for selected exhibits |
| `homepage-exhibit-release-records.json` | Private records of Chris's actual public-use authorization and exact chosen exhibit variants |

As of P0, categorized physical originals: 46 kitchen, 38 bathroom, 25 basement/lower-level candidates, 2 exterior, 1 other interior, 3 nonportfolio equipment/tire files. The numbers describe private files, **not** the number of jobs, completed projects, or public images. Four exact aliases resolve to existing canonical files; repeated visually similar files with different bytes remain for human review. F-series = round two. Do not infer projects or match before/after solely from archive order, filenames, dates, visual similarity, or the fact photos show the same material. Verify with John/Chris.

Current selected homepage evidence: E14 kitchen, C02 bathroom (privacy-blurred mirror reflection), F51 basement (daylit room/stair railing). These are separate homepage authorizations, not published case studies. The new round-two collection includes more finished basements, complete-room kitchens, bath views and possible detail/sequence material. The exterior and equipment photographs are not automatically evidence of a particular service. Choose only clear, approved work; keep ambiguous subjects and personal items private. Never publish a tire or equipment snapshot as a home renovation.

Owner cleared the supplied photographs for public/private use per Chris. This does not override the existing asset-level final review, privacy safeguards, publication-scope authorization or distinct project-specific homeowner consent and story gates. No independent written homeowner release or full project data has been verified. Do not claim that every private source is production-ready.

## 3. Visitor experience and placement

### Homepage: a restrained editorial preview

Keep the established narrative order:

```
House opening → Anatomy of a Build → Service explorer
→ Every Detail. Every Trade. (kitchen, bath, basement)
→ Osborn in the Making (curated photo exhibition preview)
→ Construction timeline → owner/contact closing
```

Use the existing `InTheMaking` chapter location in `app/routes/home.tsx`; do not place another gallery over Anatomy or replace the service exhibit photos. When the exhibition is release-ready, replace the generic three-project-grid presentation with one distinctive editorial preview. Heading **Osborn in the Making**, concise verified introduction, one large focal image from the authorized catalog (ideally not the identical room image just shown above), a small selection of real photo previews and a prominent **Explore our work** link to the actual published exhibition. Do not activate the link before its route exists. Lead with a strong complete room; detail photos create visual contrast, not more generic copy. If no exhibition or case study is release-ready, preserve the current honest conditional omission.

### Full exhibition (recommended reuse of `/work`)

One architectural viewing area, not a stack of repetitive gallery tiles.

```
DESKTOP (>=56em — adapt actual content width)
  OUR WORK / OSBORN IN THE MAKING
  [Kitchens] [Bathrooms] [Basements] [only other verified categories]
  ┌────────────────────────────────┬─────────────────────┐
  │                                │ Descriptive heading │
  │         selected photo         │ Caption / visible    │
  │         large mount            │ workmanship details │
  │                                │ Actual service link │
  └────────────────────────────────┴─────────────────────┘
      [Previous]  photo x of n  [Next]
      [thumb] [thumb] [thumb] [thumb] [thumb] → bounded contact sheet
      Real project stories / transformations (only if approved)
```

- A visitor selects a service category, sees a different curated sequence, and understands what is selected from a text label and visible selection indicator.
- Choose one actual featured photo per category, followed by breadth: room overview, different angle, then meaningful finish/fixture detail. A cropped detail from the same source is allowed if honest and labeled as a crop. No pseudo-project labels. Captions distinguish photos; avoid repeating service headings and boilerplate.
- Add an explicit Previous/Next and a small filmstrip of photographs to select. Selection updates image, caption, count and links from one state. Show count only as useful navigation, not ornamental numbers. Keep primary image aspect stable while switching; preserve full view and differing portrait frames with a neutral letterbox where necessary. No stretching or cutting off the workmanship.
- An optional native open-full-photo link must use the reviewed large derivative, never the private original. No inaccessible custom modal required. If later adding fullscreen, a real accessible dialog with focus management, Escape and return focus needs separate acceptance.
- Service links point to verified `/services#<slug>` targets. Only include an estimate link if its route is actually published; otherwise use the existing verified contact action. Project links appear only for valid published case studies.
- If an authorized photo fails to load, display its caption and a truthful retry/native link or leave other photos usable; do not invent replacement images. Never label a broken image as still awaiting a photo.

### Mobile: purpose-built composition

At 320/390/430 CSS px, stack title/category navigation, large image, caption and accessible previous/next controls, then a horizontally scrollable contact sheet. No sticky giant photo or fixed heights that obscure text; the gallery is independent of the bottom-pinned 3D stage. Native touch scrolling/safe areas, easy single-thumb use. In narrow landscape, fit the large photo and controls without clipping; browser zoom and pinch still work.

- Category links and controls have a 44px minimum target, visible focus, no horizontal *page* overflow, and no content behind fixed controls.
- Keep swipe optional: the native strip scrolls horizontally and the buttons always work; no full-page touch interception. If adding direct swipe selection, require intentional horizontal movement, preserve vertical scrolling and never trap gestures.
- Reduced motion eliminates nonessential transforms/transitions; no video, animated loading screen or perpetual effects. Touch, keyboards, no-JS and GPU-unavailable users see the same allowed photos.

## 4. Approved route and data contracts (P1 contract; P2 activation)

Current actual files: `app/content/projects.ts` has `PROJECTS=[]`; `app/routes.ts` and `app/site-routes.ts` gate /work on real released projects via `workPaths`. `app/routes/work.tsx` renders `WorkGrid`; `app/components/work/InTheMaking.tsx` omits itself when projects are empty. `app/content/project-releases.ts` and `config/check-photos.ts` enforce independent project publication, and `config/check-exhibit-photos.ts` checks exact homepage-only derivatives. Do not weaken any gate.

P2 shall permit the public `/work` index when at least one standalone exhibition category contains separately release-checked gallery photographs OR at least one previously valid published project exists. Category links use prerendered `/work/gallery/<verified-service-slug>` destinations; routes for only nonempty authorized categories. This enables direct links, history/back, SSR and no-JS navigation, with React Router retaining the common photographic stage when navigating. Keep `/work/<project-slug>` exactly as its existing explicit case study route; never create a case study from a photo group. Use exact known paths in the real prerender registry; do not introduce catch-all service routes or build-only review routes in production. The `gallery` segment is reserved from project slugs by P1. Chris approved route eligibility expansion and standalone gallery-publication scope. P2 tests must prove non-conflicting registry and real 404s; until P2 activation, /work remains unpublished with PROJECTS empty.

### Public projection shape (proposed, TypeScript, not a database schema)

| Entity | Required fields / constraints |
| --- | --- |
| Exhibition photograph | Stable public slug (not private file ID/storage name); verified service slug; `Photo` (src, srcSet, width, height, alt); responsive thumbnail sources/dimensions; truthful caption; stable editorial order; optional valid published project slug ONLY for a separately approved case study |
| Exhibition category | Known service slug from `SERVICES`; heading derived from verified service name; one explicitly chosen featured photo ID; ordered, unique ID list; all entries belong to category; a category with no released images is omitted |
| Published gallery | Nonempty categories and unique referenced photos only. No names, addresses, dates, private storage links, raw EXIF, private original file paths, cost, project guesses, or release record IDs in browser data |
| Build-only release | Exact gallery scope, opaque private authorization references, reviewed variant SHA-256 by path, asset-register row per variant; no personal content in repo. Gallery approval must cover the gallery destination, not merely an earlier homepage mount |
| Comparison | Existing validated `Project.comparison` only (or explicitly approved, independently verified comparison contract in P5). Genuine matched before/after pair; no synthetic interpolation, arbitrary adjacent photos called before/after or generated renovations |

Use existing `Photo` and `ImageSlot` when appropriate; the viewer needs orientation-aware sizing rather than forcing the existing exhibit crop. Keep public manifest and build-only release file separate, as for homepage exhibits. Proposed gallery derivatives under `public/work/gallery/<service-slug>/<public-image-id>-{thumb,720,1440}.webp`, after checking whether the selected source resolution supports those sizes; use honest smaller maximums when source lacks detail, no artificial enhancement. Do not copy all originals into public/. Existing public work and homepage derivative directories and rules remain independent. If reuse of an already release-checked derivative is approved, document each allowed scope and reference; do not remove a file while another approved surface uses it.

### Publication / withdrawal checklist

1. Identify a real candidate by private inventory ID; check actual source SHA-256 and visual content, group cautiously.
2. Confirm appropriate service subject and public use scope with Chris. Keep provenance and the actual authorization privately (no invented release record or claim of independent homeowner permission).
3. Inspect all intended public variants at native resolution: faces, mirror/glass reflections, address plates, car plates, paperwork, photos on walls, outside landscapes, exact location clues, original metadata. Redact sensitive content or exclude photo; no retouching workmanship or creating fictional detail.
4. Export WebP variants from preserved original using installed, approved tooling (browser canvas from Playwright is already used on the homepage); retain natural color, aspect and source truth. Verify decoding, dimensions, size, no EXIF/GPS/XMP, and exact hash. Register files, approval and removal procedure in `docs/ASSET-REGISTER.md`.
5. Build validates every reference, known category, unique IDs, valid feature, allowed relative public roots and exact derivative SHA-256, accessible alt/caption, existence, expected metadata and no unregistered extra files. A mismatch stops the build; no path traversal, aliases, external sources or unexpected folder content.
6. On withdrawal clear every reference and respective authorization (for a whole category also its slug in `app/content/exhibition-routes.ts` and the collection names in `WORK_PAGE.galleryDescription`, `app/content/work.ts`), remove derivatives not used by another approved surface, recompute category eligibility/route/nav, rebuild and verify removal from static output and controlled caches/CDN through the existing authorized release procedure. Keep originals/private evidence outside public code. Existing homeowner-consent and portfolio data gates remain intact.

## 5. Interaction, accessibility and static fallback

- Single state = active authorized category (route) and active photo ID within it. Category changes select its explicit featured photo; back/forward navigation is meaningful. Preserve coherent selection on repeated taps; no request race or animation queue. Next/previous traverse the curated order, disable appropriately at ends (or clearly declared wrap behavior if approved). Never silently rotate.
- Native category navigation links must be usable without JS. On each prerendered category page provide actual first image and meaningful thumbnail links to approved full derivatives with captions. Enhanced filmstrip can intercept only normal clicks to change the featured state; preserve open-in-new-tab/native behavior without JS. JS Previous/Next controls only appear when functional. All content available without hover; native page scroll and browser history work. Avoid a JS-only modal to see any photo.
- Give thumbnail controls specific accessible names (photo subject plus position), current indication via aria-current or aria-pressed appropriate to native semantics; adjacent captions and selection text. Use modest polite announcement of changed image without stealing focus. Keyboard Tab and Enter/Space, visible focus, clear arrow-key handling only within the filmstrip (no intercepting native page scroll). Avoid ARIA tabs for actual route links.
- Content remains readable with image failures, color-vision differences, reduced motion and 200% text zoom. Photo alt describes visible content rather than duplicate prose. No invented counts or simulated movement.
- The before/after comparison is independent and appears only if there is an actual matching pair with authorization and confirmed before/after meaning; use the already-tested `BeforeAfter` component, labels, keyboard slider and non-drag reading fallback. The named start-to-finish bath has candidate sequence material, not an automatic verified matched pair. Do not compare unrelated rooms or claim an exact chronology without confirmation.

## 6. Performance and validation contract

Preserve locked initial JavaScript (200 KiB gzip), initial fonts/images (500 KiB route, homepage 560 KiB inclusive of opening), existing lazy 3D (250 KiB gzip) and the approved homepage service exhibits (60 KiB-small / 120 KiB-large, 300 KiB combined largest). No blanket exclusions to pass tests. Existing asset size gates stay; add tests covering actual network behavior for new gallery independently.

P1 implemented these gallery-specific limits: small thumbnails <=20 KiB each; 720px variants <=60 KiB; 1440px variants <=120 KiB, adjust only with permission and measured quality. Load one main responsive photo and bounded initial filmstrip (prefer 4–6 thumbnail images, lazy when offscreen); no full-size image requests for unselected photos. Do not preload the entire collection, duplicate transfers, embed base64/gallery assets in JS, or load a new renderer. Responsive `sizes`, reserved dimensions and appropriate fetch priority for visible photos; preserve original portrait orientation. Use lazy loading for below-fold photos and galleries, but **count visible route photos in initial media**. Home preview is below-fold; if requesting a separate deferred budget or increasing critical assets, present actual measurements to Chris rather than silently weakening a check. No autoplay or persistent timers. Test both initial page-load requests and selection requests; Safari emulator and real device separately.

Validation by section: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:build` (`npm run verify` runs all four); actual production render, targeted Playwright desktop Chromium and mobile WebKit; full suite before accepting the exhibition, privacy/withdrawal and failure cases; physical iPhone Safari and Vercel preview under Chris's release authority. Check 320/390/768/1280px, short landscape, keyboard-only and no-JS, native scrolling, rapid switching, image decoding, no broken/extra requests, no leaks or private metadata; capture desktop and mobile render for manual review. No claim of physical or formal accessibility results from emulation.

## 7. Section-by-section build order and exact proposed files

| Section | Work and proposed implementation paths | Exit gate |
| --- | --- | --- |
| **P0 — intake, basement and handoff** | Private inventory and six archives; reviewed F51 homepage variants; existing `app/content/service-exhibits.ts`, `config/service-exhibit-releases.ts`, `docs/ASSET-REGISTER.md`, existing test suites; this plan | Exact hashes and originals preserved, all three real exhibits, verified media budgets, no gallery route/code changes. Request Chris's acceptance. |
| **P1 — release-ready photo catalog and contract** | Chris explicitly approves scope/route contract. Plan initial curated categories with real authorized sources; `app/content/exhibition.ts`, `config/exhibition-releases.ts`, `config/check-exhibition-photos.ts`, new `tests/unit/exhibition.test.ts`, `tests/unit/check-exhibition-photos.test.ts`, register; `react-router.config.ts` validates; reviewed derivatives only. No public route until P2 complete. | Actual released photos, not fixtures; fail-closed negative/withdrawal tests. No stale/unreferenced gallery derivatives in public build. If necessary, use a private staging directory until activation; production must not expose incomplete gallery. |
| **P2 — photographic exhibition surface and routes** | `app/routes/work.tsx`, planned `app/routes/work-gallery.tsx`, `app/site-routes.ts`, `app/routes.ts`, actual nav registry/callers, `app/content/work.ts`, `app/components/work/PhotoExhibition.tsx` + CSS Module/generated types; preserve `WorkGrid`, project pages and independent case-study checks; real native category links and fallback; build-output/route tests | Correct direct route loads, genuine categories only; correct 404s, no case studies from gallery; no empty categories; existing /work hidden if no approved content; render visually reviewed. |
| **P3 — interactive filmstrip** | `app/components/work/PhotoExhibition.tsx`, planned `PhotoFilmstrip.tsx`/CSS; pure selection functions if needed, new `tests/e2e/photo-exhibition.spec.ts`, unit rendering/state tests | Real user-driven selection, source/caption sync, keyboard/touch/no-JS, image errors, reduced motion, no scroll trap, no bulk high-resolution downloads; stable layout. |
| **P4 — homepage preview and service links** | `app/components/work/InTheMaking.tsx` / CSS, `app/routes/home.tsx`, `app/content/home.ts`, relevant service index links where useful; update section order and size/build/e2e tests | Homepage chapter in correct order, genuinely linked, responsive and deferred; accepted 3D scene, all three exhibits, service destinations and contact/portal rules preserved. No extra gallery load on initial homepage. |
| **P5 — genuine transformation stories** | Use actual approved `app/content/projects.ts`, `project-releases.ts`, `ProjectPage` and `BeforeAfter` only when Chris obtains verified story, location and independent releases/pair confirmation. Review pair with John; add actual public files and register. | Both images represent same verified space and clear stage meaning; comparison keyboard/touch and no-JS usable; withdraw removes all references. If missing, no comparison and no fabricated project; document as not ready. |
| **P6 — hardening and handoff** | Full regression and visual review; network and accessibility evidence, withdrawal test, updated blueprint, asset register, documentation and runbook. | Real mobile & desktop results (physical separate), build and gate evidence, no open defects, acceptance requested. Deployment is separate and controlled by Chris. |

All paths proposed except existing files explicitly identified. Read the implementation first, keep changes surgical and consolidate rather than duplicate modules if the actual code warrants it. No new package, generated demo, fake gallery item, unapproved build mode or state mirroring private data. Every change must pass review, lint/typecheck, tests and optimized production checks before acceptance. Commit/push/deploy only by Chris.

**Next builder instruction:** read this document, master blueprint, repo instructions and P1 handoff (docs/EXHIBITION-P1-CATALOG.md). Confirm actual working tree and release gate. Chris authorized P2 on 16 December 2026; the registered derivatives are already in public/work/gallery and the gate reads public/. P2 was accepted by Chris on 16 December 2026 (Playwright clean; desktop and mobile review, including the live Vercel deployment). P3 was built and then restyled as the 3D exhibition wall (see the 17 December update above). Do not invent job names or publish photos that are not John's work.

**Full-photo correction (18 December 2026, Chris):** The wall and viewer open full photographs in an accessible native dialog, keeping the original released derivative link for no-script and modified clicks. Explicit Close photograph and Escape return to the active gallery selection. See docs/GALLERY-FULL-PHOTO-CORRECTION.md; no publication or case-study authorization changes.
