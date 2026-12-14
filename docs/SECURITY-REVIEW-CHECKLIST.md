# Security and privacy review checklist

This is a gate register, not a security attestation. No application or provider implementation currently exists. A check becomes verified only when actual test evidence is recorded in its owning phase. Review this list alongside the master blueprint.

| Gate | Owning phase | Required evidence | State |
| --- | --- | --- | --- |
| Supported runtime and dependency provenance | 1 | Verified registry metadata, exact versions, integrity lockfile and clean install | Verified 2026-12-11: exact matrix from registry metadata, 0 vulnerabilities, clean `npm ci` on Linux and Windows (docs/PHASE-01-FOUNDATION.md) |
| Strict compilation / lint / production gates | 1 | Actual command output, nonzero error fails build | Verified 2026-12-11: strict typecheck, type-aware lint, unit and build-output tests and production build all exit 0; the build fails if the 404 page is missing |
| Browser/server separation | 1, 6, 7 | No server-only imports or secrets in browser bundles; configuration validation | Phase 1 part verified: no env vars; ESLint bans `import.meta.env`/`process.env` in app code; build-output test checks browser files for leaks. Phase 2: the review-build switch (`OSBORN_REVIEW_BUILD`) is read only in Node-side build configuration (`config/build-mode.ts`); a build-output test proves the production output contains no review page, route or text. Phases 6–7 pending |
| Public routing boundary | 1, 8 | Known routes prerendered; unknown routes return real 404; no unapproved redirects | Phase 1 verified: local emulation + Playwright, and on Vercel (osborn-site-sigma.vercel.app): unknown paths 404, trailing slash 308 → 404, Directory Listing off |
| Accessible and responsive interface | 2, 4, 8 | Keyboard, reduced motion, contrast, screen-reader and physical-device evidence | Phase 2 part tested 2026-12-14 (Chromium and emulated iPhone WebKit): skip link, landmarks, one h1 per page; phone menu keeps focus inside, Escape/Close return focus, Back/Forward/links close it and release the scroll lock; page scroll locked while open (real wheel scrolling checked in Chromium; WebKit checks the lock style only); reduced motion removes the menu transition; contrast test covers text, muted text, focus ring and control borders on every surface incl. measured texture extremes; no horizontal overflow on the review page with all nav items at 320–1440 px and with a 20px default font. Physical iPhone Safari (touch scrolling behind the menu) and screen-reader checks pending; Phases 4 and 8 pending |
| Public facts and approved imagery | 2, 3, 5 | Verified source and explicit publication authorization; no private identifiers | Phase 2 part verified: logo recolours, icons, textures and fonts recorded with source and Chris's approval in docs/ASSET-REGISTER.md; fonts self-hosted (build-output test: no external font host). Phases 3 and 5 pending |
| Renderer and asset lifecycle | 4 | No blocked scroll or graphics failure breaking public routes; resource cleanup | Pending |
| Consent and publication revocation | 5, 7 | Controlled removal, purge and missing-authority denial proof | Pending |
| Public intake validation / abuse controls | 6 | Schema, bounds, origin policy, abuse limits, malformed inputs, private attachment checks | Pending |
| Durable intake, idempotency and recovery | 6 | Committed receipt, duplicates, interruption, verified delivery, redacted alert and recovery | Pending |
| Private storage/auth/database | 6, 7 | Auth before authorized private access; private files; if Supabase selected, reviewed migrations and direct RLS denial tests | Pending |
| App independence and tenant boundary | 7 | Correct authorized destination, no cross-company exposure, app-disabled mode, credential revocation | Pending |
| External delivery contract | 7 | Verified authentication, version, idempotency, acknowledgment and reconciliation | Pending |
| Portal redirect | 7 | Allowlisted verified HTTPS origin; no arbitrary redirect or shared session | Pending |
| Telemetry/consent | 6, 8 | No PII or secret leakage in analytics, logs, errors or URLs; truthful privacy notice | Pending |
| Deployment security headers | 8 | Actual CSP/framing/transport policy and regression results | Pending |
| Production commissioning / recovery | 9 | Explicit release authorization, configuration audit, recovery and rollback evidence | Pending |

No provider is commissioned, no account credentials have been collected, and no live security test has been performed. The only deployment is the Phase 1 check at osborn-site-sigma.vercel.app (no custom domain, noindexed pages). Blocked or pending gates cannot be represented as passed.
