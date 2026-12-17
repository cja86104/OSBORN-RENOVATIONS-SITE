# Homepage - Anatomy reading and mobile composition refinement

**Scope:** Authorized by Chris on 16 December 2026. One refinement to the accepted homepage Anatomy section. Richer explanations and less dead space on desktop; the mobile text reads above the bottom-pinned 3D stage. Existing opening color still, service explorer, exhibits, conditional portfolio, contact, model geometry, lighting, photography policy and independent intake are unchanged.

## Delivered

- Each of the seven chapters now includes a substantial introduction and three labelled, stage-specific details (21 total). They describe the illustrative geometry and verified Osborn services/process; no additional company facts or construction specifications. All original stage buttons, service destinations and the Systems trade legend remain.
- On a 1440 x 900 desktop viewport the seven chapter heights were measured at 522, 600, 609, 609, 569, 652 and 604 CSS pixels (formerly a minimum of 900 each). Each chapter follows its actual content, with consistent padding and a subtle separator, while the model stays pinned on the right.
- Below 56em the model sticks to the bottom of the section at 48svh, with a native scrolling reading pane above. Stage jumps land the chapter above the visual; the measured reading height determines scroll progress, with a continuous mapping that allows long chapters to display the appropriate structural stage while the rest of the text is read. The visual releases at the section boundary. The stage adapts to portrait, tablet and short landscape without a second scroll area, blocking gesture or fixed overlay across subsequent sections.
- Narrow-screen model controls occupy separate regions; compact non-overlapping Systems labels retain their trade colours and text. In short landscape, the model uses the left side of the lower panel and controls use the right. Desktop projected labels and full stage composition are preserved. No model, renderer, camera, asset pipeline or lighting change.
- Prerendered semantic text and service links remain available without script, and the existing sketch/still/3D fallbacks, screen-reader status, keyboard controls, reduced-motion handling, lazy loading and cleanup are preserved.

## Changed files

Paths relative to `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`.

| Path | Purpose |
| --- | --- |
| `app/content/anatomy.ts` | Expanded verified and illustrative copy, typed detail list. |
| `app/components/anatomy/AnatomySection.tsx` | Semantic details, shared measured progress and revised stage jump target. |
| `app/components/anatomy/AnatomySection.module.css` | Content-sized desktop rail, bottom stage, responsive controls, link scroll clearance. |
| `app/components/anatomy/AnatomySection.module.d.css.ts` | Regenerated CSS module declarations. |
| `app/components/anatomy/AnatomyStage.module.css` | Responsive view, control and compact trade label regions; existing desktop/review defaults. |
| `app/components/anatomy/AnatomyStage.tsx` | Preserve projected label transforms via CSS variable, allowing a compact narrow-screen label row. |
| `app/components/anatomy/useAnatomyProgress.ts` | Measure actual stage height and observe its resize; use the same geometry for jumps and native scrolling. |
| `app/anatomy/progress.ts` | Reading-window geometry, continuous stage progress, safe short/long chapter jump calculations. |
| `tests/unit/anatomy-content.test.ts`, `tests/unit/anatomy-section.test.tsx`, `tests/unit/anatomy-progress.test.ts` | Detail content/HTML and real service safeguards, reading pane mapping and reversible progress tests. |
| `tests/e2e/anatomy.spec.ts` | Viewport geometry, headings, content, focus, stage release, compact labels and controls; existing regressions retained. |
| `OSBORN-WEBSITE-BLUEPRINT.md`, `AGENTS.md`, `CLAUDE.md`, `docs/CONTENT-SOURCES.md`, `docs/PHASE-04-ANATOMY-OF-A-BUILD.md` | Record current authorization and scope, content sources and amendments; preserve earlier phase acceptance history. |
| `docs/ANATOMY-READING-REFINEMENT.md` (new) | Handoff and verification. |

Deleted files: none. No new dependencies, provider, schema, project imagery, Git mutation or deployment. No changes to the intake workstream.

## Verification

The initial strict checks flagged a test's optional heading-line argument and subsequently a prohibited test assertion cast and confusing void callbacks; corrected typings and block bodies without suppression. An initial browser run passed 100 with four existing environment skips. Subsequent visual review identified compact view label/control overlap and a caption line wrapping into the graphic. Dedicated regions and compact labels were added; a new browser test detected a thin canvas/navigation overlap, addressed by explicit spacing rather than weakening the test. The initial Playwright launch selected a sandbox-local default without browsers; using the existing installed browser path resolved it without installing packages or changing the machine.

| Command / gate | Final result |
| --- | --- |
| `npm run css-types` | Exit 0; declaration generated for the new details class. |
| `npm run verify` | Exit 0; ESLint, strict TypeScript, 302/302 unit tests, optimized production build and 21/21 static build-output tests passed. Existing npm proxy and lazy-chunk size warnings remain; the approved media and deferred 3D budgets passed. |
| `$env:PLAYWRIGHT_BROWSERS_PATH='C:\Users\cjall\AppData\Local\ms-playwright'; node .superpowers/anatomy-reading-browser.mjs` | Exit 0; existing static production server and Playwright config, Chromium and emulated iPhone 15 WebKit. `anatomy.spec.ts`, `opening-composition.spec.ts`, `service-explorer.spec.ts` and `service-exhibits.spec.ts`: 102 passed, 4 existing environment-specific skips, 0 failures. Skips are the WebKit keyboard-mode test and three Chromium-only frame/freeze measurement cases, not regressions. |
| Visual read-back | Inspected production screenshots at 1440 x 900, 390 x 844, 320 x 568 and 844 x 390 in ignored `test-results/osborn-anatomy-reading-*.png`. Stage bottom aligns with the viewport, labels and controls no longer overlap and desktop reading rail follows its content. Tests also cover 768 x 1024. |
| Blueprint boundaries | Existing 17 verified services, native stage jumps, reversibility, graphics-off, lazy initialization, context-loss recovery, disposal, 3D/initial-media budgets, opening and downstream service exhibit regressions pass. No schema, hosting, deployment, app integration or publication changes. |

**Outstanding:** physical iPhone Safari and Vercel preview of this new layout; formal accessibility and real-device frame time evidence remain separate from Playwright emulation. On the shortest mobile screens the visual is necessarily smaller to give the reading pane and touch controls room. Accepted by Chris on 16 December 2026; no new phase or deployment authorized.

**Update (Chris, 16 December 2026):** every check listed above as outstanding has now passed, on Chris's confirmation: physical iPhone Safari, the live Vercel deployment and the remaining review checks. Chris reports the project in a green state.
