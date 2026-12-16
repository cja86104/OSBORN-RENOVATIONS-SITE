# Phase 5 — In the Making and portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One shared image slot ("Image coming soon" until a photo is supplied), John's portrait slot on About, and a portfolio (`/work`, `/work/<slug>`, before/after comparison, home chapter) that publishes itself only when the first real project is added.

**Architecture:** A website-owned list `PROJECTS` in `app/content/projects.ts` (empty at first) drives prerendered paths, routes, navigation and the home chapter. Page components take their data as props so they are tested with test-only fixtures; route modules are thin. The review build adds `/review/work`, which shows the layout with the Phase 4 stills as stand-in photos and is never deployed.

**Tech Stack:** React 19.3.1, React Router 8.5.4 (prerender, ssr:false), TypeScript 6.0.3 strict, CSS Modules, Vitest 5, Playwright 1.66. No new packages.

**Spec:** docs/superpowers/specs/2026-12-16-phase-05-in-the-making-design.md

## Global Constraints

- The only placeholder allowed is an image slot showing exactly "Image coming soon"; text is never a placeholder (Chris, 2026-12-16).
- No sample or invented projects, titles, stories, towns or dates in production code or content. Fixtures live only in `tests/` and in the review-build route.
- While `PROJECTS` is empty: no `/work` route, no `work/` files in `build/client`, no "Our Work" link, no home portfolio chapter.
- Public project data: title, service slugs, town ("<Town>, PA" only), story, photos with alt and caption, optional before/after pair, release references. No homeowner name, street address, exact date, price or private link.
- Comparison only when both photos of a real pair are supplied.
- Every published photo has an asset-register entry before it ships.
- No type assertions of any kind, no `eslint-disable`, no `@ts-*`; hex colours only in `tokens.css`; every page `noindex, nofollow` until Phase 8.
- Claude runs lint, typecheck, unit, build-output, build and build:review in Linux (fresh workspace copy, never Chris's node_modules); Chris runs `npm run test:e2e` on Windows and does all Git.

## Review Focus

1. A published project whose photos are not all supplied: its page is still published and each missing photo shows "Image coming soon". Pinned in Task 4 (project page test with a `null` photo).
2. A pair with only one photo supplied: no comparison; the supplied photo shows in the gallery. Pinned in Task 2 (`Project.comparison` requires both) and Task 4.
3. Dragging the comparison past either edge, or releasing outside it: the divider stays within 0–100 and stops following the pointer. Pinned in Task 5 (unit clamp) and Task 6 (e2e drag past the edge).
4. Long titles and towns at 320 px: no sideways scrolling on the grid or the project page. Pinned in Task 6 (e2e on `/review/work` at 320 px).
5. A data mistake (duplicate slug, unknown service, town with a street number, missing release reference): the build fails with a clear message instead of publishing. Pinned in Task 2 (`checkProjects`) and Task 3 (unit test runs it over the real `PROJECTS`).

---

### Task 1: Image slot and John's portrait on About

**Files:**
- Create: `app/content/photos.ts`, `app/components/content/ImageSlot.tsx`, `ImageSlot.module.css` (+ generated `.module.d.css.ts`)
- Modify: `app/content/about.ts`, `app/routes/about.tsx`, `about.module.css`, `docs/ASSET-REGISTER.md`
- Test: `tests/unit/image-slot.test.tsx`, `tests/unit/about-page.test.tsx`, `tests/build-output/static-output.test.ts`

**Interfaces:**
- Produces: `interface Photo { readonly src: string; readonly srcSet?: string; readonly width: number; readonly height: number; readonly alt: string }` and `const IMAGE_COMING_SOON = "Image coming soon"` in `app/content/photos.ts`; `ImageSlot({ photo, label, shape, caption? }: { photo: Photo | null; label: string; shape: "portrait" | "landscape" | "square"; caption?: string })`; `ABOUT.portrait: { readonly label: "Photo of John Osborn"; readonly photo: Photo | null }` (photo `null`).
- Waiting slots render `role="img"`, `aria-label="Image coming soon: <label>"`, `data-image-pending="<label>"`, visible text "Image coming soon"; supplied photos render `<img>` with width, height, alt, `loading="lazy"` and the optional caption in `<figcaption>`.

- [ ] **Step 1: Write failing tests:** `image-slot.test.tsx` — "shows Image coming soon with its label when no photo is supplied" (text, role, aria-label, data attribute, no `<img>`); "shows the photo with its alt, size and caption when supplied" (no `data-image-pending`). `about-page.test.tsx` — "has John's portrait slot, waiting for his photo" (`data-image-pending="Photo of John Osborn"`). Build output — "lists every image slot still waiting for its photo": the only pending slots in `build/client` HTML are exactly `["Photo of John Osborn"]` on `about/index.html`, and the text "Image coming soon" appears nowhere outside a `data-image-pending` element.
- [ ] **Step 2:** `npm run test` and `npm run test:build` → the new tests FAIL (module missing; no slot).
- [ ] **Step 3:** Implement `ImageSlot` (placeholder is a material-steel box at the shape's aspect ratio, text centred, contrast-tested surface; no hex outside tokens) and place the portrait beside the story on About (stacked on phones, beside the story from 48em).
- [ ] **Step 4:** `npm run css-types && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 5:** Asset register: the John photo row says "Slot published showing Image coming soon (Chris, 2026-12-16); photo not received". Chris: e2e, commit.

### Task 2: Project content model and checks

**Files:**
- Create: `app/content/projects.ts`
- Test: `tests/unit/projects.test.ts`

**Interfaces:**
- Consumes: `Photo` (Task 1), `SERVICES` (`app/content/services.ts`).
- Produces:
  - `interface ProjectPhoto { readonly label: string; readonly photo: Photo | null; readonly caption: string }`
  - `interface Project { readonly slug: string; readonly title: string; readonly summary: string; readonly services: readonly string[]; readonly town: string; readonly story: readonly string[]; readonly photos: readonly ProjectPhoto[]; readonly comparison: { readonly before: Photo; readonly after: Photo; readonly caption: string } | null; readonly release: { readonly owner: string; readonly homeowner: string } }`
  - `const PROJECTS: readonly Project[] = []`
  - `function checkProjects(projects: readonly Project[], serviceSlugs: readonly string[]): string[]` (list of problems, empty when all is well)
  - `function workPaths(projects: readonly Project[]): string[]` (`[]` when empty, else `["/work", ...projects.map((p) => "/work/" + p.slug)]`)

- [ ] **Step 1: Write failing tests** with fixtures defined in the test file: `checkProjects` returns a problem naming the slug for: duplicate slug; slug not `^[a-z0-9]+(-[a-z0-9]+)*$`; unknown service slug; town not matching `^[A-Z][A-Za-z .'-]*, PA$` (rejects "12 Main St, Carlisle, PA"); empty title, summary or story; a photo with empty alt or caption; empty `release.owner` or `release.homeowner`. A valid fixture returns `[]`. `workPaths([])` is `[]`; with two fixtures it is `["/work", "/work/a", "/work/b"]`. `PROJECTS` passes `checkProjects` with the real service slugs.
- [ ] **Step 2:** `npm run test` → FAIL (module missing).
- [ ] **Step 3:** Implement. Doc comment on `PROJECTS`: an entry is added only with John's real details, his release and the homeowner's consent recorded (references only; documents stay private), and an asset-register row per supplied photo.
- [ ] **Step 4:** `npm run verify` → exit 0.
- [ ] **Step 5:** Chris: e2e, commit.

### Task 3: Publishing follows the project list

**Files:**
- Modify: `app/content/pages.ts` (path type widened to `string` only if needed), `app/site-routes.ts`, `app/routes.ts`
- Create: `app/routes/work.tsx`, `app/routes/work-project.tsx` (thin route modules; bodies in Task 4)
- Test: `tests/unit/site-routes.test.ts`, `tests/unit/nav-items.test.ts`, `tests/build-output/static-output.test.ts`

**Interfaces:**
- Consumes: `PROJECTS`, `workPaths` (Task 2).
- Produces: `prerenderedPaths(projects: readonly Project[]): string[]` in `app/site-routes.ts` returning `["/", ...content pages, ...workPaths(projects), "/404"]`, and `PRERENDERED_PATHS = prerenderedPaths(PROJECTS)`; routes `work` → `routes/work.tsx` and `work/:slug` → `routes/work-project.tsx` added only when `PROJECTS.length > 0`.

- [ ] **Step 1: Write failing tests:** unit — `prerenderedPaths([])` equals `["/", "/services", "/about", "/privacy", "/accessibility", "/404"]`; `prerenderedPaths([fixtureA, fixtureB])` equals the same with `"/work", "/work/a", "/work/b"` before `"/404"`; `PRERENDERED_PATHS` equals `prerenderedPaths(PROJECTS)`; `availableNavItems(PRIMARY_NAV, prerenderedPaths([fixtureA]), …)` includes "Our Work" → `/work`, and `prerenderedPaths([])` does not. Build output — "publishes no portfolio while there are no projects (also the state after the last project is removed)": no `work/` directory, no `href="/work` in any HTML, no "Our Work" text.
- [ ] **Step 2:** `npm run test` → the `prerenderedPaths` tests FAIL (function missing). The build-output test passes before and after (it pins the empty state); record that.
- [ ] **Step 3:** Implement the wiring.
- [ ] **Step 4:** `npm run verify && npm run build:review` → exit 0.
- [ ] **Step 5:** Chris: e2e (routing spec unchanged), commit.

### Task 4: Portfolio and project pages

**Files:**
- Create: `app/components/work/WorkGrid.tsx`, `ProjectPage.tsx` (+ CSS modules); fill `app/routes/work.tsx` and `work-project.tsx`
- Test: `tests/unit/work-pages.test.tsx`

**Interfaces:**
- Consumes: `Project`, `ImageSlot`, `SERVICES`.
- Produces: `WorkGrid({ projects }: { projects: readonly Project[] })` (one card per project: first photo slot, title, town, summary, link `/work/<slug>`); `ProjectPage({ project }: { project: Project })` (h1 title, town, service links `/services#<slug>` by name, story paragraphs, `BeforeAfter` when `comparison` is not null (Task 5; until then render nothing for it), gallery of `ImageSlot`s with captions). Route `work-project.tsx` finds the project by `params.slug` and renders the site's not-found content when none matches. Each route has its own title and description and `noindex, nofollow`.

- [ ] **Step 1: Write failing tests** (render with fixtures): grid shows each title, town, summary and link; a project page shows h1, town, service names linked, every story paragraph, every caption; a `null` photo renders "Image coming soon" with its label (Review Focus 1); no comparison markup when `comparison` is null (Review Focus 2); the project route with an unknown slug renders the not-found heading.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement within the Osborn Grey system (granite band with title, paper body).
- [ ] **Step 4:** `npm run css-types && npm run verify` → exit 0.
- [ ] **Step 5:** Chris: e2e, commit.

### Task 5: Before/after comparison

**Files:**
- Create: `app/components/work/BeforeAfter.tsx`, `BeforeAfter.module.css`, `app/components/work/comparison.ts`
- Modify: `ProjectPage.tsx`
- Test: `tests/unit/before-after.test.tsx`

**Interfaces:**
- Produces: `clampPosition(value: number): number` (0–100) and `positionFromPointer(clientX: number, left: number, width: number): number` in `comparison.ts`; `BeforeAfter({ before, after, caption }: { before: Photo; after: Photo; caption: string })`. The divider is an element with `role="slider"`, `aria-label="Before and after"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow`, `aria-valuetext="<n>% after"`, focusable; arrows move 5, Page Up/Down 25, Home 0, End 100; pointer down anywhere on the image moves the divider and captures the pointer until up/cancel; touch drags horizontally without blocking vertical page scroll (`touch-action: pan-y`). Starts at 50.

- [ ] **Step 1: Write failing tests:** `clampPosition(-10)` 0, `(140)` 100; `positionFromPointer(150, 100, 200)` 25, past the right edge 100 (Review Focus 3); render shows both images with alts, the slider attributes at 50, and the caption.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement (after image clipped with `clip-path: inset(0 0 0 <n>%)`); wire into `ProjectPage` when `comparison` is not null.
- [ ] **Step 4:** `npm run css-types && npm run verify` → exit 0.
- [ ] **Step 5:** Chris: e2e, commit.

### Task 6: Review page and browser tests

**Files:**
- Create: `app/routes/review-work.tsx` (+ CSS module), `tests/e2e/work.spec.ts`
- Modify: `app/routes.ts`, `react-router.config.ts` (review paths), `tests/unit/build-mode.test.ts`, `tests/build-output/static-output.test.ts` (no `review/work` in production), `playwright.config.ts` (run `work.spec.ts` against the review build on both engines, like the menu spec)

**Interfaces:**
- Consumes: `WorkGrid`, `ProjectPage`, `BeforeAfter`, `stillFor` (`app/anatomy/stills.ts`).
- Produces: `/review/work` (review build only): a banner "Review build: layout only, not Osborn projects", the grid and one project page built from a review-only fixture whose photos are the Anatomy stills (framing as before, complete as after) plus one `null` photo; fixture text describes the layout only (e.g. title "Layout check"), never a job.

- [ ] **Step 1: Write failing tests:** build-mode — review routes are `["review/navigation", "review/anatomy", "review/work"]`; build output — production mentions no `review/work`. E2E (`work.spec.ts`): the slider moves by arrow keys, Home and End and reports `aria-valuenow`; a mouse drag past the right edge leaves it at 100 (Review Focus 3); a touch-sized viewport still scrolls the page vertically over the comparison; "Image coming soon" shows for the `null` photo; no sideways scrolling at 320, 390 and 1280 px (Review Focus 4).
- [ ] **Step 2:** Run unit/build-output → FAIL. Run the e2e in Claude's Chrome against the review build → FAIL (route missing).
- [ ] **Step 3:** Implement the review route and config.
- [ ] **Step 4:** `npm run verify && npm run build:review` → exit 0; Claude's Chrome: `work.spec.ts` passes.
- [ ] **Step 5:** Chris: e2e (both engines), commit.

### Task 7: Home "In the Making" chapter

**Files:**
- Create: `app/components/work/InTheMaking.tsx` (+ CSS module)
- Modify: `app/routes/home.tsx`, `app/content/home.ts`
- Test: `tests/unit/home-content.test.ts` or `tests/unit/routes-render.test.tsx`

**Interfaces:**
- Consumes: `PROJECTS`, `WorkGrid`.
- Produces: `InTheMaking({ projects }: { projects: readonly Project[] })` returning `null` for an empty list, otherwise a section with kicker "In the Making", the newest three projects (list order) and a link "See all our work" to `/work`. Home places it after the Anatomy of a Build. The chapter heading wording is Chris's to approve at this task.

- [ ] **Step 1: Write failing tests:** renders nothing for `[]`; with fixtures renders three cards and the `/work` link; the home page with the real `PROJECTS` has no "In the Making" text.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm run css-types && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 5:** Chris: e2e, commit.

### Task 8: Docs, review and acceptance

**Files:** create `docs/PHASE-05-IN-THE-MAKING.md`; update `CLAUDE.md` (portfolio layout; how to add a project: entry, photos as WebP in `public/work/<slug>/`, asset-register rows, `checkProjects`), `README.md`, `docs/ASSET-REGISTER.md` (portfolio row: process for each photo), `docs/SECURITY-REVIEW-CHECKLIST.md` (imagery and revocation rows), blueprint §15, §16.

- [ ] **Step 1:** Clean run in a fresh workspace copy: `npm ci && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 2:** Fresh whole-phase code review (most capable model); fix every finding test-first; rerun Step 1.
- [ ] **Step 3:** Chris: `npm run test:e2e`, commit, push; Vercel: About shows the portrait slot with "Image coming soon", no "Our Work" link, `/work` is 404; physical iPhone Safari: About layout, no sideways scrolling; optionally `/review/work` from the phone on the same Wi-Fi (slider by touch). Record; request acceptance.
