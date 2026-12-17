# Osborn in the Making P3: interactive filmstrip — implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Each gallery collection page becomes a viewer: strip selection and Previous/Next change one shared photo state, mirrored in `?photo=<id>`, with the P2 native-link page as the no-JS baseline.

**Architecture:** Pure selection functions in `app/components/work/filmstrip.ts` (unit-tested like `comparison.ts`). `PhotoExhibition.tsx` keeps rendering the prerendered featured photo; after hydration (`useSyncExternalStore(subscribeNever, () => true, () => false)`, the `AnatomySection` pattern) it reads `?photo`, shows the JS-only controls and swaps the displayed photo only after the requested one decodes. The URL is the single source of the requested photo; `setSearchParams(next, { replace: true, preventScrollReset: true })` writes it.

**Tech stack:** React 19.3.1, React Router 8.5.4 (`useSearchParams`), CSS Modules with `npm run css-types`, Vitest (node, `renderToString` + `createRoutesStub`), Playwright 1.66.0. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-16-p3-interactive-filmstrip-design.md` (read with `docs/OSBORN-IN-THE-MAKING-GALLERY.md` §3, §5, §6).

## Global constraints

- Hard rules in CLAUDE.md: no `@ts-ignore`, `as any`, unsafe casts, `eslint-disable`; no fake data; complete files; surface tokens only (no `var(--color-…)` in component CSS); 44px targets; visible focus; reduced motion has no transforms or transitions.
- Copy lives in `app/content/work.ts` (`GALLERY`).
- No new packages. No change to routes, `config/check-exhibition-photos.ts`, release records, the homepage or the case-study rules.
- Initial media per gallery page ≤ 500 KiB (existing build-output test); selection requests only the selected photo's display derivative (720 or large via `srcSet`).
- Prerendered HTML must equal the first client render (no hydration mismatch; the e2e fixture fails on console errors).
- Address: `?photo=<id>` with `replace`; the featured photo has no parameter; unknown or missing → featured.
- Previous/Next stop at the ends; no wrap, autoplay, swipe or new animation.
- Git: Chris commits. Builders do not commit; each "Commit" step below is "stop and list files for Chris".

## Review focus

1. **Shared link to a non-featured photo:** after hydration it shows that photo, with count, caption and strip marker matching, and no console error. Test in Task 3.
2. **Rapid Next presses or strip taps:** the last choice wins, and the text never describes one photo while the mount shows another once settled. Test in Task 3.
3. **Phone, strip below the photo:** tapping a strip item brings the large photo into view if it is wholly off-screen, otherwise no scroll. Test in Task 3.
4. **Ctrl/Cmd-click or middle-click on a strip item:** opens the large file natively and does not change the selection. Test in Task 3 (desktop only).
5. **The selected photo fails to load:** its label and caption, "Try again" and the full-photo link appear; Try again recovers; other photos still select. Test in Task 3.

---

### Task 1: Selection functions and gallery copy

**Files:**
- Create: `app/components/work/filmstrip.ts`
- Modify: `app/content/work.ts`
- Test: `tests/unit/filmstrip.test.ts`

**Interfaces:**
- Produces:
  - `resolvePhoto(category: ExhibitionCategory, requested: string | null): ExhibitionPhoto` returns the requested photo if it belongs to the collection, else the featured one.
  - `neighbourId(category: ExhibitionCategory, id: string, step: -1 | 1): string | null` returns `null` at the ends and for an unknown id.
  - `photoPosition(category: ExhibitionCategory, id: string): { readonly index: number; readonly total: number }` is 1-based and returns index 0 for an unknown id.
  - `stripFocusTarget(key: string, index: number, total: number): number | null` gives the 0-based target for ArrowLeft/ArrowRight (clamped, no wrap), Home and End, and `null` for any other key.
  - `isPlainPrimaryClick(event: { readonly button: number; readonly metaKey: boolean; readonly ctrlKey: boolean; readonly shiftKey: boolean; readonly altKey: boolean }): boolean`
  - `photoSearch(current: URLSearchParams, category: ExhibitionCategory, id: string): URLSearchParams` returns a copy; deletes `photo` for the featured id and sets it otherwise; other parameters are kept.
  - `GALLERY` gains `previous: "Previous"`, `next: "Next"`, `tryAgain: "Try again"`, `photoFailed: "This photograph didn't load."`, and `moreViews` becomes `"Photos in this collection"` (the strip now includes the current photo; this wording is the builder's call, flagged for Chris). Add `galleryPosition(index: number, total: number): string` returning `` `Photo ${index} of ${total}` ``.

- [ ] **Step 1: Write the failing tests** in `tests/unit/filmstrip.test.ts`, using the real `EXHIBITION` (bathrooms: 5 photos, featured `freestanding-tub`):
  - `resolvePhoto(bathrooms, null).id === "freestanding-tub"`; `resolvePhoto(bathrooms, "mosaic-niche").id === "mosaic-niche"`; `resolvePhoto(bathrooms, "blue-island")` (another collection's photo) and `"../x"` return the featured photo.
  - `neighbourId(bathrooms, first, -1) === null`; `neighbourId(bathrooms, last, 1) === null`; for a middle photo it returns the adjacent ids in curated order; an unknown id returns `null`.
  - `photoPosition(bathrooms, second id)` equals `{ index: 2, total: 5 }`.
  - `stripFocusTarget("ArrowRight", 4, 5) === 4`, `("ArrowLeft", 0, 5) === 0`, `("Home", 3, 5) === 0`, `("End", 0, 5) === 4`, `("ArrowDown", 1, 5) === null`, `("Enter", 1, 5) === null`.
  - `isPlainPrimaryClick` is true only for button 0 with no modifiers; false for button 1 and for each of meta, ctrl, shift and alt.
  - `photoSearch(new URLSearchParams("utm=1"), bathrooms, "mosaic-niche").toString() === "utm=1&photo=mosaic-niche"`; selecting the featured photo from `"photo=mosaic-niche"` gives `""`.
  - `galleryPosition(2, 5) === "Photo 2 of 5"`.
- [ ] **Step 2:** `npx vitest run --project unit tests/unit/filmstrip.test.ts`. Expected: FAIL (module not found).
- [ ] **Step 3:** Implement the functions in `filmstrip.ts` (pure; no React or DOM imports) and the copy in `work.ts`.
- [ ] **Step 4:** Run the same command. Expected: PASS. Then `npm run lint` and `npm run typecheck`, both exit 0.
- [ ] **Step 5:** Stop and list the files for Chris (no commit).

### Task 2: Prerendered strip (no-JS baseline)

**Files:**
- Modify: `app/components/work/PhotoExhibition.tsx`, `PhotoExhibition.module.css` (+ `npm run css-types`)
- Modify: `tests/build-output/static-output.test.ts`, `tests/e2e/exhibition.spec.ts`
- Test: `tests/unit/photo-exhibition.test.tsx` (new)

**Interfaces:**
- Consumes: `photoPosition`, `GALLERY`, `galleryPosition` (Task 1).
- Produces: strip items carry `data-photo-id={id}`. The mount has `data-displayed-photo={id}` (rename of `data-featured-photo` on the figure). The live region is `role="status"`. The Previous/Next container is `data-viewer-controls`, rendered only when scripted.

- [ ] **Step 1: Write failing tests.**
  - **Unit** (`renderToString` through `createRoutesStub`, path `/work/gallery/bathrooms`): the strip has 5 links in curated order, each with `href` = that photo's `large.src`. Only the featured link has `aria-current="true"`. Each link's accessible name includes `"Photo n of 5"` (via `aria-label` = `` `${label}, ${galleryPosition(n, 5)}` ``). The HTML contains no "Previous" and no "Next", and contains an empty `role="status"` element.
  - **Build-output:** in "prerenders the selected photo…", every photo (featured included) has its thumbnail `src`, and non-featured 720/large files still never appear as `src`. Replace `data-featured-photo` with `data-displayed-photo`. The existing budget test needs no edit (it counts every `img src`); it must still pass with the added featured thumbnail.
  - **E2E** `exhibition.spec.ts`: the `allowed` initial-request set includes every photo's thumbnail. The touch-target selector becomes `"main a, main button"`. Update `data-featured-photo` selectors.
- [ ] **Step 2:** `npx vitest run --project unit tests/unit/photo-exhibition.test.tsx`. Expected: FAIL.
- [ ] **Step 3:** Render the strip from all `category.photos` with the current marker and position names, the hidden-until-scripted controls and the status region. The strip heading uses `GALLERY.moreViews`. Strip item text stays label + caption. The status region uses a visually hidden class (copy `AnatomySection.module.css` `.status`).
- [ ] **Step 4:** `npm run verify`. Expected: exit 0 (the build-output budget passes with the featured thumbnail).
- [ ] **Step 5:** Stop and list the files.

### Task 3: Interactive viewer

**Files:**
- Modify: `app/components/work/PhotoExhibition.tsx`, `PhotoExhibition.module.css` (+ `npm run css-types`)
- Test: `tests/e2e/photo-exhibition.spec.ts` (new; desktop-chromium and mobile-webkit)

**Interfaces:**
- Consumes: all of Task 1; the data attributes from Task 2.
- Behaviour contract:
  - `requested = scripted ? resolvePhoto(category, searchParams.get("photo")) : featured`.
  - `displayed` is state: initially featured. It changes only after `new Image()` with the requested `srcset`/`sizes` resolves `decode()`, and only if that request is still the latest (compare a request counter held in a ref).
  - While `displayed !== requested`, the mount has `aria-busy="true"`.
  - On decode failure, `failed = requested.id` and the mount shows `GALLERY.photoFailed`, the label, the caption, a "Try again" `<button>` (re-runs the load) and the full-photo link.
  - Label, caption, count, the full-photo link and the strip `aria-current` follow `displayed`. Previous/Next compute from `requested`.
  - The status text becomes `` `${galleryPosition(...)}: ${label}` `` when `displayed` changes after user action or a shared link (not on first render).
  - A strip click with `isPlainPrimaryClick` calls `preventDefault` then selects. Selecting writes `photoSearch(...)` via `setSearchParams(next, { replace: true, preventScrollReset: true })`.
  - A strip selection scrolls the mount into view only when its bounding box is wholly outside the viewport (`block: "nearest"`, `behavior: "auto"`).
  - Strip `onKeyDown` uses `stripFocusTarget` to move focus between strip links (Enter on a link selects, through the click handler) and calls `preventDefault` only when it returns a number.
  - Previous/Next are `<button type="button">`, disabled at the ends, at least 44px, with the count text between them.

- [ ] **Step 1: Write `tests/e2e/photo-exhibition.spec.ts` (failing).** Tests:
  - `next and previous step through the collection and stop at the ends`: on bathrooms, Previous is disabled. Clicking Next 4 times reaches "Photo 5 of 5", Next becomes disabled, and the `img` `src`/`srcset`, caption, label, "Open full photograph" `href` and strip `aria-current` all match photo 5. URL `?photo=<id5>`. `history.length` is unchanged from load.
  - `choosing from the strip selects without leaving the page; back leaves the collection`: from `/work`, go to bathrooms, click strip item 3. URL has `?photo=<id3>` and `data-displayed-photo` is id3. `goBack()` returns to `/work`.
  - `a shared link opens its photo after the page starts` (`?photo=mosaic-niche`): it shows mosaic-niche, "Photo n of 5" and its caption. Unknown `?photo=nope` shows the featured photo.
  - `rapid choices end on the last one` (Review focus 2): Next ×3 without waiting, then the settled state equals photo 4 throughout (image, caption, count, marker).
  - `only the selected photo's display file is requested`: record requests after load. Selecting photo 2 adds only `photo2.photo.src` or `photo2.large.src`.
  - `arrow keys move within the strip only`: focus strip item 1, then ArrowRight focuses item 2 and End focuses the last. The page `scrollY` is unchanged by those keys. Enter selects the focused item.
  - `modifier click opens the full photograph natively` (Review focus 4; `test.skip(isMobile)`): Ctrl/Meta-click on item 2 fires a context `page` event with URL `large.src`, and the selection stays featured.
  - `a strip choice on a phone brings the photo into view` (Review focus 3; `test.skip(!isMobile)`): scroll so the mount is off-screen, tap a strip item, and the mount is in the viewport.
  - `a photo that fails offers Try again` (Review focus 5): `page.route` aborts photo 2's 720 and large files. Selecting it shows "This photograph didn't load.", its caption, "Try again" and the full-photo link. `unroute`, then Try again shows the image. Photo 3 then selects normally. The aborted requests are expected, so assert on the UI and leave the fixture alone. If the fixture flags them, register the route only after `pageProblems` is attached and filter with `request.failure()?.errorText` (the fixture stays unchanged).
  - `the announcement is polite and focus stays put`: after Next, `role=status` has text "Photo 2 of 5: <label>" and `document.activeElement` is still Next.
  - `reduced motion and 320px`: viewport 320×640 with `reducedMotion: "reduce"`. No horizontal overflow, controls are 44px, and selection still works.
- [ ] **Step 2:** Run `npx playwright test tests/e2e/photo-exhibition.spec.ts` (Chris, Windows; Claude's sandbox cannot download browsers). Expected: FAIL. Claude runs lint and typecheck on the spec.
- [ ] **Step 3:** Implement the behaviour contract in `PhotoExhibition.tsx` (a `PhotoViewer` subcomponent in the same file is fine). The CSS gets button styles on surface tokens, `[aria-busy]` with no transition, and a failure panel on `--surface-recess` with `--on-surface` text.
- [ ] **Step 4:** Run `npm run verify` (Claude): exit 0. Chris runs both e2e specs on Windows: green.
- [ ] **Step 5:** Stop and list the files. **End of Section 1 (stop for Chris).**

### Task 4: Full regression, review and records (Section 2)

**Files:**
- Modify: `CLAUDE.md`, `AGENTS.md` (layout: `filmstrip.ts`, the new specs; gallery status), `OSBORN-WEBSITE-BLUEPRINT.md` (§15 P3 row, §16 entry), `docs/OSBORN-IN-THE-MAKING-GALLERY.md` (status)

- [ ] **Step 1:** Run an independent code review (superpowers:requesting-code-review) of the P3 diff against the spec. Fix every finding, then re-run `npm run verify`.
- [ ] **Step 2:** Chris runs the full `npm run test:e2e` on Windows and reviews on desktop and phone. Record the results as reported.
- [ ] **Step 3:** Update the records (status: acceptance requested). Stop for Chris.
