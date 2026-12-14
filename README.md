# Osborn Renovations public website

Independent public website by Allen Code Co., designed around The Anatomy of a Build and Osborn in the Making. The licensed Contractor OS application is a separate product and is not a build or runtime prerequisite for the public website.

## Build authority and current state

- [Master blueprint](OSBORN-WEBSITE-BLUEPRINT.md): accepted scope and phased gates.
- [Repository instructions](CLAUDE.md): operating rules for all contributors.
- [Foundation decisions and blockers](docs/PHASE-01-FOUNDATION.md): approved selection and actual toolchain evidence.
- [Design system, layout and navigation](docs/PHASE-02-DESIGN-SYSTEM.md): Phase 2 decisions, files and evidence.
- [Asset register](docs/ASSET-REGISTER.md): reference and publication permissions.
- [Security review checklist](docs/SECURITY-REVIEW-CHECKLIST.md): required verification.

Phases 0 and 1 are accepted. Phase 2 (Osborn Grey design system, layout and navigation) is implemented, code-reviewed and tested, and awaits Chris's visual and physical iPhone checks and his acceptance. The site has a home page (granite opening with the provisional headline) and a real 404 page, both kept out of search engines until Phase 3, inside the site shell (skip link, header, footer). Navigation items appear only once their pages exist, so the live header currently shows the wordmark only. There are no server routes, environment variables or business content yet.

## Toolchain (Phase 1, verified 2026-12-11; fonts added in Phase 2)

| Layer | Version |
| --- | --- |
| Node | 24.24.0 locally (`.nvmrc`); `engines` `>=24 <25` with `engine-strict` so Vercel's own Node 24 release is accepted |
| npm (`packageManager`) | 11.21.3 |
| react / react-dom | 19.3.1 |
| react-router / @react-router/dev | 8.5.4 |
| vite | 8.4.2 |
| typescript | 6.0.3 (typescript-eslint 8.75.0 supports `<6.1.0`, so not 7.x) |
| eslint / @eslint/js / typescript-eslint / eslint-plugin-react-hooks | 10.17.0 / 10.0.1 / 8.75.0 / 7.1.1 |
| vitest | 5.1.2 |
| @playwright/test | 1.66.0 |
| @types/react / @types/react-dom / @types/node | 19.3.3 / 19.3.0 / 24.19.5 |
| @fontsource/antonio / @fontsource-variable/hanken-grotesk | 5.3.1 / 5.3.1 (OFL-1.1, approved 2026-12-11) |

All versions are exact (`save-exact`). Add or change a package only with Chris's approval.

## Setup

```powershell
nvm use 24.24.0
npm ci
```

`node_modules` is platform-specific (Windows and Linux build binaries differ); run `npm ci` whenever you switch machines. Never commit `node_modules`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build: prerenders known routes into `build/client`, then turns the not-found page into a root `404.html` and removes the SPA fallback |
| `npm run build:review` | Local-only build into `build-review/` that adds `/review/navigation`, where every header and footer item has a destination. Serve it with `node tests/e2e/serve.ts build-review/client 4174` and open http://127.0.0.1:4174/review/navigation (add `0.0.0.0` as a fourth argument to open it from a phone on the same Wi-Fi). Never deployed |
| `npm run css-types` | Writes the `X.module.d.css.ts` type declaration next to every CSS Module (run after adding or renaming a class) |
| `npm run typecheck` | Checks the CSS Module declarations are current, generates React Router route types, then strict `tsc --noEmit` |
| `npm run lint` | ESLint with type-aware strict rules; fails on any problem |
| `npm run test` | Unit tests (Vitest `unit` project) |
| `npm run test:build` | Builds, then checks the static output (Vitest `build-output` project) |
| `npm run test:e2e` | Builds and serves the production build (port 4173) and the review build (port 4174), then runs Playwright: routing tests on desktop Chromium and emulated iPhone 15 WebKit against production, menu tests on the same two engines against the review build. Every test also fails on page errors, console errors or failed asset requests. First run: `npx playwright install chromium webkit` |
| `npm run verify` | lint, typecheck, unit tests and build-output tests in sequence |

## Folder layout

| Path | Contents |
| --- | --- |
| `app/root.tsx`, `app/routes.ts`, `app/routes/` | Site shell and pages; `app/site-routes.ts` lists the prerendered paths |
| `app/styles/` | Tokens (the only hex colours), materials, typography, motion, responsive rules, global base; `textures/` with their measured manifest |
| `app/components/ui/` | Surface, DisplayHeading, Kicker, ButtonLink |
| `app/components/navigation/` | Nav registry, header, phone menu, footer |
| `app/assets/brand/`, `public/` | Wordmarks; favicon and home-screen icon |
| `config/` | Build steps and the review-build switch (Node only) |
| `scripts/` | CSS Module declaration generator, review build |
| `tests/unit/`, `tests/build-output/`, `tests/e2e/` | Vitest unit, Vitest build-output, Playwright |

## Routing and deployment

- Public pages are listed once in `app/site-routes.ts` (`PRERENDERED_PATHS`) and prerendered at build time; runtime SSR is off.
- Unknown URLs get `404.html` with HTTP 404. No catch-all rewrites. A build without the prerendered not-found page fails.
- Robots: home is `noindex, nofollow` until Phase 3; the not-found page is always `noindex` (set in each route's `meta()`).
- `vercel.json` deploys `build/client` as static files (`framework: null`, `npm ci`, `npm run build`, `trailingSlash: false`). Vercel behaviour is confirmed on a preview deployment, not by the local test server.

## Environment contract

Phase 1 has no environment variables. App code may not read `import.meta.env` or `process.env` (enforced by ESLint). The build-output test fails if `process.env`, `SUPABASE`, `service_role` or `sk_live` appear in browser files. Server-only values will never use the `VITE_` prefix.

## Build baseline

Measured 14 December 2026 (Phase 2, after the code-review fixes) from the production build on Node 24.24.0 / npm 11.21.3 (Linux). JavaScript is what `index.html` loads, gzip level 9. The build-output test enforces both budgets on every build.

| What | Size | Budget |
| --- | --- | --- |
| Home page JavaScript (9 files) | 114.80 KiB gzip | ≤ 200 KiB |
| Main stylesheet | 12.52 KiB raw, 4.57 KiB gzip | — |
| Fonts and images a first visit can download (all woff2 files, desktop textures, header wordmark, favicon) | 491.76 KiB | ≤ 500 KiB |

The fonts-and-images figure is a worst case: it counts both desktop textures (granite 203.9 KiB, concrete 174.0 KiB) although the home page shows only granite, every Hanken Grotesk subset (browsers fetch only the ones the page's characters need), the header wordmark (33.1 KiB) and the favicon (7.8 KiB). The apple-touch-icon is left out because iOS fetches it only when the page is added to the Home Screen. Phones load the 900px textures (44.4 and 37.1 KiB). **Only about 8 KiB of the budget is left:** any new texture, font weight or above-the-fold image needs something else to shrink first (for example, smaller desktop textures).

## Release boundary

No private business records, credentials, generated project depictions masquerading as real work, or client photos without approval belong in this repository. No production deployment is authorized. The only deployment is the noindexed check at osborn-site-sigma.vercel.app. `build-review/` is local only and never deployed. Phase 3 starts only after Chris accepts Phase 2.
