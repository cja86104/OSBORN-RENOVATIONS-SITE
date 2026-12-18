# Gallery full-photo correction (18 December 2026)

**Status:** implementation complete, acceptance requested for the photo exit. Chris explicitly paused Detail Room Section 4. The initial wider regression found one Filmstrip hover check failure; Chris subsequently authorized resolving it. See docs/GALLERY-HOVER-CORRECTION.md for the separate diagnosis and current gate status.

## Cause and correction

The caption link in both PhotoExhibition and GalleryWall navigated directly to the released WebP, replacing the gallery document. Normal clicks now open one shared native modal dialog, with a full-size released derivative, a visible X / Close photograph control, Escape dismissal, native modal focus isolation and restoration of focus to the opener without scrolling. The current route, photo, gallery position and wall mode are unchanged. The photo fits without cropping or upscaling a small original; no additional image request before opening. Image failure leaves the exit available and displays the existing failure wording. Modifier clicks and visitors with JavaScript or native dialog support unavailable retain the actual image link and browser Back/tab navigation (no in-site close in that fallback).

## Files

- New: app/components/work/FullPhotoLink.tsx, app/components/work/FullPhotoLink.module.css, app/components/work/FullPhotoLink.module.d.css.ts.
- Changed: app/components/work/PhotoExhibition.tsx and app/components/work/GalleryWall.tsx (shared link and modal; wall link wrapper is a div for valid markup); app/content/work.ts (close label).
- Tests: tests/e2e/photo-exhibition.spec.ts and tests/e2e/exhibition-wall.spec.ts (explicit close, Escape, preserved URL, selected photo and focus; mobile and desktop coverage).
- Records: AGENTS.md, CLAUDE.md, OSBORN-WEBSITE-BLUEPRINT.md (v1.0.34), docs/OSBORN-IN-THE-MAKING-GALLERY.md, docs/superpowers/specs/2026-12-17-exhibition-wall-design.md, docs/superpowers/plans/2026-12-17-detail-room.md, this record.
- No deleted source files, new dependencies, photos, routes, renderer, intake changes, Git mutations or deployment.

## Verification

Windows Node 24.24.0/npm 11.21.3. Local browser runner under ignored .superpowers/full-photo.mjs serves the actual production build using the repository static server, with existing installed Chromium and iPhone 15 WebKit, no retries. Process-local PLAYWRIGHT_BROWSERS_PATH points to the existing browser binaries; an initial diagnostic used an incorrect path and was corrected without installing anything.

- Red browser check before change: both desktop and WebKit failed to find the expected modal, reproducing the issue.
- npm run css-types exit 0; generated the new CSS declaration.
- Initial npm run verify exited 1: the new component unnecessarily imported the exhibition catalog type, violating the catalog import boundary test. Changed it to accept only the existing public Photo type plus label, rather than weakening that gate.
- Final npm run verify exit 0: lint, strict TypeScript, 366 unit tests, optimized production build, 26 build-output tests passed (1 existing conditional skip). Existing lazy chunk size warning remains; compressed budgets passed.
- Targeted browser regression exit 0: 3 passed, 1 platform-specific wall skip. Verified full-size photo decode, visible close target, Escape, focus, scroll, unchanged selection and URL, including the desktop 3D wall underneath.
- Screenshot diagnostic (.superpowers/full-photo-screens.mjs) exit 0: 1280x800 desktop, iPhone 15 WebKit, 320x568 phone and 667x320 landscape. Close control entirely within every viewport and >=44 CSS px high. Inspected mobile and landscape captures.
- Full affected browser regression (.superpowers/full-photo.mjs) exit 1: 92 passed, 29 platform-specific skips, 1 failed. The unchanged Filmstrip hover test at tests/e2e/exhibition-wall.spec.ts compares screenshots of a non-hovered region for exact equality. Trace captures show substantial reel position/size change between screenshots following mode switch. The renderer uses eased layout changes over animation frames with bounded time steps; the test uses fixed 1.5-second waits, not confirmed settled state. No full-photo modal is opened in this test. Isolated one-worker diagnostic of the original check also failed, so the broader regression is not green. The exact cause of timing versus hover motion is not confirmed, and the pre-change baseline for this check was not independently rerun. No test or renderer weakened, changed or skipped for this failure; it is a separate open finding to address under further authorization.
- Physical iPhone Safari, live Vercel and formal full site browser review remain outstanding. Chris controls release. Section 4 remains paused.
