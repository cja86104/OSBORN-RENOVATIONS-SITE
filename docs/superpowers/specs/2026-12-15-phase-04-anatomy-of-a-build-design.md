# Phase 4 — Anatomy of a Build: design

**Status:** approved by Chris, 15 December 2026 (builder check done; Chris answered its two open questions the same day). Implementation record: [docs/PHASE-04-ANATOMY-OF-A-BUILD.md](../../PHASE-04-ANATOMY-OF-A-BUILD.md). Authority: OSBORN-WEBSITE-BLUEPRINT.md (§01, §04.3, §05, §11.1, Phase 4) and CLAUDE.md. Builds on the accepted Phases 2 and 3. Reference prototype (throwaway, approved by Chris as the direction, 15 December 2026): [docs/design/2026-12-15-phase-04-prototype/](../../design/2026-12-15-phase-04-prototype/).

## 1. Intent

A real-time 3D house on the home page that builds itself as the visitor scrolls: from a chalk blueprint of the finished house on empty ground, through every stage of a full Osborn build, to the finished house at dusk with its lights on. It shows a customer, without a word of sales talk, that Osborn builds the whole house from the ground up and does every trade along the way.

It has to catch people the way the 3D job map in John's app caught him ("oh, I like that"). Chris: "impress me". Chris and his wife both liked the prototype (15 December 2026).

The model is in full colour; the site around it stays Osborn grey. The colour pop of the house against the grey stage is the point, and John's real project photos (Phase 5) will do the same later.

## 2. Goals, non-goals, anti-goals

**Goals**
- A new house built ground to finished (John does full builds; Chris, 15 December 2026), in seven beats: The plan, Foundation, Framing, Roof and walls, Systems, Finishes, Complete.
- Scrolling builds it; any stage can be revisited from the stage buttons (option C, Chris). Build progress follows the scroll position: scrolling back up takes the house back down, which keeps every transition reversible and interruptible (§05.1). A stage button scrolls the page to its chapter, so the model, the text and the button state always agree (builder's call).
- Hidden systems (plumbing, electrical, heating and air) shown through a cutaway: the front walls drop back to the blueprint outline and the frame fades to grey so the systems show in their trade colours (Chris: "use combo of exterior/interior").
- Every stage explains itself in real text and links to the Osborn services it involves.
- Works on phones, keeps scrolling native, and gives visitors without 3D the same information.

**Non-goals**
- Orbit/drag, zoom or free camera control (blueprint §05.1 makes it optional; the scroll path is the experience).
- Audio. Video. A loading screen before the page.
- Technical or engineering accuracy beyond "physically plausible" (§05.1): it is an educational illustration.

**Anti-goals (would make it a failure even if it works)**
- Anything that delays John's headline, traps scrolling or hijacks touch or pinch.
- A render loop running while nothing changes, or memory left behind when the visitor leaves the page.
- Presenting the model as a real Osborn project.
- A page that is useless without WebGL.
- Looking like a stock product demo.

## 3. Facts and content

- John does complete new builds, ground to finished house, and every aspect of the build (Chris from John, 15 December 2026; record in docs/CONTENT-SOURCES.md as source C).
- **New services** (Chris, 15 December 2026), added to `SERVICES` after the lead three, not as lead services, in this order: "New home construction" (`new-homes`), "Plumbing" (`plumbing`), "Electrical" (`electrical`), "Heating and air" (`heating-and-air`). Summaries are the builder's wording, approved by Chris at the task, e.g. "New houses built from the ground up: foundation, framing, roof, systems and finishes." The Services page, home services list and their tests grow from 13 to 17 services; CONTENT-SOURCES records John's confirmation (source C).
- Chapter wording follows the prototype's chapters (reviewed by Chris at the task). Each chapter lists the services it involves as links to `/services#<slug>` (anchors exist from Phase 3):

| Beat | Services linked |
| --- | --- |
| The plan | none (it is the drawing) |
| Foundation | New home construction, Home additions |
| Framing | New home construction, Home additions, Carpentry and trim |
| Roof and walls | Roofing, Siding, Windows and doors, Decks and porches |
| Systems | Plumbing, Electrical, Heating and air |
| Finishes | Kitchen remodels, Bathroom remodels, Flooring, Drywall and painting, Carpentry and trim |
| Complete | New home construction |

- A caption on the stage at all times: "Illustration, not an Osborn project" (blueprint §04.3).
- Nothing in the model claims a material brand, a code, a price or a timeline.

## 4. Approaches considered

1. **three.js used directly, in one lazily loaded module (chosen).** One approved package (`three` 0.187.0, the same version as John's app) plus its type package. The house is generated in code from simple shapes and drawn with instanced meshes (about 40 draw calls); scroll position drives one progress value that places every piece. Imperative control makes the render-on-demand loop and the disposal lifecycle explicit and testable.
2. React Three Fiber + drei (what John's app map uses). Familiar React components, but three more packages, a second React reconciler running per frame, and nothing this scene needs from drei. More bundle and more moving parts for the same picture.
3. A modelled house exported from Blender as a compressed glTF. Richer geometry, but asset files to download (a large share of the §11.1 3 MiB phone budget), a modelling pipeline to maintain and asset licensing to record, and the build animation would still be code.

Choosing 1: the house is procedural, so the 3D costs one JavaScript chunk and no model downloads, which matters on phones; the prototype proved the look works with simple shapes.

## 5. Design

### 5.1 Where it sits and how it reads

Home page order becomes: granite opening (headline, intro, Call or text) → **Anatomy of a Build** → steel promise → concrete services → paper process → paper contact. The opening is unchanged and renders without waiting for anything.

The section is a granite band. Desktop (from 56em): chapters in a left column, the 3D stage sticky on the right at full viewport height. Phones: the stage is sticky at the top (about 58% of the viewport height), the chapters scroll under it. Stage buttons (Foundation … Complete) sit along the bottom of the stage; the row scrolls sideways on narrow phones and keeps the active button in view. Layout follows the prototype.

Each chapter is real DOM text: a number, a heading, two or three sentences and the service links. The chapters are the content; the 3D illustrates them.

### 5.2 The build, stage by stage

The prototype is the reference for geometry, colours, camera keys and timing. Scroll progress runs 0 to 6 (one unit per chapter after The plan); a piece rises into place from slightly above, bottom to top within its stage.

| Beat | What the model shows |
| --- | --- |
| The plan | The finished house as a dashed chalk outline (walls, roof, windows, door, porch) on bare ground. Nothing built. |
| Foundation | Survey stakes and orange string lines; footings; gravel bed; rust rebar grid; concrete walls poured section by section around the perimeter with rebar showing. |
| Framing | Pressure-treated sill plates; floor joists and subfloor; walls with real openings, headers and cripples; second floor; ceiling joists; rafters, ridge and gable studs. |
| Roof and walls | Cedar lap siding row by row, white trim, black window frames and glass, red front door, porch, roof deck, then shingles row by row, ridge cap. The blueprint outline fades as the walls close. |
| Systems | Cutaway: front walls, front roof slope and porch go to zero opacity and the blueprint outline returns over them; the frame turns Osborn grey. Red and blue water lines, white drain stack, yellow and orange wiring, blue boxes, panel, furnace, water heater and silver ductwork, with on-screen labels (Plumbing, Electrical, Heating and air). |
| Finishes | Still cut away: systems fade as drywall goes up; oak floors, tile, sage accent wall, navy kitchen with island and pendants, living room, stairs, bedroom, bath. |
| Complete | Walls close; lawn grows in; walkway, driveway, shrubs, trees; dusk falls: warm windows, porch light, interior lights. |

Colours live in one model palette file (`app/anatomy/palette.ts`); the CSS hex rule (tokens.css only) is unaffected because the model palette is not CSS.

### 5.3 Loading and fallbacks

- The 3D module (three.js plus the scene) is a separate chunk loaded only in the browser, when the section is within about one screen of the viewport. The home page's initial JavaScript stays under its 200 KiB budget; a build-output test proves the initial home page does not reference the 3D chunk.
- Before the chunk arrives, and whenever 3D is unavailable, the stage shows a **still image of the same model** for the current stage. Stills are rendered from the real scene by a script (one per beat, WebP, sized for phone and desktop), recorded in the asset register as generated design assets, and inserted by script only when shown: they are never in the prerendered HTML, so the home page's 500 KiB fonts-and-images budget (about 8 KiB left) is untouched and the budget test is not changed (builder's call).
- 3D is not started when: WebGL is unavailable, the browser reports Save-Data, or the visitor chooses "Show stills" (a small control on the stage). Stills mode keeps the stage buttons, chapters and labels-as-text working. A visitor in stills mode can choose "Show in 3D".
- WebGL context loss switches to stills with a "Try 3D again" button (§05.1 state diagram).
- No JavaScript: chapters render as text and the stage shows the chalk blueprint drawn as inline SVG (a few KiB of markup, not an image file); the stage buttons are hidden.

### 5.4 Motion and accessibility

- Scrolling is never locked or hijacked; the stage is plain `position: sticky`. Touch, pinch and browser zoom are untouched.
- Reduced motion: pieces appear in place without the drop, the camera moves without easing, and the dusk fade is a cross-fade. 3D still shows (the visitor can switch to stills).
- The canvas is `aria-hidden`. The stage buttons are real buttons (44 px targets, visible focus) that scroll to their chapter; the current one carries `aria-current="step"`. Labels on the model are duplicated in the chapter text, so nothing is only in the picture.
- Colour is never the only signal: the Systems chapter names each system beside its colour swatch.
- The swatch and label colours on the page (red, blue, yellow, silver) become tokens in `tokens.css` (`--trade-hot`, `--trade-cold`, `--trade-power`, `--trade-air`), covered by the contrast test where text sits on them; the model's own colours stay in `palette.ts`. These are the only accent colours on the site, approved with this design (builder's call, for Chris to confirm).

### 5.5 Performance and lifecycle

- Render on demand only: a frame is drawn while progress or size is changing and then the loop stops. Hidden tab, section off screen or route exit: no frames.
- On leaving the home page, every geometry, material, texture and the renderer are disposed and observers disconnected.
- Device pixel ratio capped at 2 (1.5 on phones); shadow map 2048 on desktop, 1024 on phones.
- Targets from blueprint §11.1, measured and recorded, not assumed: 3D chunk under 250 KiB gzip; no model downloads. **Recorded exception (Chris, 15 December 2026):** no frame-time numbers from the physical iPhone (Safari's timing tools need a Mac); Chris judges smoothness by eye on his iPhone and records the result. Frame time is still measured in desktop Chromium during e2e as a regression guard.

### 5.6 Testing

- **Unit:** progress mapping (scroll to 0–6), per-stage piece placement (nothing visible before its stage, everything in place after it), the stage table (every beat has pieces, services and copy), the palette, and the service links resolving to real `SERVICES` slugs.
- **Build output:** initial home JavaScript within budget and free of the 3D chunk; 3D chunk within its budget; stills present; the forbidden-claims scan still passes with the new copy.
- **E2E (Chromium and emulated iPhone WebKit):** the section renders its chapters and the Complete still without the 3D chunk; with WebGL the canvas starts when the section nears, the stage buttons scroll to their chapters and update `aria-current`; no horizontal overflow at 320–1280 px; no console errors; reduced motion; leaving home disposes the 3D (checked through a data attribute on the stage element that reports its state: `stills`, `loading`, `live`, `disposed`).
- **Physical iPhone (Chris):** smooth scroll-build (judged by eye, recorded exception above), cutaway, dusk; stage buttons; stills mode; no sideways scrolling; leave and return to home.

## 6. Packages

- `three` 0.187.0 (exact), approved by Chris on 15 December 2026.
- `@types/three` 0.187.0 (exact, dev only): three ships no TypeScript types; strict TypeScript needs them. Counted as part of the approved package.

## 7. Blueprint amendment

Approving this design amends blueprint §05.1 for Phase 4 (recorded in §16 at acceptance): the resting state is the plan (blueprint outline) at the top of the section and the complete house at the end, rather than a complete building at rest; the visitor moves through build stages by scrolling or the stage buttons rather than selecting and deselecting individual layers, so there is no separate reset; the Systems stage shows all systems together, each labelled; the states are stills, loading, live and disposed (stills covers both "content ready" and the accessible view). Orbit stays out. Chris approved this direction through the prototype (15 December 2026).

## 8. Acceptance (blueprint Phase 4)

Real interactive geometry, not a video; scrolling and the stage buttons update model, copy and service links together; interrupting a scroll mid-stage settles correctly; mobile scroll stays native; keyboard, reduced motion and failure states work; resources disposed and no idle rendering; physical iPhone and bundle results recorded with any exception; stills mode gives the same public information.

## 9. Left to the builder

- Exact geometry, piece counts and timing within the prototype's look.
- Module structure inside `app/anatomy/`.
- The still-rendering script and image sizes.
- Chapter wording (Chris reviews at the task).
