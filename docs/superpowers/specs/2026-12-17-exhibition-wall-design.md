# Osborn in the Making: 3D exhibition wall (design)

**Status:** direction approved by Chris, 17 December 2026, from the working prototype (claude.ai artifact "Osborn gallery prototype", version with framed photos on dark graphite). This replaces the plain-thumbnail look of P3 Section 1. The P3 viewer (Previous/Next, `?photo=`, decode-then-swap, Try again) stays as the no-3D baseline described below.

## Intent

The gallery must read as current, award-level work (Chris: "modern" means 3D, layers and motion, not a click-to-enlarge grid), and it must show John's real body of work, not a sample. Reference Chris gave: the Awwwards "Gallery" element by Takamitsu Motoyoshi (photoyoshi.com, three.js + scroll). The Osborn version is an original take in Osborn Grey, not a copy.

## Decided by Chris (17 December 2026)

- **All room photos:** every kitchen (43), bathroom (33) and basement (25) photo in the private sorted collection. Exact duplicates and lower-resolution resends of the same shot are listed once. The equipment and tire photos are not portfolio.
- **A fourth collection, Other work:** the living-area photo for now (102 photos in all, after leaving out 8 repeats; the two brick ranch exteriors were removed as not Osborn's work, Chris, 17 December 2026). More collections are added as John sends photos. Collections are not tied to the 17 services; one may link to a service (Kitchens, Bathrooms, Basements) or to none (Other work).
- **Photos arrive in sections:** John sends more over time and new sections (collections) are added as needed, so adding photos or a collection must be a repeatable step: one source list, one re-runnable export, no hand-editing of generated files.
- **Permission:** John gave the photos for use on the website; that is the permission. No per-photo privacy review step.
- **Page weight:** photos stream in as the wall needs them, replacing the rule that every thumbnail on a gallery page counts toward its 500 KiB initial media.
- **Look (approved prototype):**
  - Ground: dark graphite with a fine granite grain, as on the site.
  - Every photo framed as the site frames it: 1px pewter rule, 3px steel inset, graphite padding, then the photo; line widths fixed in pixels at any size.
  - **Wall:** all photos on one 3D wall, grouped Kitchens, Bathrooms, Basements. Scrolling or dragging sweeps across it; the collection in front shows in full colour, the others fade darker toward graphite. A large Antonio label names it with its count ("KITCHENS 43 / of 102 photos"), directly under the photos; the Wall/Filmstrip switch and a one-line hint sit at the top. Three rows of photos fill the wall between them at any window size (Chris, 17 December 2026).
  - Depth: a hovered photo lifts slightly forward and shows in colour; nothing else moves (Chris, 17 December 2026: the tilt toward the pointer and the lift around it read as zooming on touch screens and pushed the filmstrip away, so both were removed). A finger or pen only slides the wall.
  - **Open:** clicking a photo flies it forward to fill the screen in its frame, with a framed caption card (title, caption, "Collection · n of N"); ←/→, swipe, Esc/Close.
  - **Filmstrip mode:** a toggle turns the wall into a darker cinematic reel of large framed photos swept sideways; the photo in front is in colour.

## Constraints (unchanged)

Existing stack: three.js 0.187.0 (already approved), loaded lazily like the Anatomy renderer, never in the first download of any page. No new packages. Release gate, asset register and exact-file checks still cover every published photo. Every page stays noindex until Phase 8. No deployment by Claude; Git is Chris's.

## Must still work without the 3D

Phones that can't run it smoothly, no WebGL, reduced motion and no JavaScript get the P3 viewer: the framed large photo, Previous/Next, the strip of every photo in the collection, shareable `?photo=` links. Keyboard and screen-reader users get the same photo order and captions as the wall.

## Approaches

| | Approach | Trade-off |
| --- | --- | --- |
| **Chosen** | WebGL wall (three.js) over the P3 viewer as baseline | Award-level motion and depth; needs a fallback, which P3 already is. |
| | CSS 3D transforms on DOM images | Simpler, but 109 transformed images stutter on phones and can't do the colour fade or framed shader cheaply. |
| | Prerendered video loop | No interaction; not a gallery. |

## Left to the builder

Labels, captions and alt text for the new photos, written from what each photo visibly shows (Chris approves wording, standing approval from John). Texture sizes and streaming order, the phone breakpoint for 3D vs fallback, route mapping (`/work` opens the wall; `/work/gallery/<collection>` opens it on that collection; `?photo=` opens that photo), tests.


## Full photograph correction (18 December 2026)

Chris paused the Services release review to repair the raw-image navigation on desktop and mobile. A normal Open full photograph click now uses the shared native modal, with the released largest derivative, a visible 44px-or-larger Close photograph control, Escape, and return focus to the trigger. The underlying wall photo or viewer selection remains unchanged; the original native link remains for no-script and modifier navigation. No new imagery, dependency or route. See docs/GALLERY-FULL-PHOTO-CORRECTION.md.

## Hover regression correction (18 December 2026)

Chris authorized fixing the Filmstrip hover finding from the full-photo correction. Preserve the actual mode transition, layout, texture streaming and pointer behavior. The canvas now reports the actual draw lifecycle as data-wall-motion="pending" or "settled"; pending work stays pending even below the viewport or before shader compilation. The browser check waits for the renderer to settle before sampling and hovers a position derived from the existing tile/camera layout. It requires a real nearby photo change and pixel-identical untouched region in both modes. See docs/GALLERY-HOVER-CORRECTION.md. Section 4 remains paused.
