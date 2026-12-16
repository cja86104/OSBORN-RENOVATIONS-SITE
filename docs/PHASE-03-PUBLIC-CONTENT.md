# Phase 3 — Verified public content and editorial home

**State:** Authorized by Chris on 15 December 2026. Implemented by Claude on 15 December 2026 (laptop). A fresh code review found 0 critical, 6 important and 6 minor issues; all 12 are resolved (below). Local gates pass after a clean install. Chris's Playwright run is green and his physical iPhone check passed (the Call link opens the dialler). **Accepted by Chris on 15 December 2026.** The master blueprint controls this document.

- Design (approved, with amendment): [docs/superpowers/specs/2026-12-15-phase-03-public-content-design.md](superpowers/specs/2026-12-15-phase-03-public-content-design.md)
- Plan (10 tasks, Task 9 dropped; executed natively, stopping after each for Chris): [docs/superpowers/plans/2026-12-15-phase-03-public-content.md](superpowers/plans/2026-12-15-phase-03-public-content.md)
- Facts and their sources: [docs/CONTENT-SOURCES.md](CONTENT-SOURCES.md)

## Decisions locked by Chris

| Date | Decision |
| --- | --- |
| 15 Dec 2026 | Facts come only from John Osborn (questionnaire and in-person answers, 15 December 2026), recorded in `app/content/company.ts` and docs/CONTENT-SOURCES.md. John's mailing address is private and never stored in the repository. |
| 15 Dec 2026 | No approval gate: John has given standing approval to Chris's changes; Chris approves the wording at each task. Task 9 (wording review file for John) dropped. |
| 15 Dec 2026 | Every page stays `noindex, nofollow` until the real domain is live in Phase 8 (replaces opening home to search in Phase 3). Vercel Web Analytics and Speed Insights off. |
| 15 Dec 2026 | One Services page now; individual service pages in Phase 5 with John's photos. |
| 15 Dec 2026 | Phones get a "Call" button beside Menu in the header. |
| 15 Dec 2026 | Never "licensed"; say "registered and insured". The BBB is not mentioned until Chris supplies the public profile link (the business is listed, accreditation not confirmed). |
| 15 Dec 2026 | Downtown Harrisburg (not served) stays off the pages, for the Phase 6 estimate form. Financing is not mentioned. |

## What was built

| Area | Files |
| --- | --- |
| Facts | `app/content/company.ts` (`COMPANY`, `SERVICE_AREA_IN_SENTENCE`) |
| Publishing | `app/content/pages.ts` (`CONTENT_PAGES`: Services, About, Privacy, Accessibility) drives `app/site-routes.ts` (prerendered paths), `app/routes.ts` and navigation |
| Copy | `app/content/home.ts`, `services.ts` (13 services; bathrooms, kitchens, basements lead), `about.ts`, `privacy.ts`, `accessibility.ts`, `text-page.ts` |
| Structured data | `app/content/structured-data.ts`: `HomeAndConstructionBusiness` JSON-LD on the home page only (name, legal name, phone, Carlisle PA US, service area, hours Mo–Su 08:00–17:00, founded 2006; email only once verified; no street address, ratings or reviews) |
| Pages | `app/routes/home.tsx` (headline, intro, Call or text button, John's promise, services, how a job runs, contact), `services.tsx`, `about.tsx`, `privacy.tsx`, `accessibility.tsx`; every page has its own title and description |
| Components | `app/components/content/ContactBlock.tsx`, `ProcessSteps.tsx`, `TextPage.tsx`; `ButtonLink` takes `to` (router) or `href` (plain link) |
| Navigation | Phone destination kind and "Call or text" item (`nav-items.ts`, items carry their `kind`); header Call link beside Menu on phones; footer phone, Carlisle, PA, registration line, legal links |
| Lint | ESLint bans every type assertion (`as`, `as const`, `<T>`) in all files, enforcing the CLAUDE.md hard rule |
| Tests | Unit: company facts, content pages, home copy, services, about, legal pages, structured data, nav, site shell, routes. Build output: published HTML list, unique titles and descriptions, robots on every page, registration and phone on every page, no unconfirmed claims (licensed, fully insured, BBB, accredited, ratings, stars), no unverified email, JSON-LD on home only, no cookies or outside scripts. E2E: every page loads directly and from links, footer facts, Call link at 320 and 390 px, wordmark proportions at 320 and 390 px, no sideways scrolling |

## Decisions made during implementation

- **Approval gate built, then removed:** Task 2 built draft-only pages and a review index; Chris removed the gate during Task 4. Every trace is gone from code; the spec and plan bodies are annotated where the amendment supersedes them.
- **Email:** hidden from every page and from the JSON-LD until `COMPANY.email.verified` is true. It is John's confirmed public web address, so it may appear in the site's code; the spec now says "never displayed" rather than "appears nowhere" (code review M2).
- **Privacy page stays true by test:** the build-output test fails on `document.cookie` in browser code or any outside script.
- **Accessibility page** makes no conformance claim: it states the aims and that the site "has not been formally audited".
- **Header on narrow phones (code review I1):** the real wordmark never shrinks; below 22.4375em (359px at the default font) the bar and buttons tighten, and only when nothing fits (320px with a 20px default font) do Call and Menu drop to a second row. Before the fix the logo was squeezed to 78% of its width at 320px, and far more with a larger default font.
- **Services and About details:** the specific work named in each service description, "founded in 2006", and John's own lines on the About page were confirmed by Chris from John on 15 December 2026 (CONTENT-SOURCES.md source C).
- **Banned-word check** matches whole words in the built HTML, so words like "decorating" or "upstairs" cannot trip it.

## Code review (fresh reviewer, whole phase)

| Finding | Resolution |
| --- | --- |
| I1 Wordmark squashed at 320 px | Fixed (above); e2e proportion check at 320 and 390 px; shown failing on the old build in real Chrome |
| I2 Home page had no meta description | Fixed; build-output test requires one unique description on every page except the 404 |
| I3 `as const` in an e2e test | Fixed; ESLint now bans all type assertions everywhere |
| I4 Extra guarantee after the warranty sentence | Removed; test requires the finish step to end on John's approved warranty wording |
| I5 About wording beyond recorded answers | Confirmed by Chris from John; recorded (source C) |
| I6 Service scope details not recorded | Confirmed by Chris from John; recorded (source C) |
| M1 Facts hardcoded in copy | Built from `COMPANY` |
| M2 Unverified email in browser JavaScript | Spec reworded to "never displayed" (public address); page and JSON-LD guards kept |
| M3 Approval-gate leftovers in tests and docs | Removed or annotated |
| M4 Test name said "menu", clicked the footer | Renamed |
| M5 Phone item detected from its address | Detected by its `kind` |
| M6 Tests restated the implementation | Literal expected route lists added |

## Verification evidence

| Check | Result |
| --- | --- |
| Clean run (Linux, 15 December 2026) | Deleted `node_modules`, `build`, `build-review`, `.react-router`; `npm ci` exit 0 (0 vulnerabilities); `npm run verify` exit 0; `npm run build:review` exit 0 |
| `npm run test` | 122/122 passed |
| `npm run test:build` | 14/14 passed |
| `npm run typecheck`, `npm run lint` | exit 0, 0 problems |
| `npm run test:e2e` (Chris, Windows) | Green after each of Tasks 3–8 and after the review fixes ("all green", 15 December 2026; counts not reported) |
| Real Chrome (Claude) | All 6 production pages and the review page at 320, 390, 768 and 1280 px: expected status, 0 overflow, wordmark proportions exact, 0 console or page errors. Header also at 360 and 430 px, and with a 20px default font |
| Size (home) | JavaScript 119.49 KiB gzip (budget 200); fonts and images 491.76 KiB worst case (budget 500, unchanged from Phase 2: Phase 3 added no image or font) |

## Acceptance gates

| Gate (blueprint Phase 3) | State |
| --- | --- |
| All published facts have an approved source | Passed: every fact is in `company.ts` / CONTENT-SOURCES.md; build-output test blocks unconfirmed claims and the unverified email |
| Real links and direct loads | Passed: every page prerendered, loads directly and from its link (e2e); unknown paths 404 |
| Useful headings | Passed: one h1 per page, h2 sections |
| Contact options verified | Phone `tel:+17177015458` on every page; email hidden until Chris confirms the mailbox. Calling from a real phone: Chris's iPhone check |
| Useful public site without 3D | Passed: home, Services, About, Privacy, Accessibility |
| Route metadata and structured information reflect actual facts | Passed: unique titles and descriptions; JSON-LD from verified facts only; noindex until Phase 8 |
| Incomplete conversion functionality unreleased | Passed: no estimate form or link until Phase 6 |
| Fresh code review, every finding resolved | Done: 12 of 12 (15 December 2026) |
| Playwright e2e after review fixes (Chris, Windows) | Passed: all green, 15 December 2026 |
| Vercel deployment (every page, 404) | Checked by Chris, 15 December 2026 ("looks good") |
| Physical iPhone Safari: every page loads, Call opens the dialler, footer registration visible, no sideways scrolling | Passed (Chris, 15 December 2026): "looks good", Call opens the phone dialler |
| Phase acceptance | **Accepted by Chris, 15 December 2026** |

## Open (not blocking)

- BBB public profile link from Chris (then a plain link only).
- `COMPANY.email.verified` stays false until Chris confirms john@johnosbornrenovations.com sends and receives.
- John's photo for the About page: asset-register entry first.
