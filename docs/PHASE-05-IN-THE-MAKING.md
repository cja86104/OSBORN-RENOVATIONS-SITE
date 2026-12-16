# Phase 5 — In the Making and portfolio

**State:** Authorized by Chris on 16 December 2026. Implemented by Claude on 16 December 2026 (laptop), in 8 tasks, stopping after each for Chris's Playwright run and commit. A fresh code review of the whole phase found 2 critical, 3 important and 12 minor issues; all 17 are fixed (below). Local gates pass after a clean install. Chris's Playwright run is green after the review fixes, and his Vercel and physical iPhone checks passed ("it all passes"). **Accepted by Chris on 16 December 2026.** The master blueprint controls this document.

- Design (approved by Chris, 16 December 2026): [docs/superpowers/specs/2026-12-16-phase-05-in-the-making-design.md](superpowers/specs/2026-12-16-phase-05-in-the-making-design.md)
- Plan (8 tasks; executed natively, stopping after each for Chris): [docs/superpowers/plans/2026-12-16-phase-05-in-the-making.md](superpowers/plans/2026-12-16-phase-05-in-the-making.md)

## Decisions locked by Chris

| Date | Decision |
| --- | --- |
| 16 Dec 2026 | **"Image coming soon" is the only placeholder allowed, now and in future**: any image slot whose photo has not been supplied shows it. Text is never a placeholder; every word and fact still comes from John. |
| 16 Dec 2026 | No invented projects (option A). A project is published only when John has given its real details. |
| 16 Dec 2026 | Build the portfolio now and publish it with the first real project (option 1): nothing empty is published. |
| 16 Dec 2026 | Wording approved: portfolio "In the Making" / "Our Work" / "Real Osborn Renovations jobs, with the photos and the story of each one."; home chapter "In the Making" / "Recent work" / "See all our work". |

## What was built

| Area | Files |
| --- | --- |
| Image slot | `app/content/photos.ts` (`Photo`, `IMAGE_COMING_SOON`, `PHOTO_SIZES`), `app/components/content/ImageSlot.tsx`: the photo with width, height, lazy loading and size hints, or a labelled steel "Image coming soon" box at the same shape (screen readers hear "Image coming soon: <label>") |
| About | John's portrait slot beside his story (`ABOUT.portrait`, photo not yet supplied) |
| Project list | `app/content/projects.ts`: `PROJECTS` (empty), `checkProjects`, `assertPublishable`, `cardPhoto`, `workPaths`. `app/content/project-releases.ts`: release IDs per project (never imported by page code) |
| Build checks | `react-router.config.ts` stops the build when the project list fails `checkProjects` or a supplied photo fails `config/check-photos.ts` (file missing under `public/`, or no asset-register row) |
| Publishing | `app/site-routes.ts` `prerenderedPaths(projects)`; `app/routes.ts` adds `/work` and one route per project only when projects exist; the "Our Work" menu link follows the published paths |
| Pages | `app/routes/work.tsx` (portfolio grid), `work-project.tsx` (project page); `app/components/work/WorkGrid.tsx`, `ProjectPage.tsx`, `BeforeAfter.tsx` (+ `comparison.ts`), `InTheMaking.tsx` (home chapter after the Anatomy of a Build) |
| Review build | `app/routes/review-work.tsx`: `/review/work`, the whole layout with stand-in text and the Anatomy stills as pictures, labelled "Review build: layout only, not Osborn projects"; never deployed (build-output test) |
| Tests | Unit: image slot, About portrait, project checks (slug, services, "<Town>, PA" only, alt text, captions, duplicate labels, release IDs), publish stop, card photo, release records never imported by page code, photo files, paths and menu with and without projects, routes per project, pages, slider maths, touch gestures and attributes, home chapter, heading levels. Build output: every waiting image slot listed and "Image coming soon" nowhere else; no portfolio published while the list is empty; the page list follows the project list. E2E (`tests/e2e/work.spec.ts`, review build, desktop and iPhone): banner, waiting slot, slider by keyboard, drag past the edge, right-click ignored, tap, vertical scrolling left to the page, no sideways scrolling at 320, 390 and 1280 px |

## Adding or removing a project

1. Get John's real details (title, summary, services, town, story, captions), his release and the homeowner's consent. Record the release and consent in your private log under new IDs (`REL-YYYY-NNN`).
2. Add the photos as WebP under `public/work/<slug>/` and give each its row in docs/ASSET-REGISTER.md (`public/work/<slug>/<file>`).
3. Add the entry to `PROJECTS` (newest first) and its IDs to `PROJECT_RELEASES` under the same slug. A photo not yet supplied stays `null` and shows "Image coming soon".
4. Add any waiting photo slots to the pending-slots list in `tests/build-output/static-output.test.ts`, so the gaps stay visible.
5. `npm run verify`: the build stops with every problem listed if the entry or its photos are not ready.

**Built, Not Decorated Section 2 (16 December 2026):** the lead-service exhibits may use an explicitly selected gallery photo from a published project with the matching service. After steps 1-4, set the matching entry in `app/content/service-exhibits.ts` to the actual `projectSlug` and exact gallery `photoLabel`, and remove that exhibit's pending-slot test entry. The existing project checks still validate the release and asset files; the build additionally rejects invalid or missing exhibit selections. Do not choose a photo automatically or infer its subject. An exhibit with `selection: null` uses the approved image waiting slot.

To unpublish: reset any exhibit reference to that project in `app/content/service-exhibits.ts` to `selection: null` and restore its pending-slot entry in the build-output test, delete the project entry, its release record and its photos, then rebuild. The page then returns the real 404, and every link to it (portfolio, home chapter, exhibits, menu once the last project is gone) disappears. Copies others already downloaded cannot be recalled.

## Decisions made during implementation

- **Release records stay private:** opaque IDs in a file only the build reads, so no homeowner name or date reaches the repository's pages or any visitor's browser (code review C2).
- **The build refuses bad data** instead of relying on tests: a street address in the town, an unknown service, a missing release record or a missing photo file stops `npm run build` (code review C1, M12).
- **One route per project**, so an unknown project address is the site's 404 in the browser as well as on the host (code review I3).
- **Tests follow the project list**, so adding the first project needs no test edits beyond listing its waiting photos (code review I4).
- **Card photo:** the first supplied photo, else the after photo of the pair, else "Image coming soon".
- **Slider:** before on the left, after on the right, each clipped to its own side; a finger taps or drags sideways while vertical swipes scroll the page; the handle stays inside the photo; screen readers hear "<n>% before, <100−n>% after".
- **Not-found page** is "noindex, nofollow" like every page until Phase 8.
- **Anatomy progress:** checks the chapters' place on the page twice a second for layout changes without a scroll. Observing the page body tripped WebKit's "ResizeObserver loop" error when one page replaced another.
- **E2E races fixed:** the blueprint test holds the 3D back before checking the drawing; the menu test waits until the review page is really on screen before opening the menu.
- **Every decision** taken on Chris's behalf is recorded in the plan's progress log (`.superpowers/sdd/2026-12-16-phase-05-in-the-making/progress.md`, local only).

## Code review (fresh reviewer, whole phase)

| Finding | Resolution |
| --- | --- |
| C1 Project checks never ran in the deploy build (a street address published) | Build stops with every problem listed; proved in a throwaway copy |
| C2 Release and consent references in the public JavaScript | Opaque IDs in `project-releases.ts`, read only by the build; none in `build/client` with a project added |
| I3 Unknown project address threw a hydration error | One route per project; `/work/<unknown>` is a clean 404 in Chrome |
| I4 Seven tests hard-coded the empty portfolio | Expectations follow `PROJECTS` |
| I5 Card titles at the same level as "Recent work" | `headingLevel` 2 on /work, 3 on home |
| M6 A very long word in a title scrolled the page sideways | Title wraps anywhere; review stand-in exercises it |
| M7 Right mouse button moved the slider | Main button only |
| M8 A vertical swipe nudged the divider | Touch waits for tap or sideways drag |
| M9 Screen-reader value text fell as the value rose | "<n>% before, <100−n>% after" |
| M10 Handle cut off at the ends | Handle kept inside the photo |
| M11 No size hints on responsive photos | `PHOTO_SIZES` |
| M12 Supplied photos unchecked | File and asset-register row required at build time |
| M13 Duplicate labels or paragraphs as React keys | Duplicate labels rejected; paragraphs keyed by position |
| M14 Cards used only the first photo | `cardPhoto` |
| M15 Not-found page "noindex" only | "noindex, nofollow" |
| M16 Review cards linked to missing pages | Link to the stand-in project on the same page |
| M17 Prettier wrapping in three new files | Back to the project's style (Prettier is not used) |

## Verification evidence

| Check | Result |
| --- | --- |
| Clean run (Linux, 16 December 2026, fresh copy of d748ab5) | `npm ci` exit 0 (0 vulnerabilities); `npm run verify` exit 0; `npm run build:review` exit 0 |
| `npm run test` | 242/242 passed |
| `npm run test:build` | 19/19 passed |
| `npm run typecheck`, `npm run lint` | exit 0, 0 problems |
| `npm run test:e2e` (Chris, Windows) | Green after each task and after both review-fix sections (16 December 2026; counts not reported) |
| Real Chrome (Claude) | Routing and anatomy 68 passed, 1 skipped; work and menu specs (review build, desktop and iPhone emulation) 51 passed, 11 skipped. Throwaway copy with one project: portfolio, project page and home chapter publish; unknown project 404 with no errors; a street address stops the build |
| Size (gzip level 9) | Home page JavaScript 126.62 KiB (budget 200); 3D chunk 138.37 KiB (budget 250); fonts and images 491.76 KiB worst case (budget 500, unchanged: no photos published) |

## Acceptance gates

| Gate (blueprint Phase 5) | State |
| --- | --- |
| Every published project and photo has release authority, accurate captions and provenance | Passed: none published yet; the build refuses a project without release IDs, captions, alt text, its photo files or their asset-register rows |
| No private data | Passed: town only ("<Town>, PA"), release records never reach the browser, no homeowner names, addresses, dates or prices in the project shape |
| Truthful empty state | Passed: while there are no projects there is no portfolio page, menu link or home chapter (build-output test) |
| Comparison usable by keyboard and touch | Passed in Chromium and emulated WebKit (e2e); Chris's checks passed 16 December 2026 |
| Removal behaviour verified in a controlled build | Passed: removing the last project leaves the empty state (build-output test); a removed project's address is the real 404 |
| No app publication claimed | Passed: no Contractor OS connection (Phase 7) |
| Fresh code review, every finding resolved | Done: 17 of 17 (16 December 2026) |
| Playwright e2e after review fixes (Chris, Windows) | Passed: green, 16 December 2026 |
| Vercel deployment: About shows the portrait slot, no "Our Work" link, `/work` is 404 | Passed (Chris, 16 December 2026) |
| Physical iPhone Safari: About layout, no sideways scrolling; optionally `/review/work` locally (slider by touch, vertical swipe scrolls) | Passed (Chris, 16 December 2026): "it all passes" |
| Phase acceptance | **Accepted by Chris, 16 December 2026** |

## Open (not blocking)

- John's portrait and his first project (details, release, consent, photos).
- WebKit runs only on Chris's machine; Claude's workspace cannot download it.
