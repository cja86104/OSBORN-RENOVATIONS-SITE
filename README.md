# Osborn Renovations public website

Independent public website by Allen Code Co., designed around The Anatomy of a Build and Osborn in the Making. The licensed Contractor OS application is a separate product and is not a build or runtime prerequisite for the public website.

## Build authority and current state

- [Master blueprint](OSBORN-WEBSITE-BLUEPRINT.md): accepted scope and phased gates.
- [Repository instructions](CLAUDE.md): operating rules for all contributors.
- [Foundation decisions and blockers](docs/PHASE-01-FOUNDATION.md): approved selection and actual toolchain evidence.
- [Asset register](docs/ASSET-REGISTER.md): reference and publication permissions.
- [Security review checklist](docs/SECURITY-REVIEW-CHECKLIST.md): required verification.

Phase 0 is accepted. Phase 1 is in progress but blocked: no supported project Node runtime has been verified, and the npm registry is unreachable from the execution environment. No application, scripts, package manifest, lockfile, server routes or build outputs exist yet. The documents above record the precise remaining gates.

## Approved foundation

Node 24 LTS, npm, React and React DOM, Vite, strict TypeScript, React Router framework-mode prerendering, ESLint, Vitest and Playwright. The public site will be deployed independently on Vercel, with server functions added only when the approved independent intake workflow is implemented.

Exact versions and peer compatibility must be verified through the registry. Once resolved, the manifest, lockfile, actual commands, supported runtime enforcement, environment contract, direct-route/404 verification and build baseline will be documented in this file. Do not run an invented setup command or use an unverified package mirror.

## Release boundary

No private business records, credentials, generated project depictions masquerading as real work, or client photos without approval belong in this repository. No production deployment is authorized by Phase 1. Phase 2 starts only after Chris accepts the complete foundation gate.
