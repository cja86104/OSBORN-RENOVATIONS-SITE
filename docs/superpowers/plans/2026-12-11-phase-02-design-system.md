# Phase 2 — Osborn Grey Design System, Layout and Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Osborn Grey material design system, the site shell (header, phone menu, footer, skip link, favicon), the restyled home and not-found pages, and a local-only review build that exercises the full navigation.

**Architecture:** Global CSS holds tokens, materials, typography, motion, responsive rules and base elements; every component styles itself with a CSS Module typed by a generated `*.module.d.css.ts` file. Navigation items are derived from the published route list and a portal setting, so production shows only working links. A Node-side build switch (`OSBORN_REVIEW_BUILD=1`) adds one review page and writes to `build-review/`, used only for Playwright and visual review.

**Tech Stack:** React 19.3.1, React Router 8.5.4 (framework mode, `ssr: false`), Vite 8.4.2, TypeScript 6.0.3 strict, CSS Modules, Fontsource (Antonio, Hanken Grotesk variable), Vitest 5.1.2, Playwright 1.66.0.

**Spec:** `docs/superpowers/specs/2026-12-11-phase-02-design-system-design.md` (authority for Phase 2), `OSBORN-WEBSITE-BLUEPRINT.md`. Visual reference: `docs/design/2026-12-11-phase-02-mockup/index.html` (headline font: Antonio).

## Global Constraints

- New packages allowed: `@fontsource/antonio@5.3.1` and `@fontsource-variable/hanken-grotesk@5.3.1` only (exact versions, Chris approved 2026-12-11). No other packages. No Three.js / React Three Fiber.
- Palette (exact): graphite #242526, granite #393A39, weathered steel #565857, Osborn Grey #828480, pewter #B4B6B2, poured concrete #D6D5D0, architectural chalk #F0EFEB. Hex values appear only in `app/styles/tokens.css`.
- Text contrast: ≥ 4.5:1 for text under 24px (18.66px bold), ≥ 3:1 for larger text and UI graphics, measured against the surface colour and against the lightest texture value of textured surfaces. Osborn Grey is never used for small text.
- Headlines Antonio 700 uppercase; body/UI Hanken Grotesk. Fonts self-hosted; no request to Google or any other font host.
- Square corners on buttons and controls; touch targets ≥ 44 × 44 CSS px; visible focus on every surface.
- Copy: only "We build what's next." (provisional headline), the nav labels (Services, Our Work, About, Client Portal, Request an Estimate), "Page not found", "Go to the home page", "Skip to content", "Menu", "Close", "© Osborn Renovations", and the existing page titles. No other marketing copy.
- A navigation item renders only when its destination exists; production Phase 2 shows the logo only (no Menu button, empty footer nav).
- No intro animation or loading preview (spec §3.10).
- No `@ts-ignore`, `as` casts, `eslint-disable`, raw hex in CSS Modules, `import.meta.env`/`process.env` in `app/`. Relative imports use `.ts`/`.tsx` extensions.
- Budgets: initial JS ≤ 200 KiB gzip; initial fonts + images referenced by the home page ≤ 500 KiB.
- Robots: home `noindex, nofollow` until Phase 3; not-found always `noindex`. Review page `noindex, nofollow`.
- Claude runs lint/typecheck/unit/build in Linux after `npm ci`; Chris runs Playwright on Windows after `npm ci`; Chris does all Git. Each task ends with a stop for Chris.

## Review Focus

1. **200% browser zoom / 320px width** — header, menu and headline must reflow with no horizontal scrolling and no clipped text. → Task 8 e2e at 320px and at 640px wide.
2. **Menu opened, then window widened to desktop** — the menu must close and the page must not stay scroll-locked. → Task 8 e2e.
3. **Very long headline wrap on a 320px phone** — "WE BUILD WHAT'S NEXT." must wrap between words, never overflow. → Task 7 e2e overflow check on home at 320px.
4. **Textures fail to load** — text must still be readable on the flat token colour beneath. → Task 3 contrast test also checks every pairing against the flat surface colour.
5. **Keyboard user on the production home page** — first Tab reaches "Skip to content", which moves focus to main content. → Task 6 e2e on the production build.

---

### Task 1: Brand and texture assets, manifest and asset register

**Files:**
- Create: `app/assets/brand/wordmark-chalk.png`, `app/assets/brand/wordmark-graphite.png` (height 96 px, width proportional), `public/favicon.png` (32 × 32), `public/apple-touch-icon.png` (180 × 180, emblem on chalk), `app/styles/textures/granite-1800.jpg`, `granite-900.jpg`, `concrete-1800.jpg`, `concrete-900.jpg`, `app/styles/textures/manifest.json`
- Modify: `docs/ASSET-REGISTER.md`
- Test: `tests/unit/texture-manifest.test.ts`

**Interfaces:**
- Produces: `manifest.json` = array of `{ "file": string, "width": number, "height": number, "sha256": string, "lightest": string }` where `lightest` is the hex colour at the 99.5th percentile of relative luminance. Consumed by Task 3.

- [ ] **Step 1: Write failing test** `texture-manifest.test.ts`: for each entry, the file exists in `app/styles/textures/`, its SHA-256 equals `sha256`, `lightest` matches `/^#[0-9a-f]{6}$/i`; the manifest lists exactly the four texture files; each `-900` file is ≤ 120 KiB and each `-1800` file ≤ 260 KiB.
- [ ] **Step 2:** `npm run test` → FAIL (files missing).
- [ ] **Step 3:** In Claude's shell, produce the assets from the approved sources: wordmark recolours from the app's `osborn-wordmark-navy.png` and the favicon/app icon from `osborn-eagle-emblem.png` (colour swap only, alpha unchanged, Lanczos resize); textures from the mockup's `granite.jpg`/`concrete.jpg` resized to 1800 and 900 wide (JPEG quality ≈ 82); compute SHA-256 (from the files as committed) and the 99.5th-percentile luminance colour; write `manifest.json`. Add asset register rows for each shipped asset (source, owner, licence/consent, approval, public file, alt text, identifying-data review, removal). Fonts get rows too (OFL-1.1, Fontsource 5.3.1).
- [ ] **Step 4:** `npm run test` → PASS. Stop for Chris.

### Task 2: Typed CSS Modules

**Files:**
- Create: `scripts/css-module-types.ts`
- Modify: `tsconfig.json` (add `"allowArbitraryExtensions": true`; include `scripts/**/*`), `package.json` scripts
- Test: `tests/unit/css-module-types.test.ts`

**Interfaces:**
- Produces: `extractClassNames(css: string): string[]` (sorted, unique; ignores comments, strings and `url(...)`; throws `Error` naming the class if a class is not a camelCase identifier `/^[a-z][A-Za-z0-9]*$/`), `renderDeclaration(classNames: readonly string[]): string`, `findCssModules(root: string): Promise<string[]>`. CLI: `node scripts/css-module-types.ts` writes `X.module.d.css.ts` next to every `app/**/X.module.css`; `--check` exits 1 listing stale or missing declarations.
- npm scripts: `"css-types": "node scripts/css-module-types.ts"`, `"typecheck": "node scripts/css-module-types.ts --check && react-router typegen && tsc --noEmit"`.
- Declaration format: `declare const styles: {\n  readonly a: string;\n  readonly b: string;\n};\nexport default styles;\n`

- [ ] **Step 1: Write failing tests**: `extractClassNames(".header{}\n.navLink:hover{} /* .ignored */ a{background:url(x.y.png)}")` equals `["header","navLink"]`; `extractClassNames(".nav-link{}")` throws `nav-link`; `renderDeclaration(["a","b"])` equals the format above; and a sync test: for every module found under `app/`, the declaration file on disk equals `renderDeclaration(extractClassNames(css))`.
- [ ] **Step 2:** `npm run test` → FAIL. **Step 3:** implement. **Step 4:** `npm run test` and `npm run typecheck` → PASS. Stop for Chris.

### Task 3: Style system and fonts

**Files:**
- Create: `app/styles/tokens.css`, `materials.css`, `typography.css`, `motion.css`, `responsive.css`, `global.css`
- Modify: `app/root.tsx` (import `./styles/global.css`), `package.json` (the two font packages)
- Test: `tests/unit/design-tokens.test.ts`

**Interfaces:**
- Produces (global custom properties): `--color-graphite|granite|steel|osborn-grey|pewter|concrete|chalk`, `--font-display`, `--font-body`, type scale `--text-*`, spacing `--space-*`, `--content-max`, `--gutter`, `--focus-ring`, `--duration-*`, `--ease-*`.
- Produces material classes (global): `.material-graphite`, `.material-granite`, `.material-steel`, `.material-concrete`, `.material-paper`. Each sets background (texture where specified in spec §3.3, phone texture below 900px, flat token colour beneath), and `--on-surface`, `--on-surface-muted`, `--surface-rule`, `--surface-focus` that components must use for text, rules and focus.
- `global.css` imports in order: tokens, typography, materials, motion, responsive; contains the reset, base elements, `.skip-link`, and `@media (prefers-reduced-motion: reduce)` disabling transitions and animations.

- [ ] **Step 1: Write failing tests** in `design-tokens.test.ts` (reads CSS files as text; parses custom properties):
  - tokens.css defines exactly the seven palette values above.
  - Every `*.module.css` and every styles file except `tokens.css` contains no hex colour (`/#[0-9a-f]{3,8}\b/i`).
  - For each material, `--on-surface` resolves to a palette token with contrast ≥ 4.5 against the material's flat colour and, for textured materials, against the manifest `lightest` value; `--on-surface-muted` likewise ≥ 4.5; `--surface-focus` ≥ 3.
  - typography.css imports only `@fontsource/antonio/latin-700.css` and `@fontsource-variable/hanken-grotesk/index.css` (or its latin subset file if present).
- [ ] **Step 2:** `npm run test` → FAIL. **Step 3:** `npm install @fontsource/antonio@5.3.1 @fontsource-variable/hanken-grotesk@5.3.1`, write the CSS. **Step 4:** `npm run test`, `npm run typecheck`, `npm run lint`, `npm run test:build` → PASS. Stop for Chris.

### Task 4: Building blocks

**Files:**
- Create: `app/components/ui/Surface.tsx` + `.module.css`, `DisplayHeading.tsx` + `.module.css`, `Kicker.tsx` + `.module.css`, `ButtonLink.tsx` + `.module.css` (and generated `.module.d.css.ts`)
- Test: `tests/unit/ui.test.tsx`

**Interfaces:**
- `type Material = "graphite" | "granite" | "steel" | "concrete" | "paper"` (exported from `Surface.tsx`)
- `Surface({ material, as = "section", id, className, children }: { material: Material; as?: "section" | "div" | "main" | "header" | "footer"; id?: string; className?: string; children: ReactNode })` → element with class `material-<material>` plus its module class.
- `DisplayHeading({ level, size, children }: { level: 1 | 2 | 3; size: "hero" | "section" | "page"; children: ReactNode })` → `<h{level}>` in Antonio.
- `Kicker({ children }: { children: ReactNode })` → `<p>` label with leading rule.
- `ButtonLink({ to, tone, children }: { to: string; tone: "on-dark" | "on-light"; children: ReactNode })` → React Router `<Link>`, square, ≥ 44px tall.

- [ ] **Step 1: Write failing tests** (renderToString): Surface `material="granite"` renders `<section class="material-granite …">`; `as="main"` renders `<main`; DisplayHeading level 1 renders `<h1`; ButtonLink renders `href="/x"`; Kicker renders a `<p>`.
- [ ] **Step 2–4:** FAIL → implement → `npm run test`, `typecheck`, `lint` PASS. Stop for Chris.

### Task 5: Navigation registry

**Files:**
- Create: `app/components/navigation/nav-items.ts`, `app/site-config.ts`
- Test: `tests/unit/nav-items.test.ts`

**Interfaces:**
- `type NavDestination = { kind: "page"; path: string } | { kind: "client-portal" }`
- `interface NavItemDefinition { label: string; destination: NavDestination; emphasis: "link" | "button" }`
- `interface NavItem { label: string; href: string; external: boolean; emphasis: "link" | "button" }`
- `PRIMARY_NAV: readonly NavItemDefinition[]` = Services `/services`, Our Work `/work`, About `/about`, Client Portal (client-portal), Request an Estimate `/request-estimate` (emphasis "button"), in that order. `FOOTER_LEGAL_NAV` = Privacy `/privacy`, Accessibility `/accessibility`.
- `availableNavItems(items: readonly NavItemDefinition[], publishedPaths: readonly string[], clientPortalUrl: string | null): NavItem[]`
- `app/site-config.ts`: `export const CLIENT_PORTAL_URL: string | null = null;` (Phase 7 sets a verified https origin).

- [ ] **Step 1: Write failing tests:** with `["/", "/404"]` and `null` → `[]`; with `["/", "/services", "/request-estimate"]` → Services then Request an Estimate (order kept, emphasis kept); with portal `"https://portal.example.com"` → Client Portal `{ href: "https://portal.example.com", external: true }`; portal `"http://portal.example.com"` or `"not a url"` → throws `Error` mentioning `https`; `"/404"` never yields an item even if listed as a destination.
- [ ] **Step 2–4:** FAIL → implement → PASS (`test`, `typecheck`, `lint`). Stop for Chris.

### Task 6: Site shell — header, phone menu, footer, skip link, favicon

**Files:**
- Create: `app/components/navigation/SiteHeader.tsx`, `MobileMenu.tsx`, `SiteFooter.tsx`, `site-shell.ts`, each with `.module.css`
- Modify: `app/root.tsx`
- Test: `tests/unit/site-shell.test.tsx`, `tests/e2e/routing.spec.ts` (skip link)

**Interfaces:**
- Consumes: Task 4 `Surface`, `ButtonLink`; Task 5 `NavItem`, `availableNavItems`, `PRIMARY_NAV`, `FOOTER_LEGAL_NAV`, `CLIENT_PORTAL_URL`; `PRERENDERED_PATHS`.
- `SiteHeader({ items }: { items: readonly NavItem[] })`: granite material; wordmark (chalk) linking to `/` with alt "Osborn Renovations"; at ≥ 960px items inline (button-emphasis item as `ButtonLink tone="on-dark"`); below 960px a "Menu" button (`aria-expanded`, `aria-controls`) when `items.length > 0`, none when empty.
- `MobileMenu({ items, open, onClose, returnFocusTo }: { items: readonly NavItem[]; open: boolean; onClose: () => void; returnFocusTo: RefObject<HTMLButtonElement | null> })`: native `<dialog>` opened with `showModal()` (gives Escape, inert background); full-screen granite; "Close" button; large Antonio links; page scroll locked while open; on close, focus returns to `returnFocusTo`; closes on link activation and when the viewport reaches ≥ 960px. Header and menu respect `env(safe-area-inset-*)`; the open menu uses dynamic viewport height (`100dvh`) so iPhone Safari's toolbar never hides the Close button.
- `SiteFooter({ items, legal }: { items: readonly NavItem[]; legal: readonly NavItem[] })`: graphite material, wordmark, footer nav (link items only, not the button), legal links, "© Osborn Renovations".
- `site-shell.ts`: `export function showsSiteShell(handle: unknown): boolean` — false only when `handle` is an object whose `siteShell` property is `false`.
- root: renders a skip link "Skip to content" targeting `#main-content`, `SiteHeader`, `<main id="main-content" tabIndex={-1}>` around the outlet, `SiteFooter` — all only when every current match `showsSiteShell(match.handle)`; links `favicon.png` and `apple-touch-icon.png`.

- [ ] **Step 1: Write failing tests** (renderToString via `createRoutesStub`): header with `[]` has the wordmark link `href="/"` and no `Menu` text and no `<nav`; header with two items renders both `href`s and a `Menu` button; footer contains "© Osborn Renovations"; `showsSiteShell(undefined)` true, `({ siteShell: false })` false, `({ siteShell: true })` true, `("x")` true. E2e (routing.spec): on `/`, first Tab focuses "Skip to content"; Enter moves focus to `#main-content`.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** `npm run test`, `typecheck`, `lint`, `test:build` PASS. Stop for Chris.

### Task 7: Home and not-found in the new look; build-output checks

**Files:**
- Modify: `app/routes/home.tsx`, `app/routes/not-found.tsx` (+ new `.module.css`), `tests/unit/routes-render.test.tsx`, `tests/build-output/static-output.test.ts`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Home: granite `Surface` opening with `DisplayHeading level={1} size="hero"` text "We build what's next." (uppercase by CSS); meta unchanged (title "Osborn Renovations", robots noindex, nofollow).
- Not-found: paper `Surface`, `DisplayHeading level={1} size="page"` "Page not found", `ButtonLink tone="on-light" to="/"` "Go to the home page"; meta unchanged.

- [ ] **Step 1: Update tests first:** routes-render expects `<h1` containing `We build what&#x27;s next.` on home; build-output: home HTML h1 is "We build what's next."; every font file referenced by built CSS is a local `/assets/*.woff2` and no built file contains `fonts.googleapis`, `fonts.gstatic` or `@import url(http`; home JS gzip ≤ 200 KiB and fonts + images referenced by the home page's CSS ≤ 500 KiB (gzip for text, raw bytes for binary); `favicon.png` and `apple-touch-icon.png` exist in `build/client`; e2e: home heading "We build what's next.", no horizontal overflow at 320, 390, 768 and 1280px on `/` and `/does-not-exist`.
- [ ] **Step 2:** FAIL. **Step 3:** implement. **Step 4:** `npm run test`, `typecheck`, `lint`, `test:build` PASS; record the new size baseline in README. Stop for Chris.

### Task 8: Review build and menu browser tests

**Files:**
- Create: `config/build-mode.ts`, `scripts/build-review.ts`, `app/routes/review-navigation.tsx` (+ `.module.css`), `tests/e2e/menu.spec.ts`, `tests/e2e/fixtures.ts`
- Modify: `app/routes.ts`, `react-router.config.ts`, `package.json`, `playwright.config.ts`, `tests/e2e/serve.ts`, `tests/e2e/routing.spec.ts`, `.gitignore`, `tests/build-output/static-output.test.ts`

**Interfaces:**
- `config/build-mode.ts`: `export const IS_REVIEW_BUILD: boolean = process.env.OSBORN_REVIEW_BUILD === "1";` (verified 2026-12-11: importing this into `app/routes.ts` and `react-router.config.ts` adds the route only in the review build; the production build contained no "review" string).
- `app/routes.ts`: insert `route("review/navigation", "routes/review-navigation.tsx")` only when `IS_REVIEW_BUILD`.
- `react-router.config.ts`: `buildDirectory: IS_REVIEW_BUILD ? "build-review" : "build"`; prerender adds `"/review/navigation"` only when `IS_REVIEW_BUILD`.
- `scripts/build-review.ts`: runs `react-router build` (via `spawn` with `shell: true` so it works in PowerShell and Linux) with `env: { ...process.env, OSBORN_REVIEW_BUILD: "1" }`, inheriting output and exiting with the child's exit code. `package.json`: `"build:review": "node scripts/build-review.ts"`. Added to `CLAUDE.md` in Task 9.
- Review page: `export const handle = { siteShell: false };` meta robots `noindex, nofollow`, title "Navigation review"; renders `SiteHeader` and `SiteFooter` with every `PRIMARY_NAV` and `FOOTER_LEGAL_NAV` item pointing at in-page anchors (`#review-services`, …) and Client Portal at `#review-client-portal`; below the header, one `Surface` per material (granite, steel, concrete, paper, graphite), each with a `Kicker`, a `DisplayHeading level={2}` naming the material, one sentence of body text naming the material, and `ButtonLink`s in the right tone; anchors exist for every item.
- `tests/e2e/serve.ts`: accepts `[dir] [port]` arguments, defaulting to `build/client` and `4173`.
- `tests/e2e/fixtures.ts`: the page-problem guard moved out of `routing.spec.ts`, shared by both specs.
- `playwright.config.ts`: second webServer `npm run build:review && node tests/e2e/serve.ts build-review/client 4174`; projects `review-desktop` (Desktop Chrome, 1280 × 800) and `review-mobile` (iPhone 15) run only `menu.spec.ts` with baseURL `http://127.0.0.1:4174`; existing projects ignore `menu.spec.ts`.
- `.gitignore`: add `build-review/`.

- [ ] **Step 1: Write failing tests.** Build-output: production `build/client` has no `review` directory, no file containing `review/navigation` or `Navigation review`. `menu.spec.ts` (on `/review/navigation`):
  - review-desktop: all five labels visible in the header; no "Menu" button; Tab order after the skip link: wordmark, Services, Our Work, About, Client Portal, Request an Estimate.
  - review-mobile: "Menu" visible with `aria-expanded="false"`; activating it opens the dialog (`aria-expanded="true"`), focus is inside the dialog; pressing Tab 12 times keeps focus inside the dialog; Escape closes it and focus returns to "Menu"; "Close" does the same; while open, `window.scrollY` is unchanged after a mouse-wheel scroll; selecting "Our Work" closes the menu and the URL hash becomes `#review-our-work`.
  - review-mobile: open the menu, resize to 1280 × 800 → the dialog is closed and the page scrolls again (Review Focus 2).
  - Both: with `reducedMotion: "reduce"`, the dialog's computed `transition-duration` is `0s`; no horizontal overflow at 320px and at 640px wide (Review Focus 1); the page-problem guard applies.
- [ ] **Step 2:** Run build-output and list the new e2e tests (`npx playwright test --list`) → build-output FAIL until implemented.
- [ ] **Step 3:** implement. **Step 4:** Claude: `npm run test`, `typecheck`, `lint`, `test:build`, `npm run build:review` PASS. Chris (Windows): `npm ci`, `npm run test:e2e` → all pass. Stop for Chris.

### Task 9: Docs, full verification, review and sign-off

**Files:**
- Create: `docs/PHASE-02-DESIGN-SYSTEM.md`
- Modify: `README.md` (commands `css-types`, `build:review`, size baseline, folder layout), `CLAUDE.md` (Phase 2 rules: tokens/materials usage, no raw hex, CSS Module typing, review build, current phase), `docs/SECURITY-REVIEW-CHECKLIST.md`, `OSBORN-WEBSITE-BLUEPRINT.md` (§06.1 palette replaced by the Phase 2 palette, §15, §16), `docs/ASSET-REGISTER.md` (final check)

- [ ] **Step 1:** Write the docs. **Step 2:** Clean run: delete `node_modules`, `build`, `build-review`, `.react-router`; `npm ci && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 3:** Whole-phase code review by a fresh reviewer; fix every finding with a failing test first; rerun Step 2.
- [ ] **Step 4:** Chris: `npm ci`, `npm run test:e2e` → all pass; visual comparison of `/review/navigation` (served locally with `node tests/e2e/serve.ts build-review/client 4174`) and the production home and 404 against the mockup; commit and push; physical iPhone Safari check of the Vercel deployment (home and 404) and of the menu on the review build served to the phone over Wi-Fi (`node tests/e2e/serve.ts build-review/client 4174 0.0.0.0`: open Menu, touch-scroll behind it, Close, Our Work) — added after the code review (14 December 2026). Record results in PHASE-02; request acceptance.
