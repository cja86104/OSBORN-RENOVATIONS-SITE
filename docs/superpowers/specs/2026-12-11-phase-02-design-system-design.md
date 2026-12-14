# Phase 2 — Osborn Grey design system, layout and navigation: design

**Date:** 11 December 2026 (updated 13 December 2026) · **Status:** approved by Chris, 11 December 2026 · **Authority:** OSBORN-WEBSITE-BLUEPRINT.md (§04.1, §06, §12 Phase 2) plus the decisions below. Where this document is more specific than the blueprint, this document applies to Phase 2.

Visual reference: the mockup Chris approved on 11 December 2026, kept in this repo at `docs/design/2026-12-11-phase-02-mockup/index.html` (open it in a browser; set the headline font switch to Antonio). It is a reference for look and feel, not production code. Its "sample" text and marked photo/3D spaces do not ship.

## 1. Intent

Chris's vision (his words, condensed): the site is not a traditional construction website. It takes a visitor on a journey that shows what Osborn can build before they pick up the phone: from an interactive cutaway house (Phase 4), to real people and real projects (Phase 5), to imagining and requesting their own project (Phase 6), and on to the customer portal (Contractor OS). It should be memorable without being flashy, sophisticated without being pretentious, modern without losing the authenticity of a hardworking construction company. Visitors should leave feeling they have already experienced a little of what working with Osborn is like.

Phase 2 builds the foundation every later phase sits on: the Osborn Grey material system, typography, the page shell, header, footer, navigation and core building blocks, and a styled not-found page.

## 2. Goals, non-goals, anti-goals

**Goals**
- A material-driven visual identity ("Osborn Grey") that later phases use instead of improvising their own styling.
- Header, footer and navigation that are fully accessible on keyboard, touch and screen readers, desktop and phone.
- Home page in the new look with the approved headline only; not-found page in the new look.
- Pass every Phase 1 gate again (lint, strict typecheck, tests, build-output checks, size budget) plus the new Phase 2 checks below.

**Non-goals (later phases)**
- The 3D house and its renderer (Phase 4; Three.js / React Three Fiber not approved yet, decision D05).
- Real photos, before/after comparisons (Phase 5), the estimate form (Phase 6), company facts and service copy (Phase 3), Contractor OS links (Phase 7).

**Anti-goals (failure even if it technically works)**
- A flat black or near-black site; a "nicely designed business card"; a generic contractor or SaaS template.
- Full-screen decorative grids, obvious repeating textures, repetitive service cards, glassmorphism, rounded pill buttons, pure black backgrounds, neon, glow, excess gradients or gloss, unnecessary animation.
- Placeholder production sections, sample copy or AI-generated imagery presented as Osborn's work on the live site.
- Dead links or menu items for pages that do not exist.

## 3. Decisions locked by Chris

**3.1 Dark to light progression (11 December 2026).** The site opens dark and moves into lighter sections, like the switch from the 3D house into real photography. Material order down a page: granite, weathered steel, poured concrete, architectural paper. Grey is a material language, not a background colour.

**3.2 The Osborn Grey palette** (public website only; independent of the Contractor OS navy/tan theme):

| Token | Value | Role |
| --- | --- | --- |
| graphite | #242526 | Deep recesses, shadows, contrast; footer |
| granite | #393A39 | Primary immersive background |
| weathered steel | #565857 | Structural surfaces, intermediate tones, section seams |
| Osborn Grey | #828480 | Brand accents and material transitions (never body text) |
| pewter | #B4B6B2 | Secondary text and architectural details on dark |
| poured concrete | #D6D5D0 | Lighter content sections |
| architectural chalk | #F0EFEB | Light text on dark; brightest editorial surfaces |

Measured contrast (WCAG ratio) that the token rules must respect:
- chalk on graphite 13.35, granite 9.93, steel 6.23: any text.
- pewter on graphite 7.51, granite 5.59: any text. On steel 3.51: large text (24px+, or 18.66px+ bold) only.
- Osborn Grey on graphite 4.07, granite 3.03: large text and non-text graphics only. On steel 1.90: decorative only. On concrete 2.57 and chalk 3.28: decorative or large graphics only.
- graphite on concrete 10.45, chalk 13.35; granite on concrete 7.77, chalk 9.93; steel on concrete 4.88, chalk 6.23: any text.
- Textured surfaces: text must also pass against the lightest 0.5% of texture pixels (granite texture lightest is about #4a4a4a). The test suite enforces this (§8).

**3.3 Material textures.** Granite and concrete are cloudy, mottled stone: low-frequency light/dark clouds, mid-size blotches, fine speck and sparse flecks, darker edges and directional light. No visible tile repeat. Paper is a light wash over the concrete texture. Footer is the granite texture taken down to graphite. The two textures used in the mockup (`docs/design/2026-12-11-phase-02-mockup/granite.jpg`, `concrete.jpg`, 1800 × 1100) were generated for this project (procedural noise, no third-party imagery) and are approved as the starting assets.
- Texture tooling (builder's ruling, no new package): textures are fixed, approved image files, not regenerated at build time. Web-sized variants and their measurements (lightest 0.5% luminance per file) are produced once in Claude's shell and committed together with a small manifest (file, size, SHA-256, measured lightest value). The contrast test checks every text/surface pairing against the manifest values and fails if any texture file's hash no longer matches its manifest entry, so a changed texture cannot ship unmeasured.
- Generated files carry a content-credentials (C2PA) provenance block added when they are transferred; Chris confirmed this is fine (12 December 2026). Manifest hashes are taken from the files as committed.

**3.4 Typography.** Headlines: **Antonio** 700, uppercase, oversized and condensed, line-height about 0.92. Body and UI: **Hanken Grotesk** (variable). Both self-hosted through Fontsource (`@fontsource/antonio`, `@fontsource-variable/hanken-grotesk`, OFL-1.1, approved by Chris 11 December 2026); nothing loads from Google. Editorial, asymmetric composition rather than centred templates.

**3.5 Logo.** The real Osborn wordmark (eagle circle as the "O", serif lettering) from the Contractor OS repo (`cja86104/Osborn-Renovations-Primary`, `docs/design/2026-12-08-locked-mockups/osborn-wordmark-navy.png`, 1635 × 440 PNG), recoloured only: chalk for dark grounds, graphite for light grounds. The black-and-white eagle emblem from the same folder (`osborn-eagle-emblem.png`, 1254 × 1254), with a chalk-line version for dark grounds. No redrawn or sans-serif version of the logo. Chris approved copying the app's brand files into this repo, and on 11 December 2026 confirmed this is the actual company logo and approved the chalk and graphite recolours for the public site (decision D03 resolved for the logo; fonts approved separately in §3.4).
- No vector (SVG) wordmark or emblem exists in either repo (checked 11 December 2026), so the PNG originals are the sources. A vector version would be a new logo asset needing Chris/client approval.
- The recoloured versions exist (made for the mockup by a colour swap only, alpha unchanged) and are in `docs/design/2026-12-11-phase-02-mockup/`: `wordmark-chalk.png`, `wordmark-graphite.png`, `emblem-chalk.png` (chalk lines, transparent ground), plus `emblem.png` (the original, resized). The build ships web-optimised copies of these, sized for their use.
- Placement: the wordmark is the logo in the header and footer (it already contains the eagle). The emblem is used for the favicon / app icon, and is available to later phases as a mark; it is not repeated next to the wordmark.

**3.6 Buttons and controls.** Square corners. Primary on dark: chalk fill, graphite text. Primary on light: graphite fill, chalk text. Uppercase Hanken Grotesk, letter-spaced. Minimum 44 × 44 CSS px touch targets. Visible focus ring on every surface.

**3.7 Navigation.** Phone header bar shows the wordmark and the Menu button; Request an Estimate appears inside the menu (as in the mockup). Primary items: Services · Our Work · About · Client Portal · Request an Estimate (button). Desktop: inline in the header. Phone: a "Menu" button opening a full-screen menu with large Antonio items. Every item is built and tested now, but an item is only rendered when its destination exists: internal pages when their route is published, Client Portal only when a verified Contractor OS portal origin is configured (Phase 7). When no items are available the header shows the logo only and no Menu button.

**3.8 Copy.** "WE BUILD WHAT'S NEXT." is Chris's provisional headline until John Osborn's own line is approved. No other marketing copy ships in Phase 2. The company name is Osborn Renovations.

**3.9 Recorded for Phase 4 (not built here).** The 3D house starts in realistic greyscale and gains colour as it is built: foundation in natural grey concrete with exposed reinforcement; structure in subdued timber, steel and masonry tones; finishing with natural material colours emerging; the completed home in full realistic colour, surrounded by the Osborn Grey site. Callouts on the house lead to services; stages 01 Foundation, 02 Structure, 03 Finish.

**3.10 No intro or loading preview (Chris, 13 December 2026).** The proposed "Osborn Arrival" eagle introduction is cancelled. There is no intro animation or loading preview before the site; visitors land directly on the homepage. The blueprint's no-waiting rule stands without exception.

## 4. Approaches considered (styling architecture)

| Approach | Trade-off | Outcome |
| --- | --- | --- |
| Plain CSS with naming conventions | No tooling, but nothing prevents style collisions as the site grows | Not chosen |
| Tailwind CSS | Fast, and matches Contractor OS; adds a framework and plugin, look lives in class lists, ties this site's tooling to the app's | Not chosen; the products are separate |
| **CSS Modules + global design tokens and a material system** | Scoped component styles, no framework; strict TypeScript needs exact typings | **Chosen by Chris** |

Verified on 11 December 2026 with the project's exact TypeScript 6.0.3 configuration: Vite's default typing makes every class lookup `string | undefined` under `noUncheckedIndexedAccess`. With `allowArbitraryExtensions: true` and a declaration file per stylesheet (`Header.module.css` → `Header.module.d.css.ts`) listing its classes, lookups type cleanly and a misspelled class fails typecheck. No package and no casts. The declaration files are generated by a project-owned script, and a unit test fails if any declaration differs from its stylesheet.

## 5. Architecture

```
app/
  styles/
    tokens.css        colour, type scale, spacing, layout widths, z-index, focus ring
    materials.css     surfaces (granite, steel, concrete, paper, graphite): texture, scale, lighting, edges, shadows, on-surface text colours
    typography.css    font imports, display/body/label styles
    motion.css        durations, easings, reduced-motion rules
    responsive.css    breakpoints as custom media / documented widths, container rules
    global.css        reset, base elements, skip link, imports the above in order
  components/
    navigation/       SiteHeader, DesktopNav, MobileMenu, SiteFooter, nav item registry
    (architecture/, craftsmanship/, portfolio/, estimate/ arrive with their phases)
    shared building blocks for Phase 2 (Surface, DisplayHeading, Kicker, Button) live in components/ui/
  experience/         Phase 4 only (geometry, materials, lighting, cameras, construction)
```

- Global CSS holds only tokens, materials, typography, motion, responsive rules and base elements. Component appearance lives in that component's `.module.css`, using tokens and material classes only (no raw hex values in components; lint/test enforced, §8).
- Every surface is a material: a section declares its surface (granite, steel, concrete, paper, graphite) and inherits the correct background, text, secondary-text, rule and focus colours for that surface. Components never pick text colours independently of the surface they sit on.
- Navigation availability is derived from one place (the published route list `PRERENDERED_PATHS` plus the Phase 7 portal configuration) so a link can never point at a missing page.

## 6. Phase 2 deliverables

1. Style system files (§5), fonts and texture assets wired in, with responsive texture sizes for phones.
2. `SiteHeader` (logo home link, desktop nav, Menu button), `MobileMenu` (full-screen; focus moves into it, Tab stays inside, Escape and Close shut it and return focus to the Menu button, page behind is inert and does not scroll), `SiteFooter` (logo, footer nav, © Osborn Renovations, Privacy and Accessibility links only when those pages exist).
3. Building blocks: `Surface`, `DisplayHeading`, `Kicker`, `Button`/button-styled link, skip link to main content.
4. Root layout using the shell on every page; home page (granite opening, provisional headline, no other content); not-found page restyled (paper or concrete surface, Antonio heading, home link) and still never indexed.
5. Asset register entries for every shipped asset (wordmark recolours, emblem versions, textures, fonts) with source, licence or consent, and approval.
6. Updated README, CLAUDE.md, PHASE-02 doc, security checklist, blueprint §15/§16.

## 7. Performance and accessibility requirements

- Budgets (blueprint §11.1): initial JavaScript ≤ 200 KiB gzip; initial critical images and fonts ≤ 500 KiB. Only the font weights and subsets actually used are loaded. Textures load at a size suited to the viewport.
- WCAG 2.2 AA: landmarks, one h1 per page, skip link, visible focus, 44 px targets, no colour-only meaning, zoom/reflow to 320 px with no horizontal scrolling, reduced motion respected (menu opens without animation), text readable at browser font-size increases.
- Phone: safe-area insets, dynamic viewport height, no hover-only information. Physical iPhone Safari check by Chris.

## 7a. Menu review build (Chris's choice, 11 December 2026)

Because no menu destination exists in Phase 2, the menu is exercised through a separate **review build**, never through the production site:
- A dedicated script (`npm run build:review`) produces a build into its own output folder (not `build/client`, so it can never be deployed by `vercel.json`). It adds exactly one extra page that renders the real `SiteHeader`, `MobileMenu` and `SiteFooter` with every navigation item switched on, pointing at clearly fake in-page targets, and marked `noindex`.
- The switch lives in build configuration on the Node side (not in `app/` browser code, which may not read environment variables). The production `npm run build` is unchanged.
- A build-output test proves the production build contains no review page, no review route in the client manifest, and no review-only strings.
- Playwright runs the menu tests (keyboard, touch, Escape, focus return, inert background, overflow, reduced motion) against the review build; the existing routing tests keep running against the production build. Chris also uses the review build for the visual comparison with the mockup.
- No new packages.

## 8. Verification

- Unit: nav registry (item shown only when its route/portal exists); CSS module declarations match stylesheets; every token text/surface pairing used by materials meets its contrast threshold (including texture lightest pixels); no raw hex outside tokens/materials.
- Build output: fonts and textures are self-hosted (no external font or image URLs); size budgets; robots rules unchanged (home noindex until Phase 3, not-found always noindex).
- Browser (Chris, Windows): against the review build (§7a): keyboard and touch menu behaviour, Escape and focus return, inert background, no horizontal overflow at 320, 390, 768 and 1280 px, reduced motion, existing routing tests still pass.
- Visual review: Chris compares desktop and phone against the approved mockup; physical iPhone Safari.
- Code review by a fresh reviewer; every finding fixed.

## 9. Left to the builder

Exact type scale and spacing steps, breakpoint values, texture export sizes and formats (within the budgets), file names inside the folders above, the generator script's implementation, how the menu traps focus (native `inert` and `<dialog>` are acceptable if they pass the browser tests), and the component internals.
