# CLAUDE.md — Osborn Renovations public website

Client: Osborn Renovations (owner John Osborn), Carlisle PA general contractor.
Builder: Chris Allen, Allen Code Co. (solo). Every "we" means Chris.

## Read first, every session

1. Read [OSBORN-WEBSITE-BLUEPRINT.md](OSBORN-WEBSITE-BLUEPRINT.md) in full before any plan or edit. It is the build authority for this website.
2. Read the doc for the current phase in [docs/](docs/) and the actual files you will touch.
3. Confirm the currently authorized phase in blueprint §15 (Build status). Work only inside it.

## Current phase

Phase 1 (Foundation and quality gates) was accepted by Chris on 11 December 2026 ([docs/PHASE-01-FOUNDATION.md](docs/PHASE-01-FOUNDATION.md)). Phase 2 (Osborn Grey design system, layout and navigation) was accepted by Chris on 14 December 2026: see [docs/PHASE-02-DESIGN-SYSTEM.md](docs/PHASE-02-DESIGN-SYSTEM.md), design in docs/superpowers/specs/2026-12-11-phase-02-design-system-design.md, plan in docs/superpowers/plans/2026-12-11-phase-02-design-system.md. Phase 3 (verified public content and editorial home) was accepted by Chris on 15 December 2026: see [docs/PHASE-03-PUBLIC-CONTENT.md](docs/PHASE-03-PUBLIC-CONTENT.md), design in docs/superpowers/specs/2026-12-15-phase-03-public-content-design.md, plan in docs/superpowers/plans/2026-12-15-phase-03-public-content.md. Phase 4 (Anatomy of a Build) was accepted by Chris on 16 December 2026 (Vercel and physical iPhone checks passed): see [docs/PHASE-04-ANATOMY-OF-A-BUILD.md](docs/PHASE-04-ANATOMY-OF-A-BUILD.md), design in docs/superpowers/specs/2026-12-15-phase-04-anatomy-of-a-build-design.md (approved), plan in docs/superpowers/plans/2026-12-15-phase-04-anatomy-of-a-build.md, direction in the prototype docs/design/2026-12-15-phase-04-prototype/ (reference only, never shipped). Package `three` 0.187.0 approved. Phase 5 (In the Making and portfolio) was accepted by Chris on 16 December 2026 (Vercel and physical iPhone checks passed): see [docs/PHASE-05-IN-THE-MAKING.md](docs/PHASE-05-IN-THE-MAKING.md), design in docs/superpowers/specs/2026-12-16-phase-05-in-the-making-design.md (approved), plan in docs/superpowers/plans/2026-12-16-phase-05-in-the-making.md. Phase 6 (estimate requests) was authorized by Chris on 16 December 2026: design in docs/superpowers/specs/2026-12-16-phase-06-estimate-requests-design.md (approved); packages `@supabase/postgrest-js` and `@supabase/storage-js` 2.120.1 approved (server functions and database tests only; Chris approved them on 16 December 2026 in place of `@supabase/supabase-js`, whose sign-in types fail the strict typecheck). Plan in docs/superpowers/plans/2026-12-16-phase-06-estimate-requests.md; database migrations in supabase/migrations (how to apply: supabase/README.md); `npm run test:db` runs against the TEST Supabase project only. Do not start a phase without Chris's go-ahead.

**Approved visual refinement (16 December 2026):** Built, Not Decorated, an extension of accepted Phases 2–5. Chris accepted Section 4 on 16 December 2026, completing all four sections; the service exhibits initially used approved image waiting slots, since replaced by three separately authorized photos. Local gates passed; physical iPhone Safari, the live Vercel deployment and formal review checks passed (Chris, 16 December 2026). See docs/BUILT-NOT-DECORATED-SECTION-04.md, docs/superpowers/specs/2026-12-16-built-not-decorated-design.md and docs/superpowers/plans/2026-12-16-built-not-decorated.md. Preserve all 17 verified services, the accepted 3D renderer, portfolio release checks and independent Phase 6 intake. The four-section visual refinement was accepted. Chris subsequently authorized only the color house-only opening still and 560 KiB homepage media budget; this amendment does not alter live Anatomy or authorize another section. Local gates passed; see docs/BUILT-NOT-DECORATED-OPENING-COLOR.md. Chris accepted the opening color still on 16 December 2026. Phase 6 remains independent and this acceptance does not authorize another phase or deployment.

**Authorized Anatomy reading refinement (16 December 2026):** Chris requested expanded homepage Anatomy information, compact desktop chapter spacing and the mobile stage below the reading pane. Keep the existing model/scene, assets, service destinations, stills, fallback and native navigation; the section alone changes. See docs/ANATOMY-READING-REFINEMENT.md and blueprint v1.0.19. Accepted by Chris on 16 December 2026; no additional phase or deployment authorized.

**Authorized homepage photography (16 December 2026):** Chris confirmed owner-cleared photography and authorized the kitchen, bathroom and basement images in existing homepage exhibits. Use only exact responsive derivatives authorized via `config/service-exhibit-releases.ts` and checked by `config/check-exhibit-photos.ts`; see blueprint v1.0.20-v1.0.21, docs/HOMEPAGE-EXHIBIT-PHOTOS.md and docs/ROUND-TWO-PHOTO-INTAKE.md. The three largest deferred exhibit variants must total <=300 KiB (60/120 KiB individual caps); initial 500/560 KiB and JS/3D budgets are unchanged. Keep the independent project release gate. Accepted by Chris on 16 December 2026. No deployment authorized.

**Approved Osborn in the Making concept (16 December 2026):** Read [docs/OSBORN-IN-THE-MAKING-GALLERY.md](docs/OSBORN-IN-THE-MAKING-GALLERY.md) before any gallery work. It is the implementation supplement (creative direction, private source catalog, route/data contract, desktop/mobile behavior, photo release workflow, performance and P0-P6 gates). P0 accepted; Chris explicitly approved P1 standalone publication scope and /work + /work/gallery/<service> contract. P1 built the catalog: 13 curated photos / 39 WebPs, checked by config/check-exhibition-photos.ts against the public-safe manifest and build-only releases; see docs/EXHIBITION-P1-CATALOG.md. Chris authorized P2 on 16 December 2026 and directed building on the committed gallery (commit c8d76e7): the 39 derivatives are in public/work/gallery/ and /work plus /work/gallery/<service> are in the production build. P2 was accepted by Chris on 16 December 2026: gate review, independent code review (7 minor findings, all fixed) and local gates done; tests/e2e/exhibition.spec.ts replaced the P1-only staging spec; Chris's Playwright run was clean and he reviewed the gallery on desktop and mobile, including the live Vercel deployment. P3 (interactive filmstrip) is next. Never copy raw source photos into public/. No case-study release requirements are relaxed. Keep original photos, consent and private inventory outside the repo. Stop after each named section.

**3D exhibition wall (17 December 2026):** Chris approved the wall direction from the prototype and the plan docs/superpowers/plans/2026-12-17-exhibition-wall.md (design docs/superpowers/specs/2026-12-17-exhibition-wall-design.md; decisions in .superpowers/sdd/2026-12-17-exhibition-wall/progress.md, local). Section 1 (all of John's photos: 102 in Kitchens 43, Bathrooms 33, Basements 25, Other work 1, after leaving out 8 repeats and the two brick ranch exteriors, which are not Osborn's work) was accepted by Chris on 17 December 2026. Sections 2 (the wall) and 3 (review and records) were built while Chris was away; acceptance requested: Chris runs the full Playwright suite (including mobile WebKit) and checks desktop, phone and Vercel. No case study is implied by the gallery; no deployment authorized.

**The Detail Room — Services refinement (17 December 2026):** Chris approved the architectural specification book concept and authorized starting implementation. Read [docs/superpowers/specs/2026-12-17-detail-room-design.md](docs/superpowers/specs/2026-12-17-detail-room-design.md) and [docs/superpowers/plans/2026-12-17-detail-room.md](docs/superpowers/plans/2026-12-17-detail-room.md). Section 1: editorial opening and five-division native schedule; all 17 verified services and existing `/services#<slug>` destinations are preserved. `app/content/service-divisions.ts` resolves the groups from `services.ts` and fails on incomplete/duplicate/unknown mappings. `tests/e2e/detail-room.spec.ts` covers navigation, anchors, responsive and no-script behavior. No new renderer, package, imagery, service-detail route, gallery/intake alteration or deployment. Chris authorized starting Section 2 after the Section 1 handoff (not confirmation of physical, Vercel or formal review gates). Section 2A: three original dimensionless Transform specimens in app/detail-room/geometry.ts and transform-specimens.ts, ServiceSpecimen component, local-only /review/detail-room; see docs/DETAIL-ROOM-SECTION-02A.md. Chris approved the visual direction and authorized Section 2B on 17 December 2026. All 17 specimens are available in the local review build, with 68 anchored explanations, sloped geometry and checked coverage in app/detail-room/catalog.ts. The four additional model files are build-specimens.ts, protect-specimens.ts, systems-specimens.ts and finish-specimens.ts. Chris also explicitly requested new homepage and Services introductions using Carlisle, PA, and the surrounding areas, without staffing details; the verified service radius and intake contract remain unchanged. See docs/DETAIL-ROOM-SECTION-02B.md. Chris authorized Section 3 on 17 December 2026 by directing continuation after the Section 2B handoff; external checks were not thereby confirmed. The existing /services route now integrates all 17 specimens through app/components/services/DetailRoom.tsx and app/detail-room/selection.ts: native service/division fragments, a single selected board, desktop rail and mobile inline reading; URL state is authoritative. ServiceSpecimen supports selected-board or static reading mode, and CSS :target coordinates the layout before native anchor scrolling (with Router state for stale targets). Only the lead drawing is prerendered; all 68 explanations are present in HTML, and other drawings are projected from compact route-local data without a new renderer or request. The all-board comparison remains local-only at /review/detail-room; that route is excluded in production. See docs/DETAIL-ROOM-SECTION-03.md. Section 3 acceptance requested; Section 4 release review requires further authorization.

**Gallery full-photo correction (18 December 2026):** Chris paused The Detail Room Section 4 to fix the desktop and mobile full photograph link. Both the wall and filmstrip use `app/components/work/FullPhotoLink.tsx`: a native dialog with a visible Close photograph button, Escape dismissal and focus restoration. Keep the native released image URL for unenhanced or modified clicks, no full-size download until opened, and preserve the selected gallery photo and route. See docs/GALLERY-FULL-PHOTO-CORRECTION.md. Section 4 remains paused. Chris separately authorized fixing the Filmstrip hover regression; canvas data-wall-motion now reflects pending/settled real drawing, and the test waits for settlement and verifies an actual hover without motion elsewhere. See docs/GALLERY-HOVER-CORRECTION.md.

**Launch (21 December 2026):** Chris directed that johnosbornrenovations.com go live today, without the Phase 6 form. The search-opening code is built; the domain, DNS and live checks are recorded in [docs/PHASE-08-LAUNCH.md](docs/PHASE-08-LAUNCH.md), including the Phase 8 items not yet done.

**Logo in John's colors and photo round three (24 December 2026):** Chris supplied the client's color eagle (red #E8401A, gray #525854, yellow #F0C505, white), which replaces the one-color eagle in both wordmarks, the favicon and the home-screen icon; the lettering is unchanged. 35 new photos joined the gallery, now 137: Kitchens 50, Bathrooms 53, Basements 25, Other work 9. Five older rooms (inventory G36-G40) are held until Chris confirms whether they are before photos. The physical phone, full Playwright and live-site checks are Chris's.

**Portrait, homepage kitchen and blueprint color (24 December 2026):** John's portrait is on About (`public/about/john-osborn-720.webp`, his living room replaced by a plain gray backdrop); no image slot is waiting. The homepage kitchen exhibit is now photo G06 (REL-2026-141). The two drawings in the home page's "What can we build for you?" section are blueprint sheets, using `--blueprint-paper` and `--blueprint-line`, which only `ServiceExplorer.module.css` may use (unit test).

**Promise color and Area line (24 December 2026):** John's promise at the foot of the home page is new-lumber yellow (`--new-lumber`). Chris extended the same color that night to the home page headline, the borders of the Anatomy chapters' service links, and the page links in the header, phone menu and footer. Granite and graphite only, and only in the files the unit test lists. The contact block's Area line (Home and About) reads "Carlisle, PA and surrounding areas" (`SERVICE_AREA_LABEL`); the verified 30-mile fact and the structured data are unchanged. Chris confirmed the 3D house stays as it is.

**Home in the header (25 December 2026):** at Chris's request, "Home" is the first item in the header and phone menu (`HEADER_NAV` in `nav-items.ts`); the wordmark still leads home. The footer keeps `PRIMARY_NAV`, without Home.

**A color for every trade on Services (24 December 2026):** Chris picked this from three mockups. Each of the five service divisions has its own color (`--division-<id>` in `tokens.css`: teal, brick, blue, plum, green) on its plate, full-width heading band, service names and drawing. `app/styles/divisions.css` maps `data-division="<id>"` to that color and its shades; components read only `--division-*`, `--on-division` and `--surface-*` and never name a division color directly, and drawings without a division (none today) fall back to the greys. Services page and its local review only. The unit test checks every text pairing; `tests/e2e/detail-room.spec.ts` checks that plate, band, names and markers match. A new division needs a token, a mapping, and a place in `--division-spectrum`. Wording, services, anchors and routes are unchanged.

**Sawdust behind the Anatomy chapters (24 December 2026):** each of the seven chapters in "From the ground up" has its own sawdust layer (`.sawdust` in `AnatomySection`), clipped to that chapter so none runs into the next. Two lazy pictures in `public/textures/` (180 KiB cap together, tested on their own and not counted in the 500 KiB first-visit budget; being lazy they never delay the opening, but desktop Chrome fetches them soon after the page opens because the section is close), varied per chapter by CSS. The mask and text shadow keep the words readable; an e2e test measures it at three widths, so rerun `tests/e2e/anatomy.spec.ts` after changing either. The 3D house is unchanged.

## Hard rules (non-negotiable)

- **Never guess.** This is a live client build, not a playground. When asked to check something, look at the actual files and report only what they show. If a detail, client fact, contract or asset is missing, stop that piece of work and ask.
- **Git:** never create branches, commit, push, merge or deploy. Chris does all Git and releases himself.
- **No error suppression:** no `@ts-ignore`, `@ts-expect-error`, `as any`, unsafe casts, `eslint-disable`, `ignoreBuildErrors`, or skipped/weakened checks. Fix root causes.
- **No fakes:** no mock data, placeholder content, fake success states, TODO implementations, invented Osborn facts (reviews, prices, years in business, licenses, locations), or generated images presented as real Osborn work.
- **Complete files**, not snippets or diffs, unless Chris asks for a diff.
- **Work in named sections and stop between each** for Chris to confirm. Smallest safe change; don't refactor what wasn't asked.
- **Code-review findings are all fixed** — including "minor" ones. Nothing is deferred or ignored.
- **Packages:** approved selections only (blueprint §03, D02). No new dependency, renderer, UI kit, analytics, AI SDK, provider or model change without Chris's approval. Verify exact compatible versions before installing.
- **No machine-wide changes** (global Node, global npm packages, system settings) without Chris's permission.
- **AI:** none in this website's scope. If AI is ever approved, providers are OpenRouter or Ollama only — never the Anthropic API/SDK directly.
- **Secrets and data:** no secrets in Vite client variables, browser bundles, source maps, logs or the repo. No Contractor OS database access, keys, shared auth or app source in this repo. No client PII in URLs, analytics or logs.
- **Website facts and wording:** every Osborn fact comes from `app/content/company.ts` (sources in docs/CONTENT-SOURCES.md) and was confirmed by John Osborn. John has given standing approval to Chris's changes, so Chris approves the wording; there is no separate approval step (Chris, 2026-12-15). Never invent a fact; ask Chris.
- **Image slots (Chris, 2026-12-16):** an image slot whose photo has not been supplied shows "Image coming soon". This is the only placeholder allowed, now and in future; text is never a placeholder.
- **Assets:** never publish a client photo, logo, font or other asset without recorded permission and provenance in [docs/ASSET-REGISTER.md](docs/ASSET-REGISTER.md).
- **Supabase (approved for Phase 6, the website's own projects only):** reviewed SQL migrations, RLS on every table, explicit grants to `service_role` for every new table (the project does not grant them automatically), private storage, direct access-denial tests (`npm run test:db`), no secret key in the browser.

## Workflow

Use the superpowers skills workflow (brainstorming → writing-plans → executing-plans / test-driven-development → requesting-code-review → verification-before-completion).

For each section:
1. Read relevant files, dependencies, callers and contracts first.
2. Make the change.
3. Read the changed files back.
4. Run the real checks: lint, strict typecheck, relevant tests, optimized production build, and affected mobile/browser checks.
5. Fix every failure at the root before claiming done. If something cannot be verified, say so.
6. Record physical iPhone Safari results separately from emulation; never claim device results from emulation.

## Handoff report (end of every section/phase)

- Phase and status (planned / in progress / blocked / acceptance requested / accepted by Chris).
- Exact paths of files created, changed and deleted, and why.
- Commands run with exit codes and results; failures and root-cause fixes.
- Blueprint gate-by-gate status, known limitations, unverified items, out-of-scope findings.
- Then stop for Chris.

## Keeping this file current

Update this CLAUDE.md whenever a change calls for it: new scripts or commands, an approved toolchain/version matrix, new docs to follow, a phase change, or a new locked decision. Keep blueprint §15 Build status and §16 Amendment history in step with accepted changes.

## Stack (approved, D02)

Node 24 LTS, npm, React + React DOM, Vite, strict TypeScript, React Router framework mode with prerendering, ESLint, Vitest, Playwright. Independent Vercel deployment; Vercel Node functions only when the Phase 6 intake is approved. Not Next.js.

Exact versions are in README.md (Toolchain) and package.json. TypeScript stays on 6.0.x until typescript-eslint supports 7.

Commands (full table in README.md):
- `npm ci`: install exactly from the lockfile (run first whenever switching between Windows and Linux)
- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:build`: Claude's gates; `npm run verify` runs all four
- `npm run test:e2e`: Playwright; builds and serves both the production build (desktop Chromium + emulated iPhone 15 WebKit) and the review build (menu tests); Chris runs it on Windows
- `npm run build`: static output in `build/client`; `npm run dev`: dev server
- `npm run css-types`: regenerates the `X.module.d.css.ts` declaration next to every CSS Module; run it after adding or renaming a class (typecheck fails while any is missing or stale)
- `npm run build:review`: local-only build in `build-review/` that adds `/review/navigation`, where every nav item has a destination, `/review/anatomy?stage=0..6` (one 3D stage, used to render the stills), `/review/work` and `/review/detail-room` (all 17 completed specimen illustrations for local visual review); view it with `node tests/e2e/serve.ts build-review/client 4174` (add `0.0.0.0` to open it from a phone on the same Wi-Fi). Never deploy it (it is gitignored, and a build-output test proves production contains none of it)

- `npm run stills [browser path]`: renders the 14 Anatomy stills into `public/anatomy/` from the review build (run `npm run build:review` first). Rerun after any change to the model, its colours or its lighting (also regenerate the opening variants with node scripts/render-opening-stills.ts after the review build), and check each still stays ≤ 120 KiB (build-output test)

The project does not use Prettier or any other formatter: never run one (it rewraps lines the project keeps longer).

Project layout:
- `app/site-routes.ts`: the only list of prerendered paths (home, every entry in `CONTENT_PAGES`, 404). Add a path only when its approved route and content exist.
- `app/content/`: `company.ts` (every Osborn fact; sources in docs/CONTENT-SOURCES.md), `pages.ts` (`CONTENT_PAGES`: published content pages, which drive routes, prerendering and navigation), page copy (`home.ts`, `services.ts`, `about.ts`, `privacy.ts`, `accessibility.ts`, `text-page.ts`) and `structured-data.ts` (home-page JSON-LD from verified facts only). To publish a page: add its copy and route file, then its `CONTENT_PAGES` entry.
- `app/components/content/`: ContactBlock, ProcessSteps, TextPage (Privacy and Accessibility)
- `app/content/anatomy.ts`: the Anatomy chapters (`BEATS`), section copy and caption (`ANATOMY`), trade legend
- `app/anatomy/`: the 3D. `progress.ts` (scroll → progress 0–6), `house/` (the house as data, 2,848 pieces), `palette.ts` (every model colour), `timeline.ts` and `placement.ts` (pure functions of progress), `scene.ts`, `engine.ts` (renderer lifecycle), `frame-policy.ts`, `load.ts` (the only dynamic import), `stills.ts`
- `app/components/anatomy/`: AnatomySection (chapters, sticky stage, stage buttons), AnatomyStage (blueprint drawing, live 3D or still; Show stills / Show in 3D / Try 3D again), BlueprintSketch, useAnatomyProgress
- `app/content/photos.ts` (Photo, IMAGE_COMING_SOON, PHOTO_SIZES) and `app/components/content/ImageSlot.tsx`: every image slot, a photo or "Image coming soon"
- `app/content/service-exhibits.ts` and `app/components/services/ServiceExhibits.tsx`: the three lead-service exhibits, using existing service copy and explicitly selected published project gallery photos or separately authorized homepage-only photos; the build validates each selection. Waiting slots are approved until photography is released.
- `app/content/projects.ts` (PROJECTS, checkProjects, assertPublishable, cardPhoto, workPaths) and `app/content/project-releases.ts` (release IDs, read only by the build); `config/check-photos.ts` (photo files and asset-register rows, checked at build time)
- `app/components/work/`: WorkGrid, ProjectPage, BeforeAfter (+ comparison.ts), InTheMaking; routes `work.tsx`, `work-project.tsx` (published only once projects exist), `review-work.tsx` (review build only)
- Photographic exhibition (P2): `app/content/exhibition.ts` (`EXHIBITION`, public-safe collections), `app/content/exhibition-routes.ts` (gallery route slugs; the only gallery module the site shell imports), `app/content/work.ts` (`WORK_PAGE`, `GALLERY` copy), `app/components/work/PhotoExhibition.tsx` and route `work-gallery.tsx` (`/work/gallery/<service>`); `config/exhibition-releases.ts` (build-only authorizations and SHA-256, never imported by `app/`) and `config/check-exhibition-photos.ts` (fail-closed gate run by `react-router.config.ts`). Gallery files live only in `public/work/gallery/`; withdrawal steps are in docs/EXHIBITION-P1-CATALOG.md (P2 item 5). Browser checks: `tests/e2e/exhibition.spec.ts`.
- Exhibition wall: `app/gallery/` (`layout.ts` pure layout maths, `capability.ts` `useWall()` device check, `engine.ts` the three.js wall, `load.ts` its only import) and `app/components/work/GalleryWall.tsx` (`Exhibition` chooses the wall or the `PhotoExhibition` viewer; the viewer is the prerendered page and the fallback for phones below 56em, reduced motion, no WebGL, under 4 cores or 4 GB, or a failed start). Copy in `app/content/work.ts` (`WALL`). Frame colours come from the palette tokens at run time; no hex in `app/gallery` (unit test). Browser checks: `tests/e2e/exhibition-wall.spec.ts`; the viewer specs run with reduced motion so they keep testing the viewer.
- Collections are not tied to services: `ExhibitionCategory` has `slug`, `name` and `service` (a published service or null); the gallery route list is `EXHIBITION_SLUGS` in `app/content/exhibition-routes.ts`. A collection of one photo shows no strip.
- `public/anatomy/`: the 14 generated stills (asset register), inserted only by script when shown
- `app/routes.ts`, `app/root.tsx`, `app/routes/`: routes and pages. `root.tsx` wraps every page in the site shell (skip link, header, one `main`, footer) unless the route exports `handle = { siteShell: false }` (only the review page)
- `app/styles/`: `tokens.css` (the only file with hex colours), `materials.css`, `typography.css`, `motion.css`, `responsive.css`, `global.css`; textures and their measured `manifest.json` in `app/styles/textures/`
- `app/components/ui/` (Surface, DisplayHeading, Kicker, ButtonLink) and `app/components/navigation/` (nav registry, header, phone menu, footer)
- `app/site-config.ts`: `CLIENT_PORTAL_URL`, null until a verified https portal address is approved (Phase 7)
- `config/build-mode.ts`: `IS_REVIEW_BUILD`, read only on the Node side (route table and build config)
- `config/finalize-static-output.ts`: build step that creates the root `404.html` and removes the SPA fallback
- `tests/unit/`, `tests/build-output/`, `tests/e2e/`: Vitest unit, Vitest build-output, Playwright
- `vercel.json`: static Vercel deployment of `build/client`, no rewrites
- Relative TypeScript imports use explicit `.ts`/`.tsx` extensions.
- Search: every published page is open to search and carries one canonical link (`canonicalLink` in `app/site-config.ts`, on `SITE_ORIGIN` https://www.johnosbornrenovations.com); the not-found page keeps `noindex` permanently. The build writes `sitemap.xml` and `robots.txt` from `PRERENDERED_PATHS` (`config/write-discovery-files.ts`), and `vercel.json` sends `X-Robots-Tag: noindex` on every `.vercel.app` address (launch, 21 December 2026; see docs/PHASE-08-LAUNCH.md).
- `engines.node` is `>=24 <25` (Vercel picks its own Node 24 patch); `.nvmrc` pins 24.24.0 locally.
- Implementation decisions and the Vercel preview checklist are in docs/PHASE-01-FOUNDATION.md.

Environment: Chris works on Windows 11 with PowerShell, VS Code and GitHub Desktop.

## Who runs what

- **Claude** writes the files and runs install, lint, strict typecheck, unit tests and the production build in its Linux shell (this folder is mounted there).
- **Chris's Windows runtime:** Node 24.24.0 via nvm-windows, npm 11.21.3 (confirmed 2026-12-11).
- **Chris** runs the major test suites (full Playwright/browser runs, physical iPhone checks) on Windows, and does all Git: he adds the repo to Git and commits once the files are set up.
- **Claude's Linux runtime:** Node 24.24.0 + npm 11.21.3 (same as Chris's Windows), installed only inside Claude's workspace (not on Chris's machine). If it's missing in a new session, recreate it outside this folder:
  `mkdir -p $HOME/tools/node24 && npm install --no-save --prefix $HOME/tools/node24 node@24.24.0 npm@11.21.3`
  then put `$HOME/tools/node24/node_modules/.bin` first on PATH and confirm `node --version` (v24.24.0) and `npm --version` (11.21.3) before running anything.
- **Machines:** Chris is working on his laptop (folder `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`) from 14 December 2026. His desktop holds an older uncommitted copy: discard it before pulling there.
- **node_modules is platform-specific.** Some build tools ship separate Linux and Windows binaries. The lockfile covers both, so whoever switches sides runs `npm ci` first: Chris before his Windows test runs, Claude before its Linux checks. `node_modules/` is never committed.

## Server code (Phase 6)

- Vercel functions live in `api/` (one thin file each) and their logic in `server/intake/` (tested with in-memory stores in `tests/unit/intake-accept.test.ts`; the real Supabase store in `tests/db/`).
- Server code, and the `app/intake/` files it shares with the browser, import with `.js` endings, never `.ts`: Vercel compiles each file to JavaScript and keeps import paths as written. ESLint enforces it, and `app/intake/` files take no imports from the rest of `app/`.
- Browser code never imports `server/` (ESLint), and the build-output test fails if server code or key names reach `build/client`.
- Server settings come from Vercel environment variables only (README, Environment contract). A missing setting makes the functions answer 503 and save nothing.
- Logs carry a stage and an error name or code only: never what a visitor typed.

## Brand and design system (Phase 2)

Osborn's identity is grey (John's crew calls him "Osborn grey"). The Osborn Grey palette (Chris, 11 December 2026): graphite #242526, granite #393A39, steel #565857, osborn-grey #828480, pewter #B4B6B2, concrete #D6D5D0, chalk #F0EFEB, plus the real Osborn wordmark: chalk or graphite lettering with the eagle emblem always in John's own colors (Chris, 24 December 2026), never recoloured. Headlines Antonio 700, body Hanken Grotesk, both self-hosted. Allen Code Co.'s orange (#f97316) is Chris's own brand and is **not** used on this client site. Any accent colour needs Chris's approval.

Rules for every page and component:
- Hex colours exist only in `app/styles/tokens.css` (test-enforced). Everything else uses the tokens.
- Every section is a material (`Surface material="granite|steel|concrete|paper|graphite"`) and takes its text, muted-text, rule and focus colours from it (`--on-surface`, `--on-surface-muted`, `--surface-rule`, `--surface-focus`). Components never choose text colours on their own. A new text/surface pairing must pass the contrast test, including the measured texture extremes.
- A changed texture must be re-measured and its manifest entry updated; the test fails on any hash mismatch.
- Component styles live in the component's `.module.css` with a generated declaration (`npm run css-types`).
- Buttons are square, at least 44 × 44 px, with a visible focus ring on every surface; control borders use `--surface-control`; motion is off under reduced motion.
- Breakpoints that depend on text width are in em (the header switches at 64em), so they follow the visitor's default font size. `MobileMenu`'s `DESKTOP_QUERY` must match the header's breakpoint.
- The home page is about 5 KiB under its 500 KiB fonts-and-images budget (README "Build baseline"): any new texture, font weight or above-the-fold image needs something else to shrink first.
- A navigation item appears only when its destination exists (`availableNavItems`); never add a link to a page that is not published.
- Phones show a compact "Call" link beside Menu (the "Call or text" nav item); the footer shows the phone, "Carlisle, PA" and the line `PA Home Improvement Contractor Registration PA080439 · Insured` on every page.

## Portfolio rules (Phase 5)

- Image slots use `ImageSlot`: a supplied photo, or "Image coming soon" (the only placeholder allowed). A new waiting slot is added to the pending-slots list in `tests/build-output/static-output.test.ts`.
- A project is published only with John's real details, his release and the homeowner's consent. Release and consent are recorded privately; `project-releases.ts` holds only IDs (`REL-YYYY-NNN`, never names or dates) and must never be imported by page or component code (unit test).
- Project data is public: town only ("<Town>, PA"), never a homeowner name, street address, exact date, price or private link. The build stops on any `checkProjects` problem.
- Every supplied photo is WebP under `public/work/<slug>/`, has alt text and a caption, and its `public/work/<slug>/<file>` path has a row in docs/ASSET-REGISTER.md before it ships (build check).
- A before/after comparison only for a real matched pair with both photos supplied.
- To unpublish: clear any reference to the project in `app/content/service-exhibits.ts` (set `selection: null` and restore the pending-slot test entry), delete the project entry, its release record and its photos, then rebuild.
- Stand-in content lives only in tests and in the review-build route `/review/work`, labelled as a layout check.

## Adding photos to the gallery (a new section from John)

The originals stay in `C:\workspace\OSBORN-RENOVATIONS-PHOTOS` (private, read-only); the source list and exporter are local and gitignored in `.superpowers/gallery/` (`sources.json`, `export.py`, `srgb.icc`).
1. Add each new photo's inventory row (sorted folder + `photo-inventory.csv`, as John's earlier batches).
2. In `sources.json`, add one entry per photo: `inventoryId`, `collection`, `publicId` (kebab-case, unique), `label`, `caption`, `alt` (written from what the photo shows; Chris approves wording). For a new collection, add `{ slug, name, service (published service or null), featuredPhotoId }` to `collections` and its slug to `EXHIBITION_SLUGS`. Add `crop` (left, top, right, bottom as fractions) only to remove something that is not the work, such as a finger over the lens. Leave `authorization` out: the export assigns the next `REL-2026-NNN`.
3. Run `python3 .superpowers/gallery/export.py` from the repo root (needs Python 3 + Pillow; `--photos <folder>` if the originals are elsewhere). It writes the WebPs, `app/content/exhibition.ts` data, `config/exhibition-releases.ts` and the asset-register rows between the gallery markers; re-running with an unchanged list rewrites nothing. Photos already released keep their exact files (only wording follows the list); `--reencode` re-encodes them, which changes published files, so use it only on purpose. It reports any stale file for removal.
4. Update the collection counts pinned in `tests/unit/exhibition.test.ts` and, for a new collection, the gallery paths in the route tests and `WORK_PAGE.galleryDescription`.
5. Run `npm run verify` (the release gate checks every file, digest, size cap and register row).
To withdraw a photo: remove its entry, re-run the export, delete the files it reports as stale, run verify.

## Anatomy of a Build rules (Phase 4)

- The 3D is an illustration, never presented as an Osborn project: the caption "Illustration, not an Osborn project" stays on the stage at all times.
- Model and scene colours live only in `app/anatomy/palette.ts` (a unit test forbids colours elsewhere in `app/anatomy`). The four trade colours must equal the page tokens `--trade-hot`, `--trade-cold`, `--trade-power`, `--trade-air` (test-pinned).
- After any change to the model, its colours or its lighting: `npm run build:review`, then `npm run stills`, and record the regenerated stills in docs/ASSET-REGISTER.md if their description changes.
- three.js loads only through `app/anatomy/load.ts` and `app/gallery/load.ts`; no page's first download may include it (build-output tests for home and every gallery page). The 3D chunk budget is 250 KiB gzip; no model files.
- Nothing may block the page while the 3D starts: no reflection maps (PMREM/RoomEnvironment froze the page for about a second), shaders compile in the background, and an e2e fails any freeze over 500 ms.
- Draw only while the build is moving, on screen and in a visible tab; release every WebGL context on leave (e2e counts them). Placement is computed from progress alone, never step by step.
- The stage's `data-anatomy` is `stills`, `loading` or `live`, and never `live` without a canvas.
- Stage chapters and their service links come from `app/content/anatomy.ts`; a chapter may link only to a published service.

## Public content rules (Phase 3)

- Never write "licensed"/"licenced", "fully insured", "BBB", "accredited", ratings, stars, reviews or prices (a build-output test scans every page). Say "registered and insured". The BBB is mentioned only once Chris supplies the public profile link.
- The email (`john@johnosbornrenovations.com`) appears only when `COMPANY.email.verified` is true; Chris sets it after confirming the mailbox sends and receives.
- John's mailing address is private and never stored in this repository. Location on the site is "Carlisle, PA" only; the JSON-LD has no street address or postal code.
- Downtown Harrisburg is not served (John); it is not stated on pages and belongs to the Phase 6 estimate form.
- The Privacy page must stay true: if the site ever adds a form, analytics, cookies or an outside script, update `app/content/privacy.ts` first (the build-output test fails on cookies or outside scripts).
- Project photos and John's photo only after an asset-register entry (see Portfolio rules).

## Related, separate product

Contractor OS — Osborn's licensed business app — lives in the separate `Osborn-Renovations-Primary` repo. It is reference-only from here: never modify it from this repo, and the website must build, run and deploy without it (blueprint §07).
