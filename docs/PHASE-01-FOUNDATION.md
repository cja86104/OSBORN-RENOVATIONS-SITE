# Phase 1 — Foundation and quality gates

**State:** Authorized by Chris on 11 December 2026. Implemented by Claude on 11 December 2026. All gates pass, including the Vercel check and physical iPhone Safari. **Accepted by Chris on 11 December 2026.** Phase 0 is accepted. The master blueprint controls this document.

## Approved foundation selection (D02)

| Layer | Approved selection | Resolved exact version |
| --- | --- | --- |
| Runtime | Node 24 LTS | 24.24.0 locally (`.nvmrc`); `engines` `>=24 <25` with `engine-strict=true` |
| Package manager | npm | 11.21.3 (`packageManager`), same on Chris's Windows and Claude's Linux |
| UI | React, React DOM | 19.3.1 / 19.3.1 |
| Build | Vite | 8.4.2 |
| Routes/prerender | React Router framework mode, Vite integration | react-router 8.5.4, @react-router/dev 8.5.4 |
| Types | TypeScript strict, corresponding type packages | typescript 6.0.3; @types/react 19.3.3, @types/react-dom 19.3.0, @types/node 24.19.5 |
| Lint | ESLint, compatible TypeScript/React rules | eslint 10.17.0, @eslint/js 10.0.1, typescript-eslint 8.75.0, eslint-plugin-react-hooks 7.1.1 |
| Unit and integration | Vitest | 5.1.2 |
| Browser tests | Playwright | @playwright/test 1.66.0 (Chromium + WebKit; Firefox in Phase 8) |
| Deployment boundary | Independent Vercel deployment, static prerendered documents | `vercel.json`: framework null, `npm ci`, `npm run build`, output `build/client`, `trailingSlash: false`; no rewrites. Not yet deployed. |

TypeScript is 6.0.3 rather than the newest 7.0.2 because typescript-eslint 8.75.0 declares `typescript >=4.8.4 <6.1.0`. Peer constraints were read from registry metadata on 11 December 2026; a clean install reported no peer warnings and 0 vulnerabilities.

Package names required for these selected tools must be resolved from official metadata and peer constraints (including framework plugin, types and lint rules). Record exact dependency/version matrix and deterministic lockfile only after registry verification. Do not add unrelated dependencies or choose a package version by guesswork. Renderer, 3D libraries, UI component systems, analytics and data providers are not approved in this phase.

## Architecture

Use React Router's Vite framework prerendering for known public routes. Prefer build-time rendering with runtime SSR disabled, explicit route inputs and published public content. For named service and project routes, enumerate only approved known slugs at build time when the content exists. Client navigation must not be the sole source of indexable content.

Confirm actual output directory, static asset handling, direct routes, trailing-slash/canonical policy and HTTP 404 through the chosen deployment-compatible runtime before marking this gate passed. Do not use catch-all rewrites that turn unknown public URLs into successful home responses. No app URL or app-specific credentials are needed to compile, serve or navigate the public site. No client portal, delivery adapter or private API is implemented here.

The independently commissioned intake server is deliberately deferred to Phase 6. Vercel functions are the approved runtime boundary, not evidence of a commissioned database, delivery service, permission model or endpoint. Set and validate public versus server-only configuration as actual capabilities are implemented; avoid fake values and do not expose secrets using Vite client environment variables.

## Earlier environment evidence — ChatGPT session, 11 December 2026 (superseded)

Kept as history. The registry failure was specific to that execution environment; Node 25.9.0 was replaced by Node 24.24.0 via nvm-windows on Chris's machine.

| Command / inspection | Result |
| --- | --- |
| Inspect project directory and blueprint hash | Initially only accepted blueprint source; prior hash matched byte-for-byte verified Phase 0 |
| `node --version` | v25.9.0, exit 0; installed branch is end-of-life and not approved target |
| `npm --version` | 11.12.1, exit 0 |
| `pnpm --version` | 10.20.0, exit 0; not selected |
| `git --version` | 2.52.0.windows.1, exit 0; no Git mutation |
| `npm config get registry` | https://registry.npmjs.org/ |
| `npm view '<package>' version --json --fetch-retries=0 --fetch-timeout=5000` | Exit 1 for every queried package; ENOTFOUND / getaddrinfo for registry.npmjs.org |
| `npm cache ls` | No entries returned, exit 0 |
| Inspect Node installation and known runtime manager locations | Only C:\Program Files\nodejs\node.exe found; no nvm, fnm or Volta executable detected |

Queried package names: react, react-dom, vite, react-router, @react-router/dev, typescript, @types/react, @types/react-dom, @types/node, eslint, @eslint/js, typescript-eslint, eslint-plugin-react-hooks, vitest, @playwright/test and node. The DNS failure affects metadata resolution, not the correctness of any as-yet-unwritten app code. No dependency was installed.

Official reference checked: [Node.js release schedule](https://nodejs.org/en/about/previous-releases) lists 25 as EOL and 24 as LTS; [React Router prerendering](https://reactrouter.com/how-to/pre-rendering) describes static prerendering with runtime SSR disabled; [Vercel Node 24 support](https://vercel.com/changelog/node-js-24-lts-is-now-generally-available-for-builds-and-functions) establishes availability for build/function runtime. Refer back to the current official documentation at implementation to verify compatibility.

## Implementation evidence — Claude, 11 December 2026

Claude's Linux shell: Node 24.24.0, npm 11.21.3. Chris's Windows: Node 24.24.0 (nvm-windows), npm 11.21.3.

| Command | Result |
| --- | --- |
| `npm view` for each package and its peer/engine metadata | Registry reachable; matrix above resolved |
| `npm install` (exact versions) | Exit 0, 0 vulnerabilities, no peer warnings |
| Delete `node_modules`, `npm ci`, `npm ls --depth=0` | Exit 0; all 15 direct packages at the exact versions above; lockfile v3 includes Windows binaries (`@rolldown/binding-win32-x64-msvc`, `lightningcss-win32-x64-msvc`) |
| `npm run test` | 4 files, 22/22 passed (tests watched failing first) |
| `npm run typecheck` | Exit 0 |
| `npm run lint` | Exit 0, 0 problems; `import.meta.env`/`process.env` ban proven with a probe file |
| `npm run test:build` | Build exit 0; build-output 5/5 passed (watched failing with no build; leak check proven with a planted value; no source maps) |
| `npm run test:e2e` (Chris, Windows) | First run passed (12 tests). After the code review the suite grew to 18 tests (9 × desktop Chromium, 9 × emulated iPhone 15 WebKit) with page-error/console/asset guards and a hydration test. A guard false positive on the `/assets/` page load was fixed; rerun **passed 18/18** (`test-results/.last-run.json` status `passed`, 11 December 2026) |

Build output: `build/client/index.html`, `build/client/404.html` and hashed assets; no `404/` directory and no `__spa-fallback.html`. Home page JavaScript 111.68 KiB gzip (target ≤ 200 KiB): pass. Details in README.md.

Verified routing (local static emulation, not Vercel): `/` 200; `/?utm_source=…` 200; `/does-not-exist`, `/services/kitchens/extra` and `/404` return 404 with the not-found page; encoded path traversal returns 404.

## Vercel preview checklist (Chris creates the project and preview)

Record each result here before Phase 1 is accepted.

**Deployment used (Chris, 11 December 2026):** the project's first deployment of the main branch on its `*.vercel.app` address (Vercel's Production slot, no custom domain), used as the Phase 1 check. Vercel adds its own `X-Robots-Tag: noindex` header only to preview deployments, so item 4 relies on the page meta tags here.

1. Build log: Vercel's Node version (`node -v`, shown in the build log) is 24.x, and `npm ci` passes the `engines` check (`>=24 <25`).
2. Project settings: **Directory Listing is disabled** (it is a dashboard setting, not part of `vercel.json`).
3. Status codes (`curl -I <preview-url><path>`):
   | Path | Expected |
   | --- | --- |
   | `/` | 200, home page |
   | `/?utm_source=test` | 200, home page |
   | `/does-not-exist` | 404, not-found page |
   | `/services/kitchens/extra` | 404, not-found page |
   | `/404` | 404, not-found page |
   | `/assets` and `/assets/` | 404, not-found page (no file listing) |
   | `/404.html` | 200 (real file; the page carries `noindex`) |
   | `/index.html` | 200 (real file; second URL for home; canonical handling comes with Phase 3 SEO) |
4. Search: the preview is not indexed (`X-Robots-Tag: noindex` header from Vercel preview, plus the page meta).
5. Physical iPhone Safari: `/` and `/does-not-exist` load, show the right heading, no sideways scrolling, and the "Go to the home page" link works. Recorded separately from emulation.

Any mismatch with the local emulation is fixed (in `vercel.json` or the code) before Phase 1 is accepted.

### Results — https://osborn-site-sigma.vercel.app (Chris, 11 December 2026, `curl.exe` from Windows)

| Item | Result |
| --- | --- |
| 1. Node version / engines | Vercel built on Node 24.x; `engines` check passed |
| 3. `/` | 200, `<h1>Osborn Renovations</h1>` |
| 3. `/?utm_source=test` | 200, `<h1>Osborn Renovations</h1>` |
| 3. `/does-not-exist` | 404, `<h1>Page not found</h1>` |
| 3. `/services/kitchens/extra` | 404, `<h1>Page not found</h1>` |
| 3. `/404` | 404, `<h1>Page not found</h1>` |
| 3. `/assets` | 404, `<h1>Page not found</h1>` (no listing) |
| 3. `/assets/` | 308 Permanent Redirect, `Location: /assets` (Vercel `trailingSlash: false`), which returns 404 |
| 3. `/404.html` | 200, `<h1>Page not found</h1>` (as expected; page carries `noindex`) |
| 3. `/index.html` | 200, `<h1>Osborn Renovations</h1>` (as expected) |
| 2. Directory Listing disabled | Confirmed off (Chris) |
| 4. Not indexed | Page meta verified in build output; Production slot has no Vercel `X-Robots-Tag` (option A) |
| 5. Physical iPhone Safari | Passed (Chris): `/` and `/does-not-exist` — correct heading, no sideways scrolling, home link works |

Difference from local emulation: Vercel redirects trailing-slash URLs (308) to the slashless URL because of `trailingSlash: false`; the local test server answers them directly. The final status after the redirect is the same.

## Decisions made during implementation

- TypeScript 6.0.3, not 7.0.2: typescript-eslint 8.75.0 requires `<6.1.0`.
- `engines.node` is `>=24 <25` (any Node 24) because Vercel chooses the Node 24 patch release itself and may trail 24.24.0; `.nvmrc` pins 24.24.0 locally. `engine-strict=true` still refuses other majors (verified: Node 22 fails `npm ci` with EBADENGINE).
- The robots meta lives in each route's `meta()`: home `noindex, nofollow` until Phase 3; not-found `noindex` permanently.
- The build's `buildEnd` step creates a root `404.html` and removes `__spa-fallback.html`; a missing prerendered 404 fails `npm run build` with exit code 1 (verified by removing `/404` from the list, then restoring it).
- The local test server has no `<path>.html` rule (it served `404.html` with status 200 at `/404`); React Router only emits `<path>/index.html`.
- Playwright uses `127.0.0.1` rather than `localhost`, so it never resolves to IPv6 on Windows.
- Relative TypeScript imports use explicit `.ts`/`.tsx` extensions (needed by Node 24 type stripping for the test server).
- ESLint bans reading `process.env` or `import.meta.env` in `app/` (direct, computed, `globalThis.process.env` and destructuring), verified with probe files.
- Locked layout (replaces the proposed `src/` layout in blueprint §09): `app/` (routes and pages), `config/` (build helpers), `tests/unit`, `tests/build-output`, `tests/e2e`.

## Acceptance gates

| Gate | State / evidence |
| --- | --- |
| Accepted blueprint and selected architecture | Passed, user approval recorded |
| Repository instructions and reference registers | Passed; CLAUDE.md replaces AGENTS.md (v1.0.1) |
| Supported runtime, exact package versions and integrity | Passed; see matrix and evidence above |
| Manifest, reproducible npm lockfile and actual install | Passed; clean `npm ci` on Linux and Windows |
| Strict TS, lint and test configurations; application shell | Passed |
| Environment-schema boundary, path routing and 404 | Passed — no env vars by design; ESLint ban; build-output leak check; real 404 status confirmed on Vercel (results above) |
| Actual code lint, typecheck, unit/integration tests, E2E tests, optimized build | Passed |
| Build asset sizes, independence from app configuration and mobile verification | Sizes recorded, pass. Builds with no app configuration. Emulated iPhone passed; physical iPhone Safari passed on Vercel |
| Security and asset checks | Leak check and traversal tests pass; no assets published |
| Vercel preview routing check | Passed — https://osborn-site-sigma.vercel.app (results above) |
| Owner acceptance and Phase 2 authorization | Phase 1 accepted by Chris, 11 December 2026. Phase 2 authorized |

## Recovery sequence (resolved 11 December 2026)

The runtime and registry blockers were resolved: Node 24.24.0 installed with nvm-windows on Chris's machine, and registry access verified from Claude's shell. The original steps are kept as history.

1. Obtain an approved, available Node 24 LTS executable for project-local execution; never change global Node without permission.
2. Restore authorized registry access from the execution environment. Verify official registry metadata and compatible peer constraints. Do not switch to a mirror or skip verification.
3. Confirm exact versions and implement the actual manifest, deterministic lockfile, strict toolchain, test scripts, runtime configuration, route shell and Vercel routing boundary. Work only within this approved phase.
4. Perform clean install, lint, typecheck, unit/integration tests, browser regression, production build and preview/status checks. Record real commands and results, size baseline and mobile evidence.
5. Read the master blueprint and verify all Phase 1 acceptance requirements before reporting back for Chris's approval. No Git or deployment authorization is implied.

No release, credentials or production transactions were created in Phase 1. No deployment has been made.
