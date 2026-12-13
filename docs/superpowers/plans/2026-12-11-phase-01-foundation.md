# Phase 1 — Foundation and Quality Gates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A reproducible, strictly-checked React Router 8 + Vite project that prerenders known routes to static HTML, serves a real HTTP 404 for unknown URLs, and has working lint, typecheck, unit, build-output and browser test gates — with no design or business content yet.

**Architecture:** React Router framework mode with `ssr: false` and an explicit prerender list taken from one route source. A `buildEnd` hook turns the prerendered not-found page into a root `404.html` and removes the SPA fallback, so unknown URLs can never return the home page with 200. Output is plain static files in `build/client`, deployed independently on Vercel.

**Tech Stack:** Node 24.24.0, npm 11.21.3, React 19.3.1, Vite 8.4.2, React Router 8.5.4, TypeScript 6.0.3 (strict), ESLint 10.17.0 + typescript-eslint 8.75.0, Vitest 5.1.2, Playwright 1.66.0.

**Spec:** `OSBORN-WEBSITE-BLUEPRINT.md` (§03, §09, §11, §12 Phase 1) and `docs/PHASE-01-FOUNDATION.md`.

## Global Constraints

- Exact versions only (`--save-exact`); the matrix below is the only approved set. Verified 2026-12-11 in a clean install: 0 peer warnings, 0 vulnerabilities.

  | Package | Version | | Package | Version |
  |---|---|---|---|---|
  | react / react-dom | 19.3.1 | | typescript | 6.0.3 |
  | react-router | 8.5.4 | | @types/react | 19.3.3 |
  | @react-router/dev | 8.5.4 | | @types/react-dom | 19.3.0 |
  | vite | 8.4.2 | | @types/node | 24.19.5 |
  | eslint | 10.17.0 | | @eslint/js | 10.0.1 |
  | typescript-eslint | 8.75.0 | | eslint-plugin-react-hooks | 7.1.1 |
  | vitest | 5.1.2 | | @playwright/test | 1.66.0 |

- TypeScript is 6.0.3, not the newest 7.0.2: typescript-eslint 8.75.0 requires `typescript >=4.8.4 <6.1.0`.
- Runtime pinned: `.nvmrc` = `24.24.0`, `engines.node` = `">=24.24.0 <25"`, `packageManager` = `"npm@11.21.3"`, `.npmrc` `engine-strict=true`.
- No other packages (no `@vitejs/plugin-react`, testing-library, jsdom, `globals`, `isbot`, Vercel CLI, UI kits, analytics). Component tests use `react-dom/server` + `createRoutesStub` from react-router.
- No `@ts-ignore`, `@ts-expect-error`, `as any`, unsafe casts, `eslint-disable`, or weakened rules.
- No business content: Phase 1 pages carry no Osborn facts, copy, logo, colors or imagery (Phase 2/3). Every page carries `<meta name="robots" content="noindex, nofollow">` until Phase 3 (Chris, 2026-12-11).
- No environment variables exist in Phase 1. No `import.meta.env` or `process.env` in `app/`.
- No Git operations and no deployment by Claude. Chris commits and runs Playwright on Windows.

## Review Focus

1. **Nested unknown URL** (`/services/kitchens/extra`) — must return status 404 with the not-found page, never 200 or the home page. → Task 5 e2e.
2. **Query strings on known routes** (`/?utm_source=x`) — must return 200 home. → Task 5 e2e.
3. **Path traversal against the local test server** (`/../package.json`, `/%2e%2e/package.json`) — must return 404, never file contents. → Task 5 unit test of the server.
4. **Missing prerendered 404** (prerender list changed so `404/index.html` isn't produced) — build must fail loudly, not ship without a 404. → Task 2.
5. **No JavaScript** — home and not-found content must be in the raw HTML. → Task 4 integration test.

---

### Task 1: Toolchain manifest and lockfile

**Files:**
- Create: `package.json`, `package-lock.json` (generated), `.nvmrc`, `.npmrc`, `.gitignore`, `vitest.config.ts`

**Interfaces:**
- Produces: npm scripts used by every later task:
  `dev` = `react-router dev`; `build` = `react-router build`;
  `typecheck` = `react-router typegen && tsc --noEmit`; `lint` = `eslint .`;
  `test` = `vitest run --project unit`; `test:build` = `npm run build && vitest run --project build-output`;
  `test:e2e` = `playwright test`; `verify` = `npm run lint && npm run typecheck && npm run test && npm run test:build`.

- [ ] **Step 1:** Write `package.json`: `"name": "osborn-renovations-site"`, `"private": true`, `"type": "module"`, the engines/packageManager values above, the scripts above, empty dependency maps.
- [ ] **Step 2:** Write `.nvmrc` (`24.24.0`), `.npmrc` (`engine-strict=true` and `save-exact=true`), `.gitignore` (`node_modules/`, `build/`, `.react-router/`, `test-results/`, `playwright-report/`, `.env`, `.env.*`).
- [ ] **Step 3:** Install: runtime deps `react react-dom react-router`; dev deps everything else in the matrix, all at exact versions.
Run: `npm install` (Claude's Linux, Node 24.24.0 / npm 11.21.3). Expected: exit 0, `found 0 vulnerabilities`, no `ERESOLVE`/peer warnings.
- [ ] **Step 3b:** Write `vitest.config.ts` with two projects — `unit` (`tests/unit/**/*.test.{ts,tsx}`, environment `node`) and `build-output` (`tests/build-output/**/*.test.ts`, environment `node`).
- [ ] **Step 4:** Verify reproducibility: `rm -rf node_modules && npm ci && npm ls --depth=0`. Expected: exit 0; every version matches the matrix exactly.
- [ ] **Step 5:** Confirm the lockfile carries Windows binaries for Chris: `grep -c "win32-x64" package-lock.json` > 0. Expected: non-zero.

### Task 2: Static output finalizer

**Files:**
- Create: `config/finalize-static-output.ts`
- Test: `tests/unit/finalize-static-output.test.ts`

**Interfaces:**
- Produces: `finalizeStaticOutput(clientDir: string): Promise<void>` — moves `<clientDir>/404/index.html` to `<clientDir>/404.html`, removes `<clientDir>/404/`, removes `<clientDir>/__spa-fallback.html`. Throws `Error` whose message contains `404/index.html` if that file is missing.

- [ ] **Step 1: Write failing tests** (each builds its own temp dir with `fs.mkdtemp`):
  - `creates root 404.html from the prerendered not-found page` — given `404/index.html` containing `<h1>x</h1>`, after call `404.html` content equals it, `404/` does not exist.
  - `removes the SPA fallback` — `__spa-fallback.html` does not exist after call.
  - `fails loudly when the not-found page was not prerendered` — `await expect(finalizeStaticOutput(dir)).rejects.toThrow("404/index.html")`, and `__spa-fallback.html` is left untouched (nothing mutated before the check).
  - `leaves other prerendered pages untouched` — `index.html` content unchanged.
- [ ] **Step 2:** Run `npx vitest run --project unit tests/unit/finalize-static-output.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3:** Implement with `node:fs/promises` (`access` check first, then `rename`, `rm({ recursive: true })`, `rm`). The SPA-fallback removal must tolerate the file being absent only if React Router stops emitting it — use `rm(path, { force: true })`.
- [ ] **Step 4:** Run the same command. Expected: 4 passed.

### Task 3: Route shell, strict TypeScript and lint

**Files:**
- Create: `app/root.tsx`, `app/routes.ts`, `app/site-routes.ts`, `app/routes/home.tsx`, `app/routes/not-found.tsx`, `react-router.config.ts`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js`
- Test: `tests/unit/site-routes.test.ts`, `tests/unit/routes-render.test.tsx`

**Interfaces:**
- Consumes: `finalizeStaticOutput` (Task 2).
- Produces:
  - `app/site-routes.ts`: `export const PRERENDERED_PATHS: readonly string[]` = `["/", "/404"]`. Single source for the prerender list; Phase 2+ adds paths here only.
  - `react-router.config.ts`: `ssr: false`, `prerender: [...PRERENDERED_PATHS]`, `buildEnd` calling `finalizeStaticOutput(join(reactRouterConfig.buildDirectory, "client"))`.
  - `app/routes.ts`: `index("routes/home.tsx")`, `route("*", "routes/not-found.tsx")`.
  - Route modules export `default` component and `meta` returning a `title`.
- Values: root `<html lang="en">`; `<meta charSet="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, robots noindex meta (Global Constraints). Home renders `<main><h1>Osborn Renovations</h1></main>` and nothing else (company name only; all other content waits for Phase 3 — see open question 1). Not-found renders `<main><h1>Page not found</h1>` and a `<Link to="/">` with text `Go to the home page`</main>`; title `Page not found`.
- `tsconfig.json`: `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`, `isolatedModules`, `module: "preserve"`, `moduleResolution: "bundler"`, `target: "ES2023"`, `jsx: "react-jsx"`, `types: ["node", "vite/client"]`, `rootDirs: [".", "./.react-router/types"]`, `noEmit`; include `app`, `config`, `tests`, `.react-router/types/**/*`, root `*.ts`.
- `eslint.config.js`: `@eslint/js` recommended, `typescript-eslint` `strictTypeChecked` + `stylisticTypeChecked` with `parserOptions.projectService: true`, `eslint-plugin-react-hooks` recommended; ignores `build/`, `.react-router/`, `node_modules/`, `test-results/`, `playwright-report/`; `no-restricted-syntax` banning `MemberExpression[object.meta.name='import'][property.name='env']` and `process.env` in `app/**` (Global Constraints).

- [ ] **Step 1: Write failing tests:**
  - `site-routes.test.ts`: `PRERENDERED_PATHS` equals `["/", "/404"]`; contains no duplicates; every entry starts with `/`.
  - `routes-render.test.tsx` (using `createRoutesStub` + `renderToString`): home HTML contains `<h1>Osborn Renovations</h1>`; not-found HTML contains `Page not found` and `href="/"`; not-found `meta()` title is `Page not found`.
- [ ] **Step 2:** `npm run test`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the files listed with the values above.
- [ ] **Step 4:** `npm run test` → all unit tests pass (Tasks 2 and 3). `npm run typecheck` → exit 0. `npm run lint` → exit 0, 0 warnings.
- [ ] **Step 5:** `npm run build`. Expected: exit 0; log shows `/ -> build/client/index.html` and `/404 -> build/client/404/index.html`; afterwards `build/client/404.html` exists, `build/client/404/` and `build/client/__spa-fallback.html` do not.

### Task 4: Build-output gate and size baseline

**Files:**
- Test: `tests/build-output/static-output.test.ts`

**Interfaces:**
- Consumes: `npm run build` output in `build/client`.

- [ ] **Step 1: Write tests** reading files from `build/client`:
  - `home is complete static HTML` — `index.html` contains `<h1>Osborn Renovations</h1>`, `lang="en"`, the robots noindex meta.
  - `not-found page is a root 404.html` — `404.html` contains `Page not found` and `href="/"`; `404/` absent; `__spa-fallback.html` absent.
  - `only approved HTML documents are emitted` — the set of `*.html` files is exactly `index.html`, `404.html`.
  - `no environment or server-only values reach the browser` — no file under `build/client` contains `process.env`, `SUPABASE`, `service_role`, or `sk_live`.
- [ ] **Step 2:** `npm run test:build`. Expected: build then 4 passed.
- [ ] **Step 3:** Record the size baseline from the build log (each client JS asset, raw and gzip, plus total gzip) in `README.md` under "Build baseline", with date and Node/npm versions. Compare against the blueprint target (≤ 200 KiB gzip initial JS) and state pass/fail.

### Task 5: Browser routing tests (Chris runs)

**Files:**
- Create: `tests/e2e/static-server.ts`, `tests/e2e/serve.ts`, `playwright.config.ts`
- Test: `tests/unit/static-server.test.ts`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Produces: `createStaticServer(rootDir: string): http.Server` — serves files from `rootDir`; `/x` → `x/index.html` or `x.html` if present; anything else → body of `404.html`, status 404. Rejects any decoded path resolving outside `rootDir` with 404. GET/HEAD only (others 405). Correct `Content-Type` for html, js, css, json, svg, png, webp, woff2.
  This emulates Vercel's static behaviour for local testing only; it is not evidence of Vercel behaviour (Task 6, Step 5).
- `tests/e2e/serve.ts`: starts `createStaticServer("build/client")` on port `4173` (run directly by Node 24's built-in TypeScript type stripping, so `static-server.ts` uses erasable syntax only).
- `playwright.config.ts`: `webServer.command` = `npm run build && node tests/e2e/serve.ts`, `url` `http://localhost:4173`, `reuseExistingServer: false`; projects `desktop-chromium` (Desktop Chrome) and `mobile-webkit` (iPhone 15 device descriptor).

- [ ] **Step 1: Write failing unit tests** (`static-server.test.ts`, listen on port 0): `/` → 200 html with home h1; `/does-not-exist` → 404 with not-found body; `/../package.json` and `/%2e%2e/package.json` → 404 and body does not contain `"name"`; `POST /` → 405.
- [ ] **Step 2:** `npm run test` → FAIL. **Step 3:** implement. **Step 4:** `npm run test` → pass.
- [ ] **Step 5: Write `routing.spec.ts`:** `/` status 200 and heading `Osborn Renovations`; `/?utm_source=test` status 200 and same heading; `/does-not-exist`, `/services/kitchens/extra` and `/404` status 404, heading `Page not found`, clicking `Go to the home page` lands on `/` with the home heading; on both projects there is no horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] **Step 6:** Claude runs `npm run lint && npm run typecheck`. Chris runs on Windows: `npm ci`, `npx playwright install chromium webkit`, `npm run test:e2e`. Expected: all pass on both projects. iPhone result here is emulation, not a physical device.

### Task 6: Vercel boundary, docs, full verification and review

**Files:**
- Create: `vercel.json`
- Modify: `README.md`, `CLAUDE.md`, `docs/PHASE-01-FOUNDATION.md`, `docs/SECURITY-REVIEW-CHECKLIST.md`, `OSBORN-WEBSITE-BLUEPRINT.md` (§15, §16)

- [ ] **Step 1:** `vercel.json`: `"framework": null`, `"buildCommand": "npm run build"`, `"installCommand": "npm ci"`, `"outputDirectory": "build/client"`, `"trailingSlash": false`. No rewrites or redirects.
- [ ] **Step 2:** Docs: README gets real setup/commands, env contract ("none in Phase 1"), build baseline and the who-runs-what split; CLAUDE.md "Commands" section gets the real scripts; PHASE-01 doc gets the resolved version matrix, the actual command evidence (replacing the old ChatGPT blockers, which are kept as history), and gate states; security checklist rows for runtime/provenance and strict gates get their evidence; blueprint §15 Phase 1 → "acceptance requested", §16 adds the decision log line.
- [ ] **Step 3:** Clean run: `rm -rf node_modules build .react-router && npm ci && npm run verify`. Expected: every command exit 0. Record outputs.
- [ ] **Step 4:** Code review of the whole phase (superpowers:requesting-code-review). Fix every finding, rerun Step 3.
- [ ] **Step 5 (needs Chris's authorization — not a production release):** Chris links the repo to a new Vercel project and opens a preview deployment, then works through the "Vercel preview checklist" in docs/PHASE-01-FOUNDATION.md (Node version in the build log, Directory Listing disabled, status codes including `/assets`, `/404.html`, `/index.html`, preview not indexed). Physical iPhone Safari check of `/` and a 404 URL, recorded separately. Any mismatch with the local emulation is fixed in `vercel.json` before Phase 1 is accepted.
- [ ] **Step 6:** Handoff report per blueprint §13; stop for Chris.

## Chris's decisions (2026-12-11)

1. Home page shows `Osborn Renovations` from the start; every page stays noindexed until Phase 3 brings approved content (remove the noindex meta in Phase 3, not Phase 8).
2. Firefox browser coverage waits for Phase 8.
3. Chris creates the Vercel project and preview deployment from his own account.
4. Execution: native (Claude builds each task inline, stops after each task for Chris's OK; Chris commits). Every review finding gets fixed — no deferred minors.
