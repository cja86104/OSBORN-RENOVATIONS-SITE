# Phase 5 — In the Making and portfolio: design

**Status:** approved by Chris, 16 December 2026. Authority: OSBORN-WEBSITE-BLUEPRINT.md (§04.2, §04.3, §08.4, Phase 5) and CLAUDE.md. Builds on the accepted Phases 2–4.

## 1. Intent

Give the site its "In the Making" half: real Osborn projects with real photos, the proof that the work is done by people, not renderings (blueprint §04.3, chapter 03–04). John has not supplied photos yet, so this phase builds the system that publishes them and lets Chris keep building, then add photos later without code changes.

## 2. Decisions by Chris (16 December 2026)

- **"Image coming soon" is the only placeholder allowed, now and in future.** Any image slot whose photo has not been supplied shows a clearly labelled "Image coming soon" box. Text is never a placeholder: every word and fact still comes from John.
- **Option A:** no invented projects. A project is published only when John has given its real details.
- **Option 1:** build the portfolio now; publish it with the first real project.

## 3. Goals

- About: John's portrait slot beside his story, showing "Image coming soon" until his photo is supplied.
- One shared image-slot component: a real photo when supplied, otherwise "Image coming soon". A build-output test lists every slot still waiting, so the gaps are visible before launch (Phase 8).
- Portfolio, driven by one website-owned list (`app/content/projects.ts`), empty at first:
  - `/work`: grid of published projects. `/work/<slug>`: title, services (linked), town only, story, captioned photos.
  - While the list is empty: no `/work` route, no prerendered page, no "Our Work" menu link (existing rule: a link appears only when its page exists), no home-page chapter.
  - Each entry records John's release and the homeowner's consent (who and when) as a reference string only; private documents never enter the repository.
- Before/after comparison: only for a real matched pair where both photos exist. Drag or tap on touch and mouse; arrow keys, Home and End on the keyboard; exposed to screen readers as a slider with a value.
- Unpublish: delete the project's entry and photos, rebuild. Its page then returns the real 404 and every link to it disappears (test-proved).
- Review build (never deployed): `/review/work` shows the grid, a project page and the comparison using the Phase 4 Anatomy stills (framing → complete). No invented Osborn work.

## 4. Non-goals

- No sample or invented projects, titles, stories, towns or dates.
- No filters (blueprint: only when there are enough projects).
- No Contractor OS publication (Phase 7).
- No new packages.

## 5. Anti-goals

- A placeholder anywhere but an image slot.
- A project, homeowner name, street address or exact date on the site.
- A published empty portfolio page.

## 6. Approaches considered

1. **Build now, publish with the first real project (chosen).** Nothing empty is published; adding one entry publishes everything.
2. Publish `/work` now with "Projects coming soon": live sooner, but an empty page the blueprint says not to publish.
3. Only the portrait slot now: the portfolio built later from scratch.

## 7. Left to the builder

File and component names, image sizes and formats (WebP, responsive widths like the stills), the project data shape within §08.4's public projection, slider styling within the Osborn Grey system, and test layout.

## 8. Acceptance (blueprint Phase 5)

Every published project and photo has release authority, accurate captions and provenance; no private data; truthful empty state (no portfolio published while empty); comparison usable by keyboard and touch; removal verified in a controlled build; no app publication claimed. Chris: Playwright green, Vercel check, physical iPhone check of About (and of the review page locally if wanted).
