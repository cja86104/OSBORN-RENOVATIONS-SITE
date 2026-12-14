# CLAUDE.md — Osborn Renovations public website

Client: Osborn Renovations (owner John Osborn), Carlisle PA general contractor.
Builder: Chris Allen, Allen Code Co. (solo). Every "we" means Chris.

## Read first, every session

1. Read [OSBORN-WEBSITE-BLUEPRINT.md](OSBORN-WEBSITE-BLUEPRINT.md) in full before any plan or edit. It is the build authority for this website.
2. Read the doc for the current phase in [docs/](docs/) and the actual files you will touch.
3. Confirm the currently authorized phase in blueprint §15 (Build status). Work only inside it.

## Current phase

Phase 1 (Foundation and quality gates) was accepted by Chris on 11 December 2026. Phase 2 (Osborn Grey design system, layout and navigation) is in progress: design in docs/superpowers/specs/2026-12-11-phase-02-design-system-design.md, plan in docs/superpowers/plans/2026-12-11-phase-02-design-system.md. See [docs/PHASE-01-FOUNDATION.md](docs/PHASE-01-FOUNDATION.md). Do not start a phase without Chris's go-ahead.

## Hard rules (non-negotiable)

- **Never guess.** This is a live client build, not a playground. When asked to check something, look at the actual files and report only what they show. If a detail, client fact, contract or asset is missing, stop that piece of work and ask.
- **Git:** never create branches, commit, push, merge or deploy. Chris does all Git and releases himself.
- **No error suppression:** no `@ts-ignore`, `@ts-expect-error`, `as any`, unsafe casts, `eslint-disable`, `ignoreBuildErrors`, or skipped/weakened checks. Fix root causes.
- **No fakes:** no mock data, placeholder content, fake success states, TODO implementations, invented Osborn facts (reviews, prices, years in business, licenses, locations), or generated images presented as real Osborn work.
- **Complete files**, not snippets or diffs, unless Chris asks for a diff.
- **Work in named sections and stop between each** for Chris to confirm. Smallest safe change; don't refactor what wasn't asked.
- **Code-review findings are all fixed** — including "minor" ones. Nothing is deferred or ignored.
- **Packages:** approved selections only (blueprint §03, D02). No new dependency, renderer, UI kit, analytics, AI SDK, provider or model change without Chris's approval. Verify exact compatible versions before installing.
- **No machine-wide changes** (global Node, global npm packages, system settings) without Chris's permission.
- **AI:** none in this website's scope. If AI is ever approved, providers are OpenRouter or Ollama only — never the Anthropic API/SDK directly.
- **Secrets and data:** no secrets in Vite client variables, browser bundles, source maps, logs or the repo. No Contractor OS database access, keys, shared auth or app source in this repo. No client PII in URLs, analytics or logs.
- **Assets:** never publish a client photo, logo, font or other asset without recorded permission and provenance in [docs/ASSET-REGISTER.md](docs/ASSET-REGISTER.md).
- **If Supabase is ever approved here:** reviewed SQL migrations, RLS on every table, private storage, direct access-denial tests, auth before any private data access, no service key in the browser.

## Workflow

Use the superpowers skills workflow (brainstorming → writing-plans → executing-plans / test-driven-development → requesting-code-review → verification-before-completion).

For each section:
1. Read relevant files, dependencies, callers and contracts first.
2. Make the change.
3. Read the changed files back.
4. Run the real checks: lint, strict typecheck, relevant tests, optimized production build, and affected mobile/browser checks.
5. Fix every failure at the root before claiming done. If something cannot be verified, say so.
6. Record physical iPhone Safari results separately from emulation; never claim device results from emulation.

## Handoff report (end of every section/phase)

- Phase and status (planned / in progress / blocked / acceptance requested / accepted by Chris).
- Exact paths of files created, changed and deleted, and why.
- Commands run with exit codes and results; failures and root-cause fixes.
- Blueprint gate-by-gate status, known limitations, unverified items, out-of-scope findings.
- Then stop for Chris.

## Keeping this file current

Update this CLAUDE.md whenever a change calls for it: new scripts or commands, an approved toolchain/version matrix, new docs to follow, a phase change, or a new locked decision. Keep blueprint §15 Build status and §16 Amendment history in step with accepted changes.

## Stack (approved, D02)

Node 24 LTS, npm, React + React DOM, Vite, strict TypeScript, React Router framework mode with prerendering, ESLint, Vitest, Playwright. Independent Vercel deployment; Vercel Node functions only when the Phase 6 intake is approved. Not Next.js.

Exact versions are in README.md (Toolchain) and package.json. TypeScript stays on 6.0.x until typescript-eslint supports 7.

Commands (full table in README.md):
- `npm ci`: install exactly from the lockfile (run first whenever switching between Windows and Linux)
- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:build`: Claude's gates; `npm run verify` runs all four
- `npm run test:e2e`: Playwright (desktop Chromium + emulated iPhone 15 WebKit); Chris runs it on Windows
- `npm run build`: static output in `build/client`; `npm run dev`: dev server

Project layout:
- `app/site-routes.ts`: the only list of prerendered paths. Add a path only when its approved route and content exist.
- `app/routes.ts`, `app/root.tsx`, `app/routes/`: routes and pages
- `config/finalize-static-output.ts`: build step that creates the root `404.html` and removes the SPA fallback
- `tests/unit/`, `tests/build-output/`, `tests/e2e/`: Vitest unit, Vitest build-output, Playwright
- `vercel.json`: static Vercel deployment of `build/client`, no rewrites
- Relative TypeScript imports use explicit `.ts`/`.tsx` extensions.
- Robots meta is set per route in `meta()`: remove home's `noindex, nofollow` in Phase 3 (Chris, 2026-12-11); the not-found page keeps `noindex` permanently.
- `engines.node` is `>=24 <25` (Vercel picks its own Node 24 patch); `.nvmrc` pins 24.24.0 locally.
- Implementation decisions and the Vercel preview checklist are in docs/PHASE-01-FOUNDATION.md.

Environment: Chris works on Windows 11 with PowerShell, VS Code and GitHub Desktop.

## Who runs what

- **Claude** writes the files and runs install, lint, strict typecheck, unit tests and the production build in its Linux shell (this folder is mounted there).
- **Chris's Windows runtime:** Node 24.24.0 via nvm-windows, npm 11.21.3 (confirmed 2026-12-11).
- **Chris** runs the major test suites (full Playwright/browser runs, physical iPhone checks) on Windows, and does all Git: he adds the repo to Git and commits once the files are set up.
- **Claude's Linux runtime:** Node 24.24.0 + npm 11.21.3 (same as Chris's Windows), installed only inside Claude's workspace (not on Chris's machine). If it's missing in a new session, recreate it outside this folder:
  `mkdir -p $HOME/tools/node24 && npm install --no-save --prefix $HOME/tools/node24 node@24.24.0 npm@11.21.3`
  then put `$HOME/tools/node24/node_modules/.bin` first on PATH and confirm `node --version` (v24.24.0) and `npm --version` (11.21.3) before running anything.
- **node_modules is platform-specific.** Some build tools ship separate Linux and Windows binaries. The lockfile covers both, so whoever switches sides runs `npm ci` first: Chris before his Windows test runs, Claude before its Linux checks. `node_modules/` is never committed.

## Brand

Osborn's identity is grey (John's crew calls him "Osborn grey"): graphite #191919, steel #414347, osborn-grey #818489, concrete #C2C3C3, chalk #F1F0ED, plus the Osborn eagle emblem. Allen Code Co.'s orange (#f97316) is Chris's own brand and is **not** used on this client site. Any accent color needs Chris's approval.

## Related, separate product

Contractor OS — Osborn's licensed business app — lives in the separate `Osborn-Renovations-Primary` repo. It is reference-only from here: never modify it from this repo, and the website must build, run and deploy without it (blueprint §07).
