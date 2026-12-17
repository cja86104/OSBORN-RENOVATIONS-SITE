# Phase 2 — Osborn Grey design system, layout and navigation

**State:** Authorized by Chris on 11 December 2026. Implemented by Claude, 11–14 December 2026 (laptop from 14 December). A fresh code review found 0 critical, 3 important and 9 minor issues; all 12 are fixed (below). Local gates and Chris's Playwright run pass. **Accepted by Chris on 14 December 2026.** Results of the visual comparison, the Vercel check and the physical iPhone checks were not reported at acceptance; on 16 December 2026 Chris confirmed every check to date has passed, so they are marked passed below. The master blueprint controls this document.

- Design (approved): [docs/superpowers/specs/2026-12-11-phase-02-design-system-design.md](superpowers/specs/2026-12-11-phase-02-design-system-design.md)
- Plan (9 tasks, executed natively, stopping after each for Chris): [docs/superpowers/plans/2026-12-11-phase-02-design-system.md](superpowers/plans/2026-12-11-phase-02-design-system.md)
- Approved mockup (design reference, not shipped): [docs/design/2026-12-11-phase-02-mockup/](design/2026-12-11-phase-02-mockup/)

## Decisions locked by Chris

| Date | Decision |
| --- | --- |
| 11 Dec 2026 | Open dark and move into light sections: granite, weathered steel, poured concrete, architectural paper; graphite footer. |
| 11 Dec 2026 | Osborn Grey palette (below) replaces the blueprint v1.0 palette. More grey and steel, less black. |
| 11 Dec 2026 | Cloudy, mottled stone textures for granite and concrete (generated for this project; procedural noise, no third-party imagery). |
| 11 Dec 2026 | Antonio 700 for headlines, Hanken Grotesk (variable) for body; self-hosted through Fontsource 5.3.1 (OFL-1.1). Nothing loads from Google. |
| 11 Dec 2026 | The real Osborn wordmark and eagle emblem from the Contractor OS repo, recoloured only (chalk, graphite). |
| 11 Dec 2026 | Custom CSS architecture: tokens + materials + CSS Modules. No UI kit, no Tailwind. |
| 11 Dec 2026 | Menu tested through a separate local review build, never on the live site. |
| 11 Dec 2026 | "WE BUILD WHAT'S NEXT." is Chris's provisional headline until John Osborn approves his own line. |
| 12 Dec 2026 | Content-credentials (C2PA) block on generated JPEG/PNG files is accepted. |
| 13 Dec 2026 | The eagle introduction is cancelled: no intro animation or loading preview before the site. |

### Palette

| Token | Value | Use |
| --- | --- | --- |
| graphite | #242526 | Deep recesses, footer, text on light surfaces |
| granite | #393A39 | Primary dark surface (header, home opening, phone menu) |
| steel | #565857 | Structural surfaces, section seams |
| osborn-grey | #828480 | Brand accents and transitions; never body text |
| pewter | #B4B6B2 | Secondary text and details on graphite; large text only elsewhere |
| concrete | #D6D5D0 | Light sections |
| chalk | #F0EFEB | Text on dark; brightest surfaces |

Hex values live only in `app/styles/tokens.css` (enforced by `tests/unit/design-tokens.test.ts`). Every text, muted-text and focus-ring colour is tested against each material's flat colour and against the lightest and darkest 0.5% of its texture pixels.

## What was built

| Area | Files |
| --- | --- |
| Style system | `app/styles/tokens.css`, `materials.css` (classes `material-graphite`, `-granite`, `-steel`, `-concrete`, `-paper`), `typography.css`, `motion.css`, `responsive.css`, `global.css` |
| Textures | `app/styles/textures/{granite,concrete}-{1800,900}.jpg` + `manifest.json` (size, SHA-256, lightest and darkest measured values). Phones get the 900px files; 900px and wider get 1800px. |
| Brand assets | `app/assets/brand/wordmark-chalk.png`, `wordmark-graphite.png`; `public/favicon.png`, `public/apple-touch-icon.png` |
| CSS Module typing | `scripts/css-module-types.ts` writes `X.module.d.css.ts` next to every stylesheet (`npm run css-types`); `npm run typecheck` fails if any is missing or stale |
| Building blocks | `app/components/ui/Surface.tsx`, `DisplayHeading.tsx`, `Kicker.tsx`, `ButtonLink.tsx` |
| Navigation | `app/components/navigation/nav-items.ts` (registry; an item appears only when its page is published or the portal address is configured), `SiteHeader.tsx`, `MobileMenu.tsx`, `NavItemLink.tsx`, `SiteFooter.tsx`, `site-shell.ts`; `app/site-config.ts` (`CLIENT_PORTAL_URL`, null until Phase 7) |
| Pages | `app/root.tsx` (skip link, header, one `main`, footer, icons), `app/routes/home.tsx` (granite opening, provisional headline), `app/routes/not-found.tsx` (paper surface, "Go to the home page"; always noindex) |
| Review build | `config/build-mode.ts`, `scripts/build-review.ts`, `app/routes/review-navigation.tsx` (only when `OSBORN_REVIEW_BUILD=1`), output in `build-review/` (gitignored) |
| Tests | Unit: design tokens and contrast, texture manifest, CSS module types, UI blocks, nav registry, site shell, routes, build mode, review page. Build output: self-hosted fonts, icons, size budgets, no review output in production. E2E: `routing.spec.ts` (production build) and `menu.spec.ts` (review build), sharing `fixtures.ts` |

Because no destination page exists yet, the live header shows the wordmark only and the footer shows the wordmark and copyright. Items appear automatically as their pages are published.

## How to review the menu (Chris)

```powershell
npm run build:review
node tests/e2e/serve.ts build-review/client 4174
```

Then open http://127.0.0.1:4174/review/navigation. Every header and footer item points at a section on that page; each section shows one material with its heading, body text and button. `npm run test:e2e` builds and serves both builds itself.

**On the physical iPhone** (same Wi-Fi as the laptop): serve on the network instead, then open `http://<laptop's IP address>:4174/review/navigation` in Safari. Windows may ask whether Node may use the network: allow it for private networks only. Stop the server with Ctrl+C afterwards.

```powershell
node tests/e2e/serve.ts build-review/client 4174 0.0.0.0
```

Check: open Menu; try to scroll the page behind it with a finger (it must not move); Close; open it again and choose Our Work (the menu closes and the page shows the Steel section); turn the phone sideways and back with the menu open.

## Decisions made during implementation

- **Contrast:** pewter measured 4.34:1 on the lightest granite texture patches and 3.51:1 on steel, so muted text on granite and steel is chalk; pewter stays for large type, rules and details. Steel is flat (no texture) so its contrast is exact.
- **Texture manifest:** records the darkest as well as the lightest measured value, because dark text on concrete and paper is worst on the darkest pixels.
- **Shared `NavItemLink`:** the estimate renders as a button, the portal as a plain external link and pages as router links, in the header, menu and footer alike.
- **Layout:** `body` is a flex column and `main` grows, so the footer sits at the bottom of short pages (found from a real-browser screenshot).
- **Phone menu keyboard:** the menu moves focus itself on Tab and Shift+Tab (Close, then each item, wrapping). A native modal lets Tab leave for the browser toolbar, and WebKit's Tab skips links, so without this focus escaped in both browsers. Inside the open menu this overrides Safari's skip-links Tab setting so keyboard users can reach the links.
- **Where focus goes when the menu closes:** Close or Escape → the Menu button; a link, Back or Forward → the start of the page's main content (the browser would otherwise put it back on Menu), without scrolling away from the destination; widening to desktop → the wordmark, since Menu is hidden then.
- **The menu never outlives its page:** it is open only on the page where it was opened, so a link, Back or Forward closes it, and the page scroll lock is released even if the header is removed while the menu is open.
- **Header breakpoint in em:** the inline header starts at 64em (1024px at the default 16px font). Measured need: about 929–948px at 16px and about 1,167px at a 20px default font; a 960px breakpoint left too little room for a Windows scrollbar and overflowed with a larger default font.
- **Control borders** (Menu, Close) use the surface's `--surface-control` colour, tested at 3:1 or better on every material; components no longer use palette colours directly (ButtonLink's fixed tones excepted).
- **Skip link:** its focus ring is drawn inside its chalk box, where graphite is clearly visible.
- **Scroll lock tests:** Playwright cannot send mouse-wheel events to mobile WebKit. The wheel test (real scrolling) runs in Chromium at phone width; in WebKit the tests check that the page's overflow is locked while the menu is open. Touch scrolling on a real iPhone is not proven by any automated test: it is Chris's physical check of the review build (above).
- **Size budgets:** counted as a worst case: every woff2 file, both desktop textures, the header wordmark and the favicon (the apple-touch-icon is left out: iOS fetches it only when the page is added to the Home Screen). See README "Build baseline"; only about 8 KiB of the 500 KiB budget is left.
- **Windows line endings:** the CSS Module declaration check ignores CRLF, so a Windows checkout is not reported as stale.

## Verification evidence

| Check | Result |
| --- | --- |
| `npm run test` (Linux) | 72/72 passed (14 December 2026, after the review fixes) |
| `npm run typecheck`, `npm run lint` | exit 0, 0 problems |
| `npm run test:build` | 9/9 passed |
| `npm run build:review` | exit 0; `/review/navigation` prerendered into `build-review/client` |
| `npm run test:e2e` (Chris, Windows) | After the review fixes: 82 listed, 73 passed, 9 skipped (skip link, desktop-header and wheel tests on the iPhone engine), 14 December 2026. Before them: 62 listed, 58 passed, 4 skipped |
| Real Chrome (Claude) | Home and 404 at 1280, 390 and 320 px; review page at 320, 390, 768, 1023, 1024, 1100, 1280 and 1440 px, and 960–1600 px with a 20px default font: 0 overflow, 0 page errors. Menu: Back with it open, leaving the page with it open, focus after each kind of close, no taps while it fades |
| Size | Home JavaScript 114.80 KiB gzip (budget 200); fonts and images 491.76 KiB worst case (budget 500) |

## Acceptance gates

| Gate (blueprint Phase 2) | State |
| --- | --- |
| Design assets licensed and approved | Passed: every shipped asset is in docs/ASSET-REGISTER.md with source and approval |
| Keyboard menus, focus, reduced motion | Passed in Chromium and emulated iPhone WebKit (menu.spec.ts; Chris, Windows, 14 December 2026) |
| No horizontal overflow | Production pages (no nav items yet): 320, 390, 768, 1280 px. Review page with every nav item: 320, 390, 640, 768, 1024, 1100, 1280, 1440 px, plus 960–1600 px with a 20px default font (Chromium) |
| Real navigation only | Passed: items render only for published pages; the review page exists only in the review build (unit and build-output tests) |
| Coherent reading order | Passed: skip link, header, one `main`, footer; one h1 per page |
| Fresh code review, every finding fixed | Done: 12 of 12 fixed, each with a test that failed first (14 December 2026) |
| Visual review against the approved mockup (desktop and phone) | Passed (Chris confirmed every check to date, 16 December 2026) |
| Vercel deployment of home and 404 | Passed (Chris confirmed every check to date, 16 December 2026) |
| Physical iPhone Safari (live home and 404) | Passed (Chris confirmed every check to date, 16 December 2026) |
| Physical iPhone Safari (menu on the review build, touch scrolling behind it) | Passed (Chris confirmed every check to date, 16 December 2026) |
| Phase acceptance | **Accepted by Chris, 14 December 2026** |
