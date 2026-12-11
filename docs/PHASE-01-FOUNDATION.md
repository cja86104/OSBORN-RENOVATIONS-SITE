# Phase 1 — Foundation and quality gates

**State:** Authorized by Chris on 11 December 2026; partially documented, blocked before dependency installation. Phase 0 is accepted. The master blueprint controls this document.

## Approved foundation selection (D02)

| Layer | Approved selection | Version status |
| --- | --- | --- |
| Runtime | Node 24 LTS | Exact supported patch not resolved and not locally verified |
| Package manager | npm | Local 11.12.1 observed; verify compatibility with selected Node patch |
| UI | React, React DOM | Exact matching versions not resolved |
| Build | Vite | Exact version not resolved |
| Routes/prerender | React Router framework mode, Vite integration | Exact compatible framework/plugin versions not resolved |
| Types | TypeScript strict, corresponding type packages | Exact versions not resolved |
| Lint | ESLint, compatible TypeScript/React rules | Exact compatible versions not resolved |
| Unit and integration | Vitest | Exact version not resolved |
| Browser tests | Playwright | Exact version/browser revisions not resolved |
| Deployment boundary | Independent Vercel deployment, static prerendered documents and separately scoped Node functions when commission of intake is approved | No deployment or cloud configuration performed |

Package names required for these selected tools must be resolved from official metadata and peer constraints (including framework plugin, types and lint rules). Record exact dependency/version matrix and deterministic lockfile only after registry verification. Do not add unrelated dependencies or choose a package version by guesswork. Renderer, 3D libraries, UI component systems, analytics and data providers are not approved in this phase.

## Architecture

Use React Router's Vite framework prerendering for known public routes. Prefer build-time rendering with runtime SSR disabled, explicit route inputs and published public content. For named service and project routes, enumerate only approved known slugs at build time when the content exists. Client navigation must not be the sole source of indexable content.

Confirm actual output directory, static asset handling, direct routes, trailing-slash/canonical policy and HTTP 404 through the chosen deployment-compatible runtime before marking this gate passed. Do not use catch-all rewrites that turn unknown public URLs into successful home responses. No app URL or app-specific credentials are needed to compile, serve or navigate the public site. No client portal, delivery adapter or private API is implemented here.

The independently commissioned intake server is deliberately deferred to Phase 6. Vercel functions are the approved runtime boundary, not evidence of a commissioned database, delivery service, permission model or endpoint. Set and validate public versus server-only configuration as actual capabilities are implemented; avoid fake values and do not expose secrets using Vite client environment variables.

## Actual environment evidence — 11 December 2026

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

## Remaining acceptance gates

| Gate | State / evidence required |
| --- | --- |
| Accepted blueprint and selected architecture | Passed, user approval recorded |
| Repository instructions and reference registers | Passed; full read-back and local document links verified |
| Supported runtime, exact package versions and integrity | Blocked; verify Node 24 project runtime and npm registry reachability |
| Manifest, reproducible npm lockfile and actual install | Blocked by runtime/registry |
| Strict TS, lint and test configurations; application shell | Not implemented; blocked by unverified toolchain |
| Environment-schema boundary, path routing and 404 | Not implemented; validate actual selected runtime |
| Actual code lint, typecheck, unit/integration tests, E2E tests, optimized build | Not run; no executable project |
| Build asset sizes, independence from app configuration and mobile verification | Not measured; requires actual production build and browser/device evidence |
| Security and asset checks | Registers exist; actual evidence is pending implementation |
| Owner acceptance and Phase 2 authorization | Not requested yet; Phase 1 incomplete |

## Recovery sequence

1. Obtain an approved, available Node 24 LTS executable for project-local execution; never change global Node without permission.
2. Restore authorized registry access from the execution environment. Verify official registry metadata and compatible peer constraints. Do not switch to a mirror or skip verification.
3. Confirm exact versions and implement the actual manifest, deterministic lockfile, strict toolchain, test scripts, runtime configuration, route shell and Vercel routing boundary. Work only within this approved phase.
4. Perform clean install, lint, typecheck, unit/integration tests, browser regression, production build and preview/status checks. Record real commands and results, size baseline and mobile evidence.
5. Read the master blueprint and verify all Phase 1 acceptance requirements before reporting back for Chris's approval. No Git or deployment authorization is implied.

No application scaffold, dependency changes, release, credentials or production transactions were created in the blocked portion of the phase.
