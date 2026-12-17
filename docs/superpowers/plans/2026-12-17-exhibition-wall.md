# Osborn in the Making: 3D exhibition wall — implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** All of John's room photos on the approved 3D wall at /work, with the P3 viewer as the no-3D baseline, and a re-runnable path for each new section of photos he sends.

**Architecture:** One local source list feeds one re-runnable export. The export writes the three WebP sizes, the generated catalogue (`app/content/exhibition.ts`), the release digests (`config/exhibition-releases.ts`) and the asset-register rows. The existing fail-closed gate still checks every file. The wall is a lazily loaded three.js engine (`app/gallery/`), sharing the single three.js chunk with Anatomy. It is mounted over the prerendered P3 viewer only when the device can run it; otherwise the viewer is the page.

**Tech stack:** React 19.3.1, React Router 8.5.4, three 0.187.0 (approved), Python 3 + Pillow 12.3.0 on Claude's side for the export (local scratch tool, not a repo dependency, as P1's exporter was), Vitest, Playwright. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-17-exhibition-wall-design.md`. The approved prototype is the visual reference: claude.ai artifact "Osborn gallery prototype".

## Global constraints

- **Photos and permission:**
  - 102 photos: Kitchens 43, Bathrooms 33, Basements 25, Other work 1 (the living area). The inventory's 112 candidates included 8 repeats (6 lower-resolution resends, 2 identical copies), left out on 17 December 2026; the 2 brick ranch exteriors are not Osborn's work (Chris, 17 December 2026).
  - Exact duplicates appear once; equipment and tire photos are excluded.
  - No per-photo privacy review: John's handover is the permission (Chris, 17 December 2026).
- **Frame:** a 1px pewter `#B4B6B2` rule, a 3px steel `#565857` inset, graphite `#242526` padding, then the photo.
  - Line widths stay fixed in pixels at any size.
  - Ground: graphite with a fine grain.
  - Collections not in front fade toward `#2c2d2e`.
- **Sizes and caps:** three sizes per photo (320 thumb ≤20 KiB, 720 ≤60 KiB, large ≤1440 wide and ≤120 KiB), WebP of VP8X+ICCP+VP8 only, as the existing gate requires.
- **three.js loading:**
  - three.js loads lazily, never in the first download of any page.
  - Exactly one chunk contains three.js, within 250 KiB gzip (existing build-output test).
  - Draw only while something is moving, on screen and in a visible tab; release the WebGL context on leave; no main-thread freeze over 500 ms (the existing Anatomy rules, applied to the wall).
- **Page weight on gallery pages:** the first download counts the fonts, the textures and the featured photo's large file. Wall textures stream after first paint. This replaces counting every thumbnail (approved by Chris, 17 December 2026).
- **Fallback:** phones below the 3D breakpoint, no WebGL, `prefers-reduced-motion` and no JavaScript get the P3 viewer, restyled to the same frame and graphite ground.
- **Repo rules (unchanged):**
  - Every page `noindex`; copy in `app/content/`.
  - No error suppression or casts; surface tokens only in component CSS (frame colours come from tokens).
  - Complete files; stop after each section; Chris does Git.

## Review focus

1. **A new section arrives:** adding photos or a fifth collection to the source list and re-running the export must change only generated files, and the gate must pass. Test in Task 2.
2. **A weak phone or no WebGL:** the viewer shows immediately, with no blank canvas and no 3D download. Test in Task 5.
3. **Leaving /work while textures are still streaming:** no console errors, the context is released and no requests continue. Test in Task 5.
4. **A shared `?photo=` link for a photo in a non-first collection:** the wall opens on that collection with that photo flown forward. Test in Task 4.
5. **Keyboard-only and screen-reader use on the wall:** the same order, names and captions as the viewer, and Esc returns focus to the photo you opened. Test in Task 4.

---

## Section 1: photos and catalogue (stop for Chris)

### Task 1: Collections not tied to services

**Files:**
- Modify: `app/content/exhibition.ts` (type only, until Task 2 regenerates the data), `app/content/exhibition-routes.ts`, `config/check-exhibition-photos.ts`, `app/routes/work-gallery.tsx`, `app/components/work/PhotoExhibition.tsx`, `react-router.config.ts`
- Test: `tests/unit/exhibition.test.ts`, `tests/unit/check-exhibition-photos.test.ts`, `tests/unit/build-mode.test.ts`

**Interfaces:**
- `ExhibitionCategory` becomes `{ readonly slug: string; readonly name: string; readonly service: string | null; readonly featuredPhotoId: string; readonly photos: readonly ExhibitionPhoto[] }`.
- `exhibitionCategory(slug)` looks up by `slug`; `EXHIBITION_SLUGS` replaces `EXHIBITION_SERVICE_SLUGS`; `galleryPath(slug)`.
- The gate checks: `slug` is a kebab-case string, unique, and not a project slug; `service` is null or a published service; `name` is non-blank. The heading uses `name`. The service link renders only when `service` is set.

- [ ] Step 1: Failing unit tests.
  - A collection with `service: null` passes the gate and prerenders with no "Explore this service" link.
  - A collection whose slug duplicates another, or whose service isn't published, fails the gate.
  - Routes are `/work/gallery/<slug>`.
- [ ] Step 2: Run them. Expected: FAIL (the type has no `slug`/`name`).
- [ ] Step 3: Implement. The current three collections keep slugs `kitchens`, `bathrooms`, `basements` and names `Kitchens`, `Bathrooms`, `Basements` (decided: shorter than the service names, as in the approved prototype label).
- [ ] Step 4: `npm run verify`. Expected: exit 0.
- [ ] Step 5: Stop; list the files.

### Task 2: Re-runnable photo export and all 102 photos

**Files:**
- Create (local, gitignored, like P1's exporter):
  - `.superpowers/gallery/sources.json`: the source list, one entry per photo: `{ inventoryId, collection, publicId, label, caption, alt }`, plus a `collections` array `{ slug, name, service, featuredPhotoId }` in display order.
  - `.superpowers/gallery/export.py`: reads the private originals by inventory ID from `C:\workspace\OSBORN-RENOVATIONS-PHOTOS` (read-only) and writes the WebPs and generated files.
- Generated (committed): `public/work/gallery/<collection>/<publicId>-{thumb,720,<large>}.webp`, `app/content/exhibition.ts` (data), `config/exhibition-releases.ts`, and the gallery section of `docs/ASSET-REGISTER.md` (between two marker comments the export rewrites).
- Modify: `tests/unit/exhibition.test.ts` (pins become counts per collection, and the 4 collection slugs in order), `app/content/work.ts` (the `/work` description names the 4 collections).

**Export rules:**
- EXIF orientation applied; no crop, upscale or retouching.
- Large: long edge at most 1440 px, never wider than the original. Quality starts at 86 and steps down by 3 to 62 until under the cap; a large that still does not fit shrinks in 10% steps (staying over 720 px). WebP is written with the fixed sRGB ICC profile of the published files (`.superpowers/gallery/srgb.icc`) so the container is VP8X+ICCP+VP8.
- An original 720 px wide or less is published at its own size (Chris, 17 December 2026): thumb plus one `<width>` file (60 KiB cap, quality down to 50), which is both the display and the full photo, with no source set.
- Releases use `REL-2026-NNN` numbering, continuing after the highest existing one.
- Re-running with an unchanged source list produces byte-identical files.
- Captions, labels and alt text are written by Claude from what each photo visibly shows: no invented project names, places or dates. Chris approves the wording, under John's standing approval.

- [ ] Step 1: Failing test.
  - `exhibition.test.ts` pins `[43, 33, 25, 1]` photos for `kitchens`, `bathrooms`, `basements`, `other-work`.
  - Every `publicId` is unique.
  - Every collection has a featured photo.
- [ ] Step 2: Build `sources.json` by viewing every original (the 13 existing entries keep their ids and wording), then run the export.
- [ ] Step 3: `npm run verify`. Expected: exit 0, with the gate passing for all 295 files (91 photos × 3, 11 single-file photos × 2). Then review a contact sheet of every thumb (local), and fix any caption that doesn't match its photo.
- [ ] Step 4: Review focus 1. Add a throwaway sixth photo and a fifth collection to a copy of the source list in a temp folder. The export run into a temp output passes the gate checks in a unit test that points `exhibitionPhotoProblems` at that output. Removing one source entry fails until its files and release are gone (the existing withdrawal test, extended).
- [ ] Step 5: Stop for Chris: the photo count, a contact sheet of all 102 with captions, and the commands to re-run for a new section. **End of Section 1.**

## Section 2: the wall (stop for Chris)

### Task 3: Wall engine

**Files:**
- Create: `app/gallery/load.ts` (the only import of the wall engine), `app/gallery/engine.ts` (renderer, wall/filmstrip layouts, frame shader, hover/pick, hero flight), `app/gallery/layout.ts` (pure layout and selection maths), `app/gallery/capability.ts` (decides 3D or viewer)
- Test: `tests/unit/gallery-layout.test.ts`, `tests/unit/gallery-capability.test.ts`

**Interfaces:**
- `startWall(host: HTMLElement, options: { categories: readonly ExhibitionCategory[]; initialCollection: string; initialPhoto: string | null; reducedMotion: boolean; onFocusCollection(slug: string): void; onOpen(photoId: string | null): void }): { open(photoId: string): void; close(): void; setMode(mode: "wall" | "reel"): void; destroy(): void }`
- `wallLayout(categories, viewport): readonly TilePlacement[]`, with each placement `{ photoId: string; collection: string; x: number; y: number; w: number; h: number }`.
- `reelLayout(...)` has the same shape.
- `useWall(): boolean` is true only if WebGL2 is available, `!prefers-reduced-motion`, the viewport is at least 56em wide, `navigator.hardwareConcurrency >= 4`, and the device is not memory-constrained (`deviceMemory >= 4` when present).

- [ ] Step 1: Failing unit tests.
  - The layouts place every photo exactly once, grouped by collection in order, with no overlaps, and the band centres increase.
  - The reel has one row in curated order.
  - Selection: the collection nearest the offset; clamping at the ends.
  - Capability: each condition alone switches to the viewer.
- [ ] Step 2: Run them. Expected: FAIL.
- [ ] Step 3: Implement.
  - The engine follows the prototype's behaviour and shader.
  - It streams textures: the collection in front first, then neighbours, the thumb size on the wall and the large file only when a photo is open.
  - It draws only while changing (reuse `shouldRender` and `easeStep` from `app/anatomy/frame-policy.ts`).
  - `destroy()` releases the context and cancels pending loads.
- [ ] Step 4: `npm run verify`. Expected: exit 0, and the build-output test still finds exactly one three.js chunk within 250 KiB.
- [ ] Step 5: Stop; list the files.

### Task 4: Mount on /work and collection pages

**Files:**
- Modify: `app/components/work/PhotoExhibition.tsx` + CSS (graphite ground, frame tokens, wall host, label, Wall/Filmstrip toggle, caption card), `app/routes/work.tsx`, `app/routes/work-gallery.tsx`, `app/content/work.ts` (copy: "Wall", "Filmstrip", the label format)
- Test: `tests/e2e/exhibition-wall.spec.ts` (new), plus updates to the two existing gallery specs for the fallback paths

**Behaviour:**
- After hydration, if `useWall()` is true, lazily load the engine into a fixed host over the page and hide the viewer visually (it stays in the document as the accessible list).
- The big label is real DOM text, so screen readers and tests read it.
- Opening a photo writes `?photo=<id>` (replace), and the URL opens the wall on that photo.
- The keyboard moves through photos in viewer order; Enter opens; Esc closes and returns focus.
- Leaving the route calls `destroy()`.

- [ ] Step 1: Failing e2e (desktop Chromium; WebGL available).
  - The wall canvas mounts and the label reads "KITCHENS".
  - Scrolling changes the label to "BATHROOMS".
  - Clicking a photo opens it, `?photo` is set and the caption card shows it; Esc closes and focus returns.
  - The Filmstrip toggle works.
  - `/work/gallery/basements?photo=<id>` opens on that photo (Review focus 4).
  - The keyboard path (Review focus 5).
  - Mobile WebKit at 390px gets the viewer and no canvas.
- [ ] Step 2: Chris runs it. Expected: FAIL (no wall yet). Claude runs lint and typecheck on the spec.
- [ ] Step 3: Implement.
- [ ] Step 4: Claude runs `npm run verify`; Chris runs the new spec and both gallery specs: green.
- [ ] Step 5: Stop; list the files.

### Task 5: Performance and fallback guarantees

**Files:**
- Modify: `tests/build-output/static-output.test.ts` (the new page-weight rule for gallery pages: first download = fonts + textures + the featured large file; no wall texture or three.js in the first download)
- Test: `tests/e2e/exhibition-wall.spec.ts`

- [ ] Step 1: Failing tests.
  - With reduced motion, or with WebGL disabled via an init script, there's no canvas, no three.js chunk is requested and the viewer is shown (Review focus 2).
  - Navigating away mid-stream gives no console error, 0 live WebGL contexts and no further gallery requests (Review focus 3).
  - Main-thread blocking during wall start stays under 500 ms (the Anatomy e2e pattern).
- [ ] Step 2: Make them pass.
- [ ] Step 3: `npm run verify`; Chris runs the full `npm run test:e2e` and looks on desktop and phone. **End of Section 2.**

## Section 3: review and records (stop for Chris)

### Task 6: Independent review, records

**Files:**
- Modify: `CLAUDE.md` and `AGENTS.md`:
  - The layout adds `app/gallery/` and the export steps.
  - The Anatomy rule "three.js loads only through `app/anatomy/load.ts`" becomes "only through `app/anatomy/load.ts` and `app/gallery/load.ts`".
  - How to add a new section of photos.
- Also modify: `OSBORN-WEBSITE-BLUEPRINT.md` (§15, §16), `docs/OSBORN-IN-THE-MAKING-GALLERY.md`, `docs/EXHIBITION-P1-CATALOG.md` (superseded note).

- [ ] Step 1: Run an independent code review of Sections 1–2 against the spec; fix every finding test-first; `npm run verify`.
- [ ] Step 2: Chris runs the full e2e suite and does the device check; record the results as reported.
- [ ] Step 3: Update the records; stop for Chris.
