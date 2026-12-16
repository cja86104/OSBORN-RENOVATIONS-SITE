# Phase 4 — Anatomy of a Build

**State:** Authorized by Chris on 15 December 2026. Implemented by Claude on 15–16 December 2026 (laptop), in 8 tasks, stopping after each for Chris's Playwright run and commit. A fresh code review of the whole phase found 0 critical, 2 important and 11 minor issues; all 13 are fixed (below). Local gates pass after a clean install. Chris's Playwright run is green after the review fixes, and his Vercel and physical iPhone checks passed ("it works perfectly on both desktop and mobile. could not be any better"). **Accepted by Chris on 16 December 2026.** The master blueprint controls this document.

- Design (approved by Chris, 15 December 2026): [docs/superpowers/specs/2026-12-15-phase-04-anatomy-of-a-build-design.md](superpowers/specs/2026-12-15-phase-04-anatomy-of-a-build-design.md)
- Plan (8 tasks; executed natively, stopping after each for Chris): [docs/superpowers/plans/2026-12-15-phase-04-anatomy-of-a-build.md](superpowers/plans/2026-12-15-phase-04-anatomy-of-a-build.md)
- Direction: the approved throwaway prototype in [docs/design/2026-12-15-phase-04-prototype/](design/2026-12-15-phase-04-prototype/) (reference only, never shipped)

## Decisions locked by Chris

The subsequent homepage-only reading refinement, authorized on 16 December 2026, supersedes this phase's original chapter pacing and mobile top-mounted presentation. See [Anatomy reading refinement](ANATOMY-READING-REFINEMENT.md) and canonical blueprint v1.0.19. This historical phase acceptance and its renderer/model decisions remain unchanged.

| Date | Decision |
| --- | --- |
| 15 Dec 2026 | A new house built from the ground up: Osborn does full builds, ground to finished house, and every trade along the way (John). |
| 15 Dec 2026 | In full colour against the grey site, so it pops the way John's photos will later. |
| 15 Dec 2026 | Option C: scrolling builds it, and stage buttons revisit any stage. |
| 15 Dec 2026 | Hidden systems (plumbing, electrical, heating and air) shown through a cutaway, exterior and interior together. |
| 15 Dec 2026 | Package `three` 0.187.0 approved (with `@types/three` 0.187.0, dev only). |
| 15 Dec 2026 | Prototype approved as the direction ("my wife liked it… approved"). |
| 15 Dec 2026 | The systems trades added as services: New homes, Plumbing, Electrical, Heating and air (17 services). |
| 15 Dec 2026 | **Recorded exception:** no frame-time numbers from the physical iPhone (Safari's timing tools need a Mac). Chris judges smoothness by eye. |
| 15 Dec 2026 | Frame-time e2e: recorded every run, judged (median ≤ 50 ms) only on a hardware GPU; software rendering is recorded, not judged. |
| 15 Dec 2026 | Lighting without the reflection map (the map froze the page for about a second while the 3D started) approved by Chris with "green. go". |

## What was built

| Area | Files |
| --- | --- |
| Copy | `app/content/anatomy.ts` (`BEATS`: seven chapters, their stage chips, words and service links; `ANATOMY`: kicker, heading, intro, caption "Illustration, not an Osborn project"; `TRADE_LEGEND`); four new services in `app/content/services.ts` |
| Progress | `app/anatomy/progress.ts` (scroll position to build progress 0–6; stage-button scroll targets; phones land the chapter heading just below the stage) |
| The house as data | `app/anatomy/house/` (`dimensions.ts`, `blueprint.ts`, `pieces.ts`, `foundation.ts`, `framing.ts`, `envelope.ts`, `systems.ts`, `finishes.ts`, `site.ts`, `index.ts`): 2,848 pieces, each with its stage, build order, material and size. No model files to download |
| Colours | `app/anatomy/palette.ts`: every model and scene colour (numeric three.js colours, not CSS). The four trade colours match the page tokens `--trade-hot`, `--trade-cold`, `--trade-power`, `--trade-air` (test-pinned) |
| Timeline and placement | `app/anatomy/timeline.ts` (cutaway, dusk, systems focus, labels, blueprint, lawn, camera, each a pure function of progress), `placement.ts` (each piece's position from progress alone) |
| Scene and engine | `app/anatomy/scene.ts` (instanced meshes per stage and material; sky light, sun with shadows, warm lights at dusk), `engine.ts` (renderer, draws only while moving, on screen and in a visible tab; time-based easing; shaders compiled in the background before the first frame; phone/desktop settings follow the window; releases everything on dispose), `frame-policy.ts`, `load.ts` (the only dynamic import: the 3D is one lazy chunk) |
| Stills | `app/anatomy/stills.ts`; 14 WebP stills in `public/anatomy/` (7 stages × 720 and 1440 px, at most 120 KiB each), rendered from the real scene by `npm run stills` (`scripts/render-anatomy-stills.ts`) from the review build's `/review/anatomy` page; recorded in docs/ASSET-REGISTER.md as generated design assets |
| Section | `app/components/anatomy/AnatomySection.tsx` (chapters beside a sticky stage; stage buttons; caption; status line for screen readers), `AnatomyStage.tsx` (blueprint drawing → live 3D, or a still; "Show stills", "Show in 3D", "Try 3D again"), `BlueprintSketch.tsx` (inline SVG, no image file), `useAnatomyProgress.ts`; on the home page after the opening |
| Tokens | Four trade colours in `app/styles/tokens.css`, contrast-tested on granite including its texture extremes |
| Review build | `app/routes/review-anatomy.tsx` (`/review/anatomy?stage=0..6`, review build only, used to render the stills) |
| Tests | Unit: content, progress, house data (counts, colours, stages, site bounds), timeline, placement and jumps, scene disposal, engine frame policy, stills, section markup (no-JS state, buttons, legend, caption, status line), model colours only in `palette.ts`. Build output: 3D in one chunk ≤ 250 KiB gzip and not in the home page's first download; stills present and ≤ 120 KiB; no stills or review page in the prerendered HTML or production. E2E (25 anatomy tests): see Verification |

## How it behaves

- **States** (the stage's `data-anatomy` attribute): `stills` (the blueprint drawing or a still picture), `loading` (the 3D code is on its way), `live` (the 3D is drawn). It never says `live` without a canvas.
- **Loading:** the 3D code (`engine-*.js`) loads only when the stage comes within a screen of view, and the renderer is created only if the visitor is still on the page when it arrives.
- **Stills instead of 3D:** without WebGL; when the 3D code fails to load; when Save-Data is on (with "Show in 3D" to opt in); on graphics context loss (with "Try 3D again"); or when the visitor picks "Show stills" (for that visit).
- **Without JavaScript:** the chapters read in full, the stage shows the blueprint drawing, and the stage buttons and their navigation are hidden.
- **Leaving the page:** every WebGL context is released (renderer disposed, context released, observers and listeners removed, canvas removed). An e2e test counts every context the page creates and checks that none is left open.

## Decisions made during implementation

- **Blueprint §05.1 amended for Phase 4** (spec §7): the resting state is the plan at the top of the section and the complete house at the end; visitors move through stages by scrolling or the stage buttons rather than selecting layers, so there is no separate reset; Systems shows all systems together, each labelled; orbit stays out.
- **`disposed` state not shown on the stage** (spec §5.6): the stage element leaves the page with the visitor, so it cannot report disposal. Disposal is checked by counting WebGL contexts instead, which is stronger.
- **No reflection map:** three.js's RoomEnvironment reflection map froze the page for 1.0–1.3 s while the 3D started (measured in Chrome without a graphics card), long enough that a tap on Menu went unanswered (the failing menu e2e). It was removed; a brighter sky light and less shiny metals keep the look. After the fix the longest pause was 66–183 ms; an e2e fails any freeze over 500 ms (desktop and phone width, Chromium).
- **Each stage finishes building by half its chapter**, so a stage-button landing always shows that stage complete.
- **Time-based easing** (160 ms time constant) instead of the prototype's fixed step per frame, which took about 30 s to settle on slow devices.
- **Trade colours brightened** (`#ff6655`, `#5c9dff`, `#f4c22b`, `#c9ced2`) to pass 3:1 on granite; the model uses the same values.
- **Stills** were rendered in Claude's Linux workspace with Chrome (software rendering). Large stills use WebP quality 0.7 and small ones 0.8, to stay under 120 KiB. Rerun `npm run stills` after any change to the model, its colours or its lighting.
- **Complete stage wording:** "one company to call the whole way", not the prototype's "one crew" (Osborn uses its crew and subcontractors).
- **Every decision** taken on Chris's behalf is recorded in the plan's progress log (`.superpowers/sdd/2026-12-15-phase-04-anatomy-of-a-build/progress.md`, local only).

## Code review (fresh reviewer, whole phase)

| Finding | Resolution |
| --- | --- |
| I1 After "Show in 3D" or "Try 3D again" the stage said `live` with no canvas and keyboard focus fell off the toggle | Fixed: state reset when the 3D stops; one toggle kept in place ("Starting 3D…") while it restarts; e2e checks focus and watches for `live` without a canvas |
| I2 The leave-mid-download test could not fail | Fixed: WebGL contexts counted from page start; no new context after leaving, none left open; shown to fail with the guard removed |
| M3 Warning when disposing a lost context | Fixed; e2e checks for the warning |
| M4 The WebGL check held a context | Released at once; covered by the context-count tests |
| M5 First frame compiled shaders on the main thread | Background compile before the first frame; engine starts off screen until the observer reports; freeze test also at 390 px |
| M6 Phone/desktop settings fixed at start | Follow the window and reduced-motion setting; e2e at 2× pixel ratio |
| M7 Progress not re-measured on layout change | Chapters observed for size changes and font loading; e2e |
| M8 Scene colours outside `palette.ts` | Moved; unit test forbids colours elsewhere in `app/anatomy` |
| M9 Rotation test could not see stretching | Drawing buffer checked against the canvas box |
| M10 Jump and arrive tests checked only the button | The engine reports the progress it drew (`data-progress`); tests check the model's stage |
| M11 Chapters re-rendered every scroll frame | Chapters memoised |
| M12 No screen-reader feedback after a stage button | Polite status line "Showing: <stage>" |
| M13 Empty "Build stages" landmark without JavaScript | Hidden on the navigation itself |

## Verification evidence

| Check | Result |
| --- | --- |
| Clean run (Linux, 16 December 2026) | Fresh copy without `node_modules`, `build`, `build-review`, `.react-router`: `npm ci` exit 0 (0 vulnerabilities); `npm run verify` exit 0; `npm run build:review` exit 0 |
| `npm run test` | 185/185 passed (after the review fixes) |
| `npm run test:build` | 17/17 passed |
| `npm run typecheck`, `npm run lint` | exit 0, 0 problems |
| `npm run test:e2e` (Chris, Windows) | Green after Tasks 1–7 and after the review fixes (16 December 2026; counts not reported) |
| Real Chrome (Claude, software rendering) | Anatomy e2e 25/25; every other spec 78 passed, 1 skipped; menu spec on the review build 22/22. Stages, cutaway, dusk, stills, toggles, context loss, no WebGL, broken 3D code, rotation, leaving and returning at 320–1280 px: 0 sideways scrolling, 0 errors |
| Size (gzip level 9) | Home page JavaScript 125.42 KiB (budget 200; the 3D is not in it); 3D chunk 138.37 KiB (budget 250); fonts and images 491.76 KiB worst case (budget 500, unchanged: stills load only when shown). No model files |
| Frame time | Desktop Chromium recorded each e2e run; judged only on a hardware GPU (Chris's decision). Physical iPhone: by eye (recorded exception) |

## Acceptance gates

| Gate (blueprint Phase 4) | State |
| --- | --- |
| Real interactive geometry, not a video | Passed: 2,848 pieces drawn live by three.js |
| Input updates the right stage, copy and service links | Passed: scroll and stage buttons drive one progress value; e2e checks the button and the model's own stage |
| Interrupt works (no separate reset, §05.1 amendment) | Passed: placement from progress alone; a jump mid-move settles on the chosen stage (unit and e2e) |
| Mobile scroll stays native | Passed: no pinned or locked scroll, no sideways scrolling at 320–1280 px (emulation); physical iPhone passed (Chris, 16 December 2026) |
| Keyboard, reduced motion and failure states | Passed: stage buttons and toggles by keyboard with focus kept; reduced motion; no WebGL, broken 3D code, context loss with "Try 3D again" |
| Resources disposed, no idle rendering | Passed: WebGL contexts counted and all released on leave; drawing only while moving, on screen and in a visible tab (unit) |
| Graphics-off route gives the same public information | Passed: stills mode and the no-JavaScript page carry every chapter, service link and the caption |
| Bundle and asset results recorded | Passed (above) |
| Fresh code review, every finding resolved | Done: 13 of 13 (16 December 2026) |
| Playwright e2e after review fixes (Chris, Windows) | Passed: green, 16 December 2026 |
| Vercel deployment | Checked by Chris, 16 December 2026: works on desktop and mobile |
| Physical iPhone Safari: scroll the whole build, cutaway, dusk, stage buttons, "Show stills", rotate, leave and return to home, no sideways scrolling; smoothness by eye | Passed (Chris, 16 December 2026): "it works perfectly on both desktop and mobile. could not be any better". Smoothness judged by eye (recorded exception); no frame-time numbers |
| Phase acceptance | **Accepted by Chris, 16 December 2026** |

## Open (not blocking)

- WebKit (the emulated iPhone) runs only on Chris's machine; Claude's workspace cannot download it. The freeze e2e is Chromium only; the menu e2e guards WebKit.
- No automatic return to 3D when a lost context is restored (common on iOS after the tab is in the background): stills and "Try 3D again" show instead, as the spec defines.
