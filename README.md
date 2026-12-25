# Osborn Renovations public website

Independent public website by Allen Code Co., designed around The Anatomy of a Build and Osborn in the Making. The licensed Contractor OS application is a separate product and is not a build or runtime prerequisite for the public website.

## Build authority and current state

- [Master blueprint](OSBORN-WEBSITE-BLUEPRINT.md): accepted scope and phased gates.
- [Repository instructions](CLAUDE.md): operating rules for all contributors.
- [Foundation decisions and blockers](docs/PHASE-01-FOUNDATION.md): approved selection and actual toolchain evidence.
- [Design system, layout and navigation](docs/PHASE-02-DESIGN-SYSTEM.md): Phase 2 decisions, files and evidence.
- [Public content and editorial home](docs/PHASE-03-PUBLIC-CONTENT.md): Phase 3 decisions, files and evidence.
- [Anatomy of a Build](docs/PHASE-04-ANATOMY-OF-A-BUILD.md): Phase 4 decisions, files and evidence.
- [In the Making and portfolio](docs/PHASE-05-IN-THE-MAKING.md): Phase 5 decisions, files, evidence, and how to add or remove a project.
- [Content sources](docs/CONTENT-SOURCES.md): the source of every Osborn fact on the site.
- [Asset register](docs/ASSET-REGISTER.md): reference and publication permissions.
- [Security review checklist](docs/SECURITY-REVIEW-CHECKLIST.md): required verification.

Phases 0 to 5 are accepted (Phase 3, verified public content and editorial home, on 15 December 2026). Phase 4 (Anatomy of a Build) was accepted on 16 December 2026. Phase 5 (In the Making and portfolio) was accepted on 16 December 2026. Phase 6 (estimate requests) is in progress (docs/superpowers/plans/2026-12-16-phase-06-estimate-requests.md); until it is switched on the site has no form. The site has a home page (John's headline, promise, the Anatomy of a Build, services, how a job runs, contact), Services, About, Privacy and Accessibility pages and a real 404 page. Every page except the 404 is open to search on https://www.johnosbornrenovations.com. Every Osborn fact comes from `app/content/company.ts` (sources in docs/CONTENT-SOURCES.md). The header links to Services and About, with a Call or text button (a compact Call link beside Menu on phones); the footer shows the phone, Carlisle, PA and the PA Home Improvement Contractor Registration. The Anatomy of a Build is a live 3D house (three.js) that builds itself as the visitor scrolls, loaded only when its section comes near, with stills and a blueprint drawing whenever 3D is unavailable or declined. About has John's portrait slot, showing "Image coming soon" until his photo arrives (the only placeholder allowed). The portfolio (`/work`, a page per project, a before/after slider and a home-page chapter) is built and publishes itself with the first real project; until then none of it appears. There are no forms, analytics, cookies, server routes or environment variables.

## Toolchain (Phase 1, verified 2026-12-11; fonts added in Phase 2, three.js in Phase 4, Supabase clients in Phase 6)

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
| three / @types/three | 0.187.0 / 0.187.0 (MIT; approved by Chris 2026-12-15 for Phase 4; types are dev-only) |
| @supabase/postgrest-js / @supabase/storage-js | 2.120.1 / 2.120.1 (MIT; approved by Chris 2026-12-16 for Phase 6; server functions and database tests only, never in the browser. Used instead of `@supabase/supabase-js`, whose sign-in types fail this project's strict typecheck under TypeScript 6) |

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
| `npm run build:review` | Local-only build into `build-review/` that adds `/review/navigation`, where every header and footer item has a destination, `/review/anatomy?stage=0..6` (one 3D stage, for rendering the stills), `/review/work` (portfolio layout) and `/review/detail-room` (all 17 completed specimens for visual review). Serve it with `node tests/e2e/serve.ts build-review/client 4174` and open http://127.0.0.1:4174/review/navigation (add `0.0.0.0` as a fourth argument to open it from a phone on the same Wi-Fi). Never deployed |
| `npm run stills` | Renders the 14 Anatomy stills (7 stages × 720 and 1440 px WebP) into `public/anatomy/` from the review build; run `npm run build:review` first. Takes an optional browser path (default: Playwright's Chromium). Rerun after any change to the 3D model, its colours or its lighting |
| `npm run css-types` | Writes the `X.module.d.css.ts` type declaration next to every CSS Module (run after adding or renaming a class) |
| `npm run typecheck` | Checks the CSS Module declarations are current, generates React Router route types, then strict `tsc --noEmit` |
| `npm run lint` | ESLint with type-aware strict rules; fails on any problem |
| `npm run test` | Unit tests (Vitest `unit` project) |
| `npm run test:build` | Builds, then checks the static output (Vitest `build-output` project) |
| `npm run test:e2e` | Builds and serves the production build (port 4173) and the review build (port 4174), then runs Playwright: routing tests on desktop Chromium and emulated iPhone 15 WebKit against production, menu tests on the same two engines against the review build. Every test also fails on page errors, console errors or failed asset requests. First run: `npx playwright install chromium webkit` |
| `npm run verify` | lint, typecheck, unit tests and build-output tests in sequence |
| `npm run test:db` | Database tests (Vitest `db` project) against the TEST Supabase project only: needs `TEST_SUPABASE_URL`, `TEST_SUPABASE_SECRET_KEY` and `TEST_SUPABASE_PUBLISHABLE_KEY` in `.env.local` and the migrations applied there (supabase/README.md). Fails, rather than skipping, when the keys are missing. Not part of `verify` |

## Folder layout

| Path | Contents |
| --- | --- |
| `app/root.tsx`, `app/routes.ts`, `app/routes/` | Site shell and pages; `app/site-routes.ts` lists the prerendered paths |
| `app/content/` | Company facts (`company.ts`), the published content pages (`pages.ts`), page copy and the home-page structured data |
| `app/components/content/` | ContactBlock, ProcessSteps, TextPage |
| `app/anatomy/` | The 3D: progress, the house as data (`house/`), colours (`palette.ts`), timeline, placement, scene, engine, lazy loader, stills |
| `app/components/anatomy/` | Anatomy section, stage (3D, still or blueprint drawing), blueprint drawing, scroll progress |
| `public/anatomy/` | The 14 generated stills (docs/ASSET-REGISTER.md) |
| `app/content/projects.ts`, `project-releases.ts` | The published projects (empty until John's first) and their private release IDs, checked at build time |
| `app/components/work/` | Portfolio grid, project page, before/after slider, home chapter |
| `config/check-photos.ts` | Build-time check that every supplied photo exists and has its asset-register row |
| `app/styles/` | Tokens (the only hex colours), materials, typography, motion, responsive rules, global base; `textures/` with their measured manifest |
| `app/components/ui/` | Surface, DisplayHeading, Kicker, ButtonLink |
| `app/components/navigation/` | Nav registry, header, phone menu, footer |
| `app/assets/brand/`, `public/` | Wordmarks; favicon and home-screen icon |
| `config/` | Build steps and the review-build switch (Node only) |
| `app/intake/` | Estimate request rules shared by the form and the server: fields, limits, choices, references, service slugs |
| `api/` | Vercel functions (server only): `estimate-uploads`, `estimate-requests` |
| `server/intake/` | The functions' logic, settings and Supabase store (server only; never imported by browser code) |
| `supabase/` | Database migrations and how to apply them |
| `scripts/` | CSS Module declaration generator, review build |
| `tests/unit/`, `tests/build-output/`, `tests/e2e/`, `tests/db/` | Vitest unit, Vitest build-output, Playwright, Vitest database tests (test Supabase project) |

## Routing and deployment

- Public pages are listed once in `app/site-routes.ts` (`PRERENDERED_PATHS`) and prerendered at build time; runtime SSR is off.
- Unknown URLs get `404.html` with HTTP 404. No catch-all rewrites. A build without the prerendered not-found page fails.
- Search: every published page is open to search and carries one canonical link (`canonicalLink` in `app/site-config.ts`, on `SITE_ORIGIN` https://www.johnosbornrenovations.com); the not-found page keeps `noindex` permanently. The build writes `sitemap.xml` and `robots.txt` from `PRERENDERED_PATHS` (`config/write-discovery-files.ts`), and `vercel.json` sends `X-Robots-Tag: noindex` on every `.vercel.app` address (launch, 21 December 2026; see docs/PHASE-08-LAUNCH.md).
- `vercel.json` deploys `build/client` as static files (`framework: null`, `npm ci`, `npm run build`, `trailingSlash: false`). Vercel behaviour is confirmed on a preview deployment, not by the local test server.

## Environment contract

The browser code has no environment variables. App code may not read `import.meta.env` or `process.env` (enforced by ESLint). The build-output test fails if `process.env`, `SUPABASE`, the other server key names, or the Supabase clients appear in browser files. Server-only values never use the `VITE_` prefix.

The server functions (Phase 6) read these Vercel environment variables. Until every required one is set, they answer 503 and save nothing.

| Variable | Production | Preview |
| --- | --- | --- |
| `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | production Supabase project | test Supabase project |
| `RESEND_API_KEY` | Resend key for the site | same |
| `INTAKE_EMAIL_TO` | john@johnosbornrenovations.com | Chris |
| `INTAKE_EMAIL_FROM` | chris@allencodeco.com | same |
| `INTAKE_ALERT_TO` | Chris and John, comma-separated | Chris |
| `INTAKE_HASH_SECRET` | a long random value | a different long random value |
| `CRON_SECRET` | a long random value | a different long random value |
| `INTAKE_ALLOWED_ORIGINS` | optional: the real domain(s), comma-separated, once live (Phase 8) | not needed |

Each deployment also accepts requests from its own Vercel addresses (`VERCEL_URL`, `VERCEL_BRANCH_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel provides). Database tests read only the `TEST_SUPABASE_` variables from `.env.local` (git-ignored; never production keys).

## Build baseline

Measured 16 December 2026 (Phase 5, clean install, after the code-review fixes) from the production build on Node 24.24.0 / npm 11.21.3 (Linux). JavaScript is what `index.html` loads, gzip level 9. The build-output test enforces all three budgets on every build.

| What | Size | Budget |
| --- | --- | --- |
| Home page JavaScript (15 files; the 3D is not among them) | 126.62 KiB gzip | ≤ 200 KiB |
| 3D chunk (`engine-*.js`: three.js and the scene), loaded only when the Anatomy section comes near | 138.37 KiB gzip | ≤ 250 KiB |
| Stylesheets the home page loads (8 files) | 23.90 KiB raw, 8.27 KiB gzip | — |
| Fonts and images a first visit can download (all woff2 files, desktop textures, header wordmark, favicon) | 494.95 KiB (24 December 2026, color eagle) | ≤ 500 KiB |

The fonts-and-images figure is a worst case: it counts both desktop textures (granite 203.9 KiB, concrete 174.0 KiB) although the home page shows only granite, every Hanken Grotesk subset (browsers fetch only the ones the page's characters need), the header wordmark (35.8 KiB) and the favicon (8.4 KiB). The apple-touch-icon is left out because iOS fetches it only when the page is added to the Home Screen. Phones load the 900px textures (44.4 and 37.1 KiB). The Anatomy stills (14 WebP files, 28–112 KiB each) are not counted: they load only when shown, one at a time, and never for a visitor who sees the 3D. **Only about 8 KiB of the budget is left:** any new texture, font weight or above-the-fold image needs something else to shrink first (for example, smaller desktop textures).

**The Detail Room, Section 3 (17 December 2026, Windows Node 24.24.0 / npm 11.21.3):** `/services` initial JavaScript is 133.01 KiB gzip (same conservative build-output calculation), initial media 491.76 KiB; limits remain 200/500 KiB. The public static HTML is 151,983 bytes raw, 22,967 bytes gzip: the lead board and all seventeen reading alternatives. The compact model data is in the Services route chunk; only the selected board is mounted. All-seventeen-board comparison remains local-only at `/review/detail-room`. To inspect the interactive route locally use `npm run build` then `node tests/e2e/serve.ts` and open http://127.0.0.1:4173/services. See docs/DETAIL-ROOM-SECTION-03.md.

## Release boundary

No private business records, credentials, generated project depictions masquerading as real work, or client photos without approval belong in this repository. Chris directed the launch on johnosbornrenovations.com on 21 December 2026 (docs/PHASE-08-LAUNCH.md); he does every release himself. The osborn-site-sigma.vercel.app address stays out of search. `build-review/` is local only and never deployed. Phase 6 starts only after Chris accepts Phase 5 and gives the go-ahead.
