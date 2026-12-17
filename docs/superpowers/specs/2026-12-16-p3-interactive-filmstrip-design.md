# Osborn in the Making P3: interactive filmstrip (design)

**Status:** approved by Chris, 16 December 2026 (option B, design as proposed). **Authority:** OSBORN-WEBSITE-BLUEPRINT.md, docs/OSBORN-IN-THE-MAKING-GALLERY.md §3, §5, §6 and the P3 row of §7. P2 (accepted 16 December 2026) is the baseline.

## Intent

Turn each collection page into a real viewer: the visitor looks through the work by choosing a photo from the strip or stepping with Previous/Next, instead of clicking away to bare image files. Customers share what they like ("look at this kitchen"), so a chosen photo has a shareable address.

## Goals

- One selection state per page: the active photo within the route's collection. Choosing a photo updates the large photo, its label, caption, count ("Photo 2 of 5"), "Open full photograph" link and strip marker together.
- The address reflects the choice with `?photo=<id>`, using `history.replaceState` (no history entry per photo). Loading or refreshing that address opens that photo once the page hydrates; an unknown or missing `photo` value falls back to the featured photo. Back still leaves the collection in one step.
- Previous/Next follow the curated order and are disabled at the first and last photo (no wrap). They render only when JavaScript is running.
- The strip includes every photo of the collection, the current one marked with `aria-current="true"`. Each strip item stays a native link to the photo's large derivative: with JavaScript a plain primary click selects it; modifier clicks, middle click, open-in-new-tab and no-JS keep native behaviour.
- Arrow Left/Right (and Home/End) move between strip items only when focus is inside the strip; page scroll is never intercepted.
- A polite live region announces the change ("Photo 2 of 5: <label>") without moving focus.
- Switching keeps the current photo visible until the next one has decoded, keeps the mount's aspect stable, and the newest choice wins under rapid input (no request race, no animation queue).
- If the selected photo fails to load: show its label and caption, a "Try again" button and the native full-photo link; other photos stay usable. Never label a failed photo as "Image coming soon".

## Non-goals

- Homepage preview (P4), before/after or project stories (P5), fullscreen/lightbox dialog, swipe gestures, autoplay, wrap-around, new animation, new packages.

## Anti-goals

- Page scroll or touch hijacking, focus theft, full-size downloads of unselected photos, a layout jump while switching, losing the no-JS baseline, any change to the release gate, routes, budgets or case-study rules.

## Constraints

- Existing stack and design system only (surface tokens, 44px targets, visible focus, reduced motion with no transforms).
- Initial page media stays within 500 KiB: adding the featured photo's thumbnail to the strip costs at most 18.5 KiB against about 30 KiB measured headroom (the build-output budget test counts it).
- Only the selected photo's display derivative (720 / large via `srcSet`) is requested on selection; thumbnails stay lazy.
- Copy lives in `app/content/work.ts`.

## Approaches

| | Address on selection | Trade-off |
| --- | --- | --- |
| A | Unchanged | Simplest; links and refresh always open the featured photo. |
| **B (chosen)** | `?photo=<id>` via replaceState | Shareable and refresh-safe; Back leaves in one step; the prerendered featured photo shows briefly before a shared photo is applied after hydration. |
| C | One history entry per photo | Back walks every photo viewed; tedious, and against "back/forward navigation is meaningful". |

Chris chose B (16 December 2026).

## Decided by Chris

Option B; Previous/Next stop at the ends; visible count with a polite announcement; arrow keys only within the strip; current photo stays until the next decodes, newest wins; failed image shows caption, Try again and the native link; no new motion, autoplay or swipe; two sections with a stop after each (viewer and tests; full browser suite and review).

## Left to the builder

Component split (planned `PhotoFilmstrip.tsx` or within `PhotoExhibition.tsx`), pure selection functions and their unit tests, exact markup and CSS, the e2e spec (`tests/e2e/photo-exhibition.spec.ts` per the gallery doc) and build-output assertions.
