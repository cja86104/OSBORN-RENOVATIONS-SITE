# Phase 4 — Anatomy of a Build Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A scroll-driven, full-colour 3D house on the home page that builds from a chalk blueprint to a finished house at dusk, with real text, service links, stills fallback and a clean resource lifecycle.

**Architecture:** The house is pure data (`app/anatomy/house/`: pieces with stage, position, size, material key) built from the prototype's geometry. A three.js scene module turns pieces into instanced meshes and places them from one progress value (0–6) through pure timeline functions. A lazily imported engine owns the renderer, render-on-demand loop and disposal; the React section owns chapters, stage buttons, modes and the scroll-to-progress mapping.

**Tech Stack:** React 19.3.1, React Router 8.5.4 (ssr:false, prerender), Vite 8.4.2, TypeScript 6.0.3 strict, three 0.187.0, Vitest 5.1.2, Playwright 1.66.0.

**Spec:** docs/superpowers/specs/2026-12-15-phase-04-anatomy-of-a-build-design.md (approved by Chris, 15 December 2026). Visual reference: docs/design/2026-12-15-phase-04-prototype/anatomy-prototype.html (geometry, colours, camera keys, timing).

## Global Constraints

- Packages: `three` 0.187.0 and `@types/three` 0.187.0 (dev), exact, nothing else.
- CLAUDE.md hard rules: no `as` (any kind), `@ts-*`, `eslint-disable`; no placeholders; complete files; hex only in `tokens.css` for CSS (model colours in `app/anatomy/palette.ts` as numbers); components take text colours from their surface; stop after each task for Chris.
- Home order: granite opening → Anatomy of a Build → steel promise → concrete services → paper process → paper contact. The opening never waits for the 3D.
- Beats, in order: The plan, Foundation, Framing, Roof and walls, Systems, Finishes, Complete. Stage buttons: the six after The plan.
- New services after the lead three, in order: New home construction (`new-homes`), Plumbing (`plumbing`), Electrical (`electrical`), Heating and air (`heating-and-air`). 17 services total.
- Caption on the stage at all times: `Illustration, not an Osborn project`.
- Progress 0–6 follows scroll; scrolling up takes the house down; a stage button scrolls the page to its chapter. Anchor line: 62% of viewport height, 86% below 56em.
- 3D chunk loads only in the browser when the section is within one viewport; initial home JavaScript stays ≤ 200 KiB gzip and never references the 3D chunk; 3D chunk ≤ 250 KiB gzip; no model downloads.
- Stills are inserted by script only, never in prerendered HTML; the 500 KiB fonts-and-images budget test is unchanged.
- No 3D when WebGL is missing, Save-Data is on, or the visitor chose "Show stills"; context loss → stills with "Try 3D again".
- Reduced motion: no drop, no camera easing, cross-fade dusk.
- Device pixel ratio ≤ 2 (≤ 1.5 below 56em); shadow map 2048 desktop, 1024 below 56em.
- Stage element carries `data-anatomy="stills" | "loading" | "live"`.
- Trade tokens: `--trade-hot`, `--trade-cold`, `--trade-power`, `--trade-air`.
- iPhone frame-time numbers: recorded exception (Chris judges by eye). Desktop Chromium frame time is recorded in e2e as a guard.
- Claude runs `npm run verify` and `npm run build:review` on Linux; Chris runs `npm ci` and `npm run test:e2e` on Windows and does all Git.

## Review Focus

1. A fast fling or a stage-button jump mid-animation: the model settles on the stage the scroll position says, with no stale pieces (placement is computed from progress alone, never incrementally). Pinned in Task 5 (`applyProgress` jump test) and Task 6 (e2e button jump).
2. Phone rotation and Safari's URL bar changing the viewport height: canvas resizes without stretching or sideways scrolling. Pinned in Task 6 (e2e viewport change).
3. Leaving the home page while the 3D chunk is still downloading: no renderer or canvas created after leaving, no errors. Pinned in Task 6 (e2e leave-before-load).
4. Arriving with the page already scrolled into the section (Back, reload): the right stage shows immediately. Pinned in Task 6 (e2e arrive mid-section).
5. Tab hidden or section scrolled out of view: no frames rendered. Pinned in Task 6 (`shouldRender` unit test).

---

### Task 1: Package and the four new services

**Files:**
- Modify: `package.json`, `package-lock.json` (via `npm install --save-exact three@0.187.0` and `npm install --save-exact --save-dev @types/three@0.187.0`)
- Modify: `app/content/services.ts`, `docs/CONTENT-SOURCES.md`, `README.md` (toolchain table)
- Test: `tests/unit/home-content.test.ts`, `tests/unit/services-page.test.tsx`

**Interfaces:**
- Produces: `SERVICES` with 17 entries; slugs `new-homes`, `plumbing`, `electrical`, `heating-and-air` at indexes 3–6.

- [ ] **Step 1: Failing tests.** In `home-content.test.ts` the names list becomes the 17 names: the lead three, then `"New home construction"`, `"Plumbing"`, `"Electrical"`, `"Heating and air"`, then the existing ten in their current order; lead slugs unchanged. In `services-page.test.tsx` add: every new slug renders an `id="<slug>"` heading on /services.
- [ ] **Step 2:** `npm run test` → FAIL on the services list.
- [ ] **Step 3:** Install both packages exact. Add the four services with one-sentence summaries from the spec's facts only (no materials, codes, brands or licence words). Add CONTENT-SOURCES rows (source C, 15 December 2026: John does complete new builds and every aspect of a build; Chris confirmed the four services). README toolchain gets `three` / `@types/three` 0.187.0.
- [ ] **Step 4:** `npm run verify` → exit 0 (the forbidden-claims scan covers the new copy).
- [ ] **Step 5:** Stop for Chris (`npm ci`, `npm run test:e2e`, commit).

### Task 2: Beats, copy and the progress model

**Files:**
- Create: `app/content/anatomy.ts`, `app/anatomy/progress.ts`
- Test: `tests/unit/anatomy-content.test.ts`, `tests/unit/anatomy-progress.test.ts`

**Interfaces:**
- Produces:
  - `type BeatId = "plan" | "foundation" | "framing" | "envelope" | "systems" | "finishes" | "complete"`
  - `interface Beat { readonly id: BeatId; readonly number: string; readonly title: string; readonly chip: string | null; readonly text: string; readonly services: readonly string[] }` (services are slugs)
  - `BEATS: readonly Beat[]` (7, plan first, plan.chip null)
  - `ANATOMY: { readonly kicker: string; readonly heading: string; readonly intro: string; readonly caption: "Illustration, not an Osborn project" }`
  - `const STAGE_COUNT = 6`
  - `anchorRatio(viewportWidth: number, emPx: number): number` → 0.86 when width < 56 × emPx, else 0.62
  - `progressFromChapters(tops: readonly number[], heights: readonly number[], anchor: number): number` (chapters after The plan; 0–6)
  - `stageIndex(progress: number): number` → `Math.min(5, Math.floor(progress))`, 0 below 0
  - `scrollTargetForStage(index: number, chapterTop: number, chapterHeight: number, anchor: number, scrollY: number): number` (lands at 0.62 of the chapter, 0.97 for the last)

- [ ] **Step 1: Failing tests.**
  - Content: 7 beats in spec order with numbers `00`–`06`; chips exactly `["Foundation","Framing","Roof & walls","Systems","Finishes","Complete"]`; every service slug exists in `SERVICES`; Systems links `["plumbing","electrical","heating-and-air"]` and its text names plumbing, electrical, and heating and air (the model's labels are never the only place they appear); plan links none; no text matches the forbidden-claims pattern used in `home-content.test.ts`.
  - Progress: `progressFromChapters([900,1700],[800,800],500)` → 0; tops `[-300,500]`, heights `[800,800]`, anchor 500 → 1; tops `[100,900]`, anchor 500 → 0.5; all six chapters above the anchor → 6; `stageIndex(6)` → 5, `stageIndex(-1)` → 0, `stageIndex(3.99)` → 3; `anchorRatio(390,16)` → 0.86, `anchorRatio(1280,16)` → 0.62, `anchorRatio(1000,20)` → 0.86; a stage-button target lands so that `progressFromChapters` of the resulting layout equals `index + 0.62`.
- [ ] **Step 2:** `npm run test` → FAIL (modules missing).
- [ ] **Step 3:** Implement. Copy from the prototype's chapters, adjusted to the spec's beat names; Chris approves wording at this stop.
- [ ] **Step 4:** `npm run verify` → exit 0.
- [ ] **Step 5:** Stop for Chris.

### Task 3: The section on the home page (no 3D yet)

**Files:**
- Create: `app/components/anatomy/AnatomySection.tsx` (+ `.module.css`), `app/components/anatomy/useAnatomyProgress.ts`, `app/components/anatomy/BlueprintSketch.tsx` (inline SVG of the house outline), `app/anatomy/house/dimensions.ts`, `app/anatomy/house/blueprint.ts`
- Modify: `app/routes/home.tsx` (insert after the opening), `app/styles/tokens.css` (trade tokens), `tests/unit/design-tokens.test.ts`
- Test: `tests/unit/anatomy-section.test.tsx`, `tests/unit/routes-render.test.tsx`, `tests/build-output/static-output.test.ts`, `tests/e2e/anatomy.spec.ts`

**Interfaces:**
- Consumes: `BEATS`, `ANATOMY`, `progressFromChapters`, `anchorRatio`, `stageIndex`, `scrollTargetForStage` (Task 2).
- Produces:
  - `HOUSE` in `dimensions.ts`: the prototype's constants (`X0,X1,Z0,Z1,SILL,F1,F2,EAVE,RIDGE,WALL_T`, `OPENINGS` per wall per floor, `WALLS`).
  - `blueprintLines(): readonly [Vec3, Vec3][]` with `type Vec3 = readonly [number, number, number]` (the prototype's chalk outline: footprint, walls, gables, roof, openings, porch).
  - `AnatomySection({ stage }: { stage?: ReactNode })`: the granite band with chapters, stage buttons and a stage slot; renders `BlueprintSketch` in the slot when no `stage` is given. The stage element has `data-anatomy="stills"` and the caption.
  - `useAnatomyProgress(chapterRefs): number` (scroll and resize listeners, passive; recalculated on mount).

- [ ] **Step 1: Failing tests.**
  - Unit: the home route renders the section between the opening and the promise; every beat's number, title and text; each service as `<a href="/services#<slug>">` with the service's name; six stage `<button type="button">`s; in the Systems chapter a swatch beside each system name using `--trade-hot`, `--trade-cold`, `--trade-power`, `--trade-air`; the caption; `data-anatomy="stills"`; an `<svg>` with `role="img"` and an accessible name ("Blueprint of the house").
  - `blueprintLines()` has every point inside the house bounds (porch and roof overhang included) and includes all openings of `OPENINGS` (4 segments each).
  - Design tokens: the four trade tokens exist in `tokens.css`; swatches carry no text, so they are excluded from text contrast and only need 3:1 against granite (non-text contrast).
  - Build output: home HTML contains the beat headings and the caption and no `<canvas`.
  - E2E (`anatomy.spec.ts`): a stage button scrolls to its chapter and sets `aria-current="step"` on itself; Tab reaches every stage button with a visible focus ring; no horizontal overflow at 320, 390, 768, 1280 px.
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Implement the layout from the prototype (desktop chapters left with the sticky stage right at `100svh`; below 56em the stage sticky at the top at `58svh`, chapters underneath). Stage buttons scroll with `scrollTo` (`behavior: "auto"` under reduced motion) and the button row scrolls to keep the active button visible. The sketch projects `blueprintLines()` with a fixed isometric view into SVG paths drawn with `stroke-dasharray` in `--on-surface-muted`.
- [ ] **Step 4:** `npm run css-types`, `npm run verify`, `npm run build:review` → exit 0. Real-Chrome check of home at 320/390/768/1280.
- [ ] **Step 5:** Stop for Chris.

### Task 4: The house as data

**Files:**
- Create: `app/anatomy/palette.ts`, `app/anatomy/house/pieces.ts`, `foundation.ts`, `framing.ts`, `envelope.ts`, `systems.ts`, `finishes.ts`, `site.ts`, `index.ts` (all under `app/anatomy/house/`)
- Test: `tests/unit/anatomy-house.test.ts`

**Interfaces:**
- Consumes: `HOUSE` (Task 3).
- Produces:
  - `type MaterialKey` (union of the prototype's material names) and `PALETTE: Readonly<Record<MaterialKey, { color: number; roughness: number; metalness: number; emissive?: number; transparent?: boolean }>>`
  - `type PieceKind = "box" | "cyl" | "cone" | "ball"`
  - `interface Piece { readonly stage: 0|1|2|3|4|5; readonly material: MaterialKey; readonly kind: PieceKind; readonly position: Vec3; readonly size: Vec3; readonly rotation: Vec3; readonly front: boolean; readonly system: boolean; readonly order: number; readonly jitter: number }`
  - `buildHouse(seed?: number): readonly Piece[]` (deterministic for a seed; default seed 7)

- [ ] **Step 1: Failing tests.** Deterministic (two calls equal); every stage 0–5 has pieces; every material key is in `PALETTE`; `front` only on stage 2 pieces; `system` exactly on stage 3 pieces; `order` in [0, 1] for every piece; every size component > 0 and finite; no piece below y = −0.1; every piece within x ∈ [−12, 12], z ∈ [−6, 14] (yard included); the systems include at least one piece each of `pexRed`, `pexBlue`, `pvc`, `wireY`, `wireO`, `duct`; total pieces under 6,000.
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Port the prototype's generators into the files by stage, typed, with the prototype's floorboard length fix (`((n % 5) + 5) % 5`). Wire and pipe radii as in the final prototype (pipes 0.06, wires 0.04).
- [ ] **Step 4:** `npm run verify` → exit 0.
- [ ] **Step 5:** Stop for Chris.

### Task 5: The scene and the timeline (three.js, no renderer)

**Files:**
- Create: `app/anatomy/timeline.ts`, `app/anatomy/scene.ts`
- Test: `tests/unit/anatomy-timeline.test.ts`, `tests/unit/anatomy-scene.test.ts`

**Interfaces:**
- Consumes: `buildHouse`, `PALETTE`, `blueprintLines`, `HOUSE`.
- Produces:
  - `timeline.ts` (pure): `pieceAmount(progress: number, piece: Pick<Piece, "stage" | "order">): number` (0–1), `cutaway(p)`, `dusk(p)`, `systemsOpacity(p)`, `systemsFocus(p)`, `blueprintOpacity(p)`, `stringLineOpacity(p)`, `lawnOpacity(p)`, `cameraAt(p: number, aspect: number): { position: Vec3; target: Vec3 }`. Breakpoints copied from the prototype (cutaway 3.0→3.3 in, 4.92→5.3 out; dusk 5.25→6.0; systems opacity 4.25→4.75 out; systems focus 3.05→3.4 in, 4.0→4.4 out; blueprint 0.62 out over 2.35→2.95 plus 0.5 × cutaway; string lines 0→0.12 in, 1.0→1.4 out; lawn 5.0→5.5) and the camera keys `[[34,30,30,2.6],[26,22,29,3.4],[44,17,30,4.4],[22,13,29,3.7],[12,14,28,3.5],[28,11,32,4.0],[34,8,35,3.8]]`.
  - `scene.ts`: `createAnatomyScene(pieces: readonly Piece[]): AnatomyScene` with `interface AnatomyScene { readonly scene: THREE.Scene; readonly camera: THREE.PerspectiveCamera; applyProgress(progress: number, options: { reducedMotion: boolean; aspect: number }): void; setShadowSize(size: 1024 | 2048): void; labelAnchors(): readonly { id: "plumbing" | "electrical" | "air"; position: Vec3 }[]; dispose(): void }`.

- [ ] **Step 1: Failing tests.**
  - Timeline: `pieceAmount(s, piece)` is 0 for every piece at its stage start; 1 for every piece at `stage + 1`; monotonic in progress; each named curve returns its documented value at its breakpoints (e.g. `cutaway(3.2)` between 0 and 1, `cutaway(4)` 1, `cutaway(5.4)` 0; `dusk(5.2)` 0, `dusk(6)` 1); `cameraAt` for aspect < 1.1 sits farther away than for aspect 1.6 at the same progress.
  - Scene: after `applyProgress(0)` every stage-0 instance matrix has zero scale; after `applyProgress(6)` every instance equals its piece's final transform (position, rotation, size); **jump test (Review Focus 1):** applying 0 → 5 → 2 gives the same matrices as applying 2 directly; reduced motion places a piece with amount `a` at its final position (no vertical offset); `dispose()` fires a `dispose` event on every geometry and material the scene created (listened for with real three event listeners).
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Implement from the prototype: instanced meshes grouped by (stage, material, kind, front), per-instance tint jitter, front-material clones for the cutaway, systems materials transparent with a slight emissive, timber/OSB colour lerp to grey under systems focus, blueprint `LineDashedMaterial`, string lines, ground and lawn planes with a radial alpha `DataTexture` (no DOM canvas, so it runs in Vitest), hemisphere, sun with shadow camera bounds ±17, five warm point lights for dusk. Instances update only when their stage's amount changed.
- [ ] **Step 4:** `npm run verify` → exit 0.
- [ ] **Step 5:** Stop for Chris.

### Task 6: The live 3D on the page

**Files:**
- Create: `app/anatomy/engine.ts`, `app/components/anatomy/AnatomyStage.tsx` (+ `.module.css`), `app/anatomy/load.ts`
- Modify: `app/components/anatomy/AnatomySection.tsx` (uses `AnatomyStage`), `tests/build-output/static-output.test.ts`, `tests/e2e/anatomy.spec.ts`
- Test: `tests/unit/anatomy-engine.test.ts`

**Interfaces:**
- Consumes: `createAnatomyScene`, `buildHouse`, timeline, progress (Tasks 2–5).
- Produces:
  - `engine.ts`: `startAnatomy(host: HTMLElement, options: { reducedMotion: boolean; narrow: boolean; onContextLost(): void }): AnatomyEngine` with `interface AnatomyEngine { setProgress(target: number): void; resize(): void; labels(): readonly { id: string; x: number; y: number; visible: number }[]; dispose(): void }`; `shouldRender(state: { changing: boolean; visible: boolean; pageHidden: boolean }): boolean` (pure).
  - `load.ts`: `loadAnatomyEngine(): Promise<typeof import("./engine.ts")>` (the only dynamic import of the 3D code).
  - `AnatomyStage({ progress }: { progress: number })`: modes `stills | loading | live` in `data-anatomy`; starts loading when the stage is within one viewport (IntersectionObserver `rootMargin: "100% 0px"`); creates no engine if unmounted before the import resolves; disposes on unmount; renders the three labels as text tags positioned from `labels()`.
- [ ] **Step 1: Failing tests.**
  - Unit: `shouldRender` true only when changing and visible and not page-hidden (Review Focus 5).
  - Build output: no file referenced by the home HTML imports `three`; the chunk that does is ≤ 250 KiB gzip; initial home JS still ≤ 200 KiB.
  - E2E (desktop Chromium and emulated iPhone WebKit):
    - `data-anatomy` reaches `live` after scrolling to the section, with exactly one `canvas`.
    - Clicking "Systems" then "Foundation" mid-transition settles with `aria-current` on Foundation and no console errors (Review Focus 1).
    - Setting the viewport to 390×844 then 844×390 keeps the canvas size equal to its host and no horizontal overflow (Review Focus 2).
    - Leaving: load `/`, immediately click the footer Services link before `live`; on /services there is no canvas and no page error; going Back shows one canvas (Review Focus 3).
    - Arriving mid-section: load `/`, scroll to the Finishes chapter before the chunk loads; when `live`, `aria-current` is on Finishes (Review Focus 4).
    - Reduced motion (`reducedMotion: "reduce"`): reaches `live`, stage buttons work.
    - Frame time (desktop Chromium only): sample `requestAnimationFrame` intervals while scrolling the section; attach median and p95 as a test annotation; fail only if the median exceeds 100 ms.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Renderer: `antialias`, `alpha`, `ACESFilmicToneMapping`, exposure 1.05, sRGB output, `PCFShadowMap`, pixel ratio ≤ 2 (≤ 1.5 when `narrow`), shadow 2048/1024, `RoomEnvironment` through `PMREMGenerator` (disposed). Progress smoothing 0.09 per frame (1 under reduced motion). Pause when hidden or off screen. `dispose()` disposes scene, environment, renderer and forces context loss, removes the canvas and disconnects observers.
- [ ] **Step 4:** `npm run verify`, `npm run build:review` → exit 0; real Chrome on home at 320/390/1280 at every stage; Chris runs e2e.
- [ ] **Step 5:** Stop for Chris.

### Task 7: Stills and every fallback

**Files:**
- Create: `app/routes/review-anatomy.tsx` (review build only), `scripts/render-anatomy-stills.ts`, `public/anatomy/` (generated `.webp` files), `app/anatomy/stills.ts`
- Modify: `app/routes.ts`, `react-router.config.ts` (review build adds `/review/anatomy`), `AnatomyStage.tsx`, `package.json` (script `"stills": "node scripts/render-anatomy-stills.ts"`), `docs/ASSET-REGISTER.md`, `tests/unit/build-mode.test.ts`, `tests/build-output/static-output.test.ts`, `tests/e2e/anatomy.spec.ts`
- Test: `tests/unit/anatomy-stills.test.ts`

**Interfaces:**
- Produces:
  - `stillFor(beat: BeatId, wide: boolean): { src: string; width: number; height: number }` with files `/anatomy/<beat>-720.webp` (720×600) and `/anatomy/<beat>-1440.webp` (1440×1200).
  - `canUse3D(env: { webgl: boolean; saveData: boolean; userChoseStills: boolean }): boolean` (pure).
  - `/review/anatomy?stage=<0-6>` in the review build only: the live scene at a fixed progress, used to render stills and for Chris to view the model alone.
- [ ] **Step 1: Failing tests.**
  - Unit: `canUse3D` false for each of no WebGL, Save-Data and the visitor's choice; `stillFor` paths for all 7 beats × 2 sizes; the review route table adds only `review/navigation` and `review/anatomy` (build-mode test).
  - Build output: all 14 stills exist and are each ≤ 120 KiB; no prerendered HTML contains `/anatomy/` (stills are script-inserted); nothing in production output mentions `review/anatomy`.
  - E2E:
    - "Show stills" switches `data-anatomy` to `stills`, removes the canvas and shows the still for the current stage; "Show in 3D" returns to `live`.
    - With the 3D chunk blocked (`page.route` aborting requests for it), the stage shows stills, chapters and buttons still work, and there is no page error.
    - With WebGL unavailable (`context.addInitScript` making `HTMLCanvasElement.prototype.getContext` return null for `"webgl"` and `"webgl2"`), the stage shows stills.
    - Context loss (`WEBGL_lose_context.loseContext()` from the page): stills with a "Try 3D again" button that returns to `live`.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement the review route and the script (serves `build-review/client` with `tests/e2e/static-server.ts`, opens each stage in Playwright Chromium at both sizes, saves `canvas.toBlob("image/webp", 0.82)` output). Generate and commit the 14 stills; add them to the asset register (generated from the project's own scene, owner Allen Code Co. for Osborn Renovations, removal: delete files and `stillFor` entries).
- [ ] **Step 4:** `npm run stills`, `npm run verify`, `npm run build:review` → exit 0; Chris runs e2e.
- [ ] **Step 5:** Stop for Chris.

### Task 8: Docs, review and acceptance

**Files:** create `docs/PHASE-04-ANATOMY-OF-A-BUILD.md`; update `CLAUDE.md` (anatomy layout, rules: model colours in `palette.ts`, stills regenerated with `npm run stills` after any model change), `README.md` (commands, build baseline with the 3D chunk size), `docs/SECURITY-REVIEW-CHECKLIST.md` (renderer and asset lifecycle row), blueprint §05.1 amendment note, §15, §16.

- [ ] **Step 1:** Clean run: delete `node_modules`, `build`, `build-review`, `.react-router`; `npm ci && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 2:** Fresh whole-phase code review (most capable model); fix every finding test-first; rerun Step 1.
- [ ] **Step 3:** Chris: `npm ci`, `npm run test:e2e`, commit and push; on the Vercel deployment with a physical iPhone in Safari: scroll the whole build, cutaway, dusk, stage buttons, "Show stills", rotate, leave and return to home, no sideways scrolling; smoothness judged by eye (recorded exception). Record results; request acceptance.
