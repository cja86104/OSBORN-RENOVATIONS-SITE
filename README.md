# Osborn Renovations public website

Independent public website by Allen Code Co., designed around The Anatomy of a Build and Osborn in the Making. The licensed Contractor OS application is a separate product and is not a build or runtime prerequisite for the public website.

## Build authority and current state

- [Master blueprint](OSBORN-WEBSITE-BLUEPRINT.md): accepted scope and phased gates.
- [Repository instructions](CLAUDE.md): operating rules for all contributors.
- [Foundation decisions and blockers](docs/PHASE-01-FOUNDATION.md): approved selection and actual toolchain evidence.
- [Asset register](docs/ASSET-REGISTER.md): reference and publication permissions.
- [Security review checklist](docs/SECURITY-REVIEW-CHECKLIST.md): required verification.

Phase 0 is accepted. Phase 1 (foundation and quality gates) is implemented and its local gates pass; it awaits the Vercel preview check and Chris's acceptance. The site currently has a home page and a real 404 page only, both kept out of search engines until Phase 3. There are no server routes, environment variables or business content yet.

## Toolchain (Phase 1, verified 2026-12-11)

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
| `npm run typecheck` | Generates React Router route types, then strict `tsc --noEmit` |
| `npm run lint` | ESLint with type-aware strict rules; fails on any problem |
| `npm run test` | Unit tests (Vitest `unit` project) |
| `npm run test:build` | Builds, then checks the static output (Vitest `build-output` project) |
| `npm run test:e2e` | Builds and serves the output locally, then runs Playwright on desktop Chromium and emulated iPhone 15 WebKit; every test also fails on page errors, console errors or failed asset requests. First run: `npx playwright install chromium webkit` |
| `npm run verify` | lint, typecheck, unit tests and build-output tests in sequence |

## Routing and deployment

- Public pages are listed once in `app/site-routes.ts` (`PRERENDERED_PATHS`) and prerendered at build time; runtime SSR is off.
- Unknown URLs get `404.html` with HTTP 404. No catch-all rewrites. A build without the prerendered not-found page fails.
- Robots: home is `noindex, nofollow` until Phase 3; the not-found page is always `noindex` (set in each route's `meta()`).
- `vercel.json` deploys `build/client` as static files (`framework: null`, `npm ci`, `npm run build`, `trailingSlash: false`). Vercel behaviour is confirmed on a preview deployment, not by the local test server.

## Environment contract

Phase 1 has no environment variables. App code may not read `import.meta.env` or `process.env` (enforced by ESLint). The build-output test fails if `process.env`, `SUPABASE`, `service_role` or `sk_live` appear in browser files. Server-only values will never use the `VITE_` prefix.

## Build baseline

Measured 2026-12-11 from `npm run test:build` on Node 24.24.0 / npm 11.21.3 (Linux), Phase 1 shell only. Gzip sizes measured at level 9 from the built files; the JavaScript is what `index.html` loads.

| Asset | Raw | Gzip |
| --- | --- | --- |
| entry.client | 217.32 KiB | 67.17 KiB |
| jsx-runtime | 122.11 KiB | 39.62 KiB |
| lib | 10.08 KiB | 4.03 KiB |
| manifest | 1.17 KiB | 0.36 KiB |
| root | 0.59 KiB | 0.33 KiB |
| home | 0.24 KiB | 0.18 KiB |
| **Home page JavaScript total** | **351.51 KiB** | **111.68 KiB** |

Blueprint target (initial JavaScript, excluding deferred 3D): 200 KiB gzip or less. **Result: pass (111.68 KiB).** HTML: index.html 2,231 bytes; 404.html 2,294 bytes. No images or fonts yet.

## Release boundary

No private business records, credentials, generated project depictions masquerading as real work, or client photos without approval belong in this repository. No production deployment is authorized by Phase 1. Phase 2 starts only after Chris accepts the complete foundation gate.
