# Phase 3 — Verified public content and editorial home: design

**Status:** for Chris's approval, 15 December 2026 (open points resolved with Chris the same day). Authority: OSBORN-WEBSITE-BLUEPRINT.md (Phase 3, §04, §06, §11.2) and CLAUDE.md. Builds on the accepted Phase 2 design system.

> **Amendment (Chris, 15 December 2026, after approval):** John has given standing approval to every change Chris makes, and Chris approves the wording himself as the builder. There is no approval gate: no per-block approval status, no draft-only pages and no wording review file for John. Chris's OK at the end of each build task is the approval. Facts still come only from John (§3); Chris approves how they are worded.

## 1. Intent

Turn the site from a styled shell into something Chris can show people: who Osborn Renovations is, what it does, where, how a job runs and how to reach John, using only facts John has confirmed. A visitor with no 3D model (Phase 4), no project photos (Phase 5) and no estimate form (Phase 6) must still get a complete, honest picture and a real way to make contact.

## 2. Goals, non-goals, anti-goals

**Goals**
- Home, Services, About, Privacy and Accessibility pages built from confirmed facts.
- A real contact path on every page: phone (call or text) now, email once the mailbox works.
- The PA registration number on every page (Pennsylvania requires it in advertising).
- Every published fact traceable to its source and date; nothing unconfirmed shows.
- ~~All drafted wording approved by John before release.~~ *(Superseded by the amendment at the top: no approval gate; Chris approves the wording.)*

**Non-goals (later phases)**
- 3D Anatomy of a Build (4); project photos, individual service pages, Our Work (5); estimate form and its privacy terms (6); client portal (7); domain, search indexing, analytics, Google Business Profile (8).

**Anti-goals (failure even if it works)**
- Any claim John did not confirm: invented reviews, ratings, prices, timelines, years, credentials, or the word "licensed".
- BBB logo or "member/accredited" wording (the business is listed, not confirmed accredited).
- Stock or generated imagery presented as Osborn's work.
- Placeholder text, "coming soon" cards or links to pages that don't exist.
- John's private mailing address anywhere in the repository (the repo is public).

## 3. Confirmed facts (source: John's questionnaire, 15 December 2026, and answers given in person to Chris the same day; John approved the answers in person)

| Fact | Value | Use on the site |
| --- | --- | --- |
| Name customers see | Osborn Renovations | Everywhere |
| Legal name | Osborn Renovations LLC | Footer small print, structured data |
| Owner line | John Osborn, Owner | About |
| PA Home Improvement Contractor registration | PA080439 (state registration; PA does not license general contractors) | Footer on every page: "PA Home Improvement Contractor Registration PA080439" |
| Insured | Yes; may be stated | "Insured" next to the registration (no "fully", no amounts) |
| In business since | 2006; may be published | About, home trust line |
| Home page headline | TEAMWORK MAKES THE DREAM WORK. | Home opening (replaces Chris's provisional "WE BUILD WHAT'S NEXT.") |
| Phone | 717-701-5458, call or text | Header CTA, home contact section, footer |
| Web email | john@johnosbornrenovations.com | Shown only after Chris confirms the mailbox sends and receives (§5.6) |
| Location shown | Carlisle, PA (city and state only) | Footer, contact section, structured data |
| Hours | 8 a.m.–5 p.m., Monday to Sunday | Contact section, structured data |
| Service area | Within 30 miles of Carlisle; homes and commercial | Contact section, Services intro |
| Not published | Downtown Harrisburg is not served (Harrisburg otherwise is); kept for the Phase 6 estimate form, not stated on pages | — |
| Response promise | "We'll get back to you within 2 days." | Contact section |
| Services (all offered and shown; own crew and subcontractors) | Kitchen remodels, bathroom remodels, home additions, roofing, flooring, basement finishing, decks and porches, siding, windows and doors, drywall and painting, carpentry and trim, small repairs and service calls, insurance or storm-damage repairs | Services page; lead with bathrooms, kitchens, basements |
| Jobs of any size | Yes | Services intro |
| Permits and inspections | Handled for the customer | Process, Services intro |
| Design help | Helps choose materials, fixtures and designs; works with architects/designers or provides drawings | Services intro |
| Process | Owner sets up the visit; free home visit; free estimate within 3–5 days with options to choose from; deposits and payments discussed per job; no financing; contact during work is the office and crew; updates by call, text and the Osborn app; drop cloths and plastic, home left as clean as possible; final walkthrough, punch list and sign-off | Home "How a job runs" section |
| Warranty | "Our workmanship is guaranteed, typically for one year; your contract states the exact terms." (wording approved) | Process section |
| Promise | "I show up. I will return your call, I will follow up. If it's not right, we make it right." (John's words) | Home and About |
| Background | Worked with construction companies from high school; 8 years in the U.S. Air Force as a jet mechanic; later accounting and his own shoe business; chose to work in the trade alongside better tradesmen, then made the company his own | About, rewritten professionally for John's approval |
| Photo of John | John will supply | About, once supplied and recorded in the asset register |
| Privacy and accessibility contact | John Osborn (by the site's phone/email) | Privacy and Accessibility pages |
| BBB | Listed with the BBB; accreditation not confirmed | Nothing until Chris supplies the public BBB profile link; then a plain text link only |

Raw answers stay out of the repository (they include a private mailing address). The repo records the facts above in `docs/CONTENT-SOURCES.md` with source and date, never the address.

## 4. Approaches considered

**Where the content lives**
1. **Typed content module in the repo (chosen, builder's call).** `app/content/` holds the facts and page copy as typed TypeScript constants. Strict types catch a missing field at build time; tests can prove what is and isn't published. No new dependency.
2. Markdown files with a loader: easier prose editing, but needs a parser dependency or a hand-written loader, and loses type checks.
3. Headless CMS (e.g. Sanity): John or Chris could edit later, but adds a provider, accounts and cost; not approved and not needed for a handful of pages.

**Services (Chris chose, 15 December 2026)**
- **A. One Services page now** with all 13 services, a short approved paragraph each, bathrooms, kitchens and basements first; individual service pages arrive in Phase 5 with real photos. **Chosen.**
- B. Thirteen separate pages now: better for search later, but thin pages without photos and more copy for John to approve.

## 5. Design

### 5.1 Pages and navigation

| Route | Content | Material order |
| --- | --- | --- |
| `/` | Opening: headline, one sentence on what Osborn does, "Call or text" button. Promise (John's words). Services overview: the lead three, then all thirteen, linking to `/services`. How a job runs. Contact. | granite → steel → concrete → paper |
| `/services` | Intro (any size, homes and commercial, permits, design help), then the 13 services with an approved paragraph each, lead three first; contact block | granite page heading → paper |
| `/about` | John's story, his promise, since 2006, registered and insured, photo when supplied; contact block | granite → paper |
| `/privacy` | What the site itself collects today: nothing (no forms, no analytics, no cookies set by the site; Vercel Web Analytics and Speed Insights confirmed off by Chris, 15 December 2026). Names Vercel as the host, which handles requests to deliver the pages. How to contact John. Updated in Phase 6 when the form arrives | paper |
| `/accessibility` | What the site aims for, how to report a problem to John; no conformance claim | paper |

- Header shows Services and About (pages exist), plus a **"Call or text"** button (a `tel:` link) in the button slot. In Phase 6 "Request an Estimate" replaces it. Our Work and Client Portal stay hidden until their phases.
- **Phones (Chris, 15 December 2026):** below the 64em breakpoint the header bar shows a compact **"Call"** button (the same `tel:` link, at least 44 × 44 px) next to Menu, so the main contact action is one tap away; "Call or text" also stays in the menu. This changes the Phase 2 header; its unit and e2e tests (including the review build's menu tests and overflow checks at 320 px) are updated to match.
- Footer: wordmark, Services, About, Privacy, Accessibility, phone, Carlisle, PA, registration line, "© Osborn Renovations LLC".
- New nav destination kind `phone` in the nav registry, rendered as a plain `tel:` link styled like the current button; available only when a phone fact exists.

### 5.2 Copy and approval

> Superseded in part by the amendment at the top: the review file for John and the approval gate below were removed (15 December 2026). Pages publish when their route and copy exist; Chris approves the wording at each task.

- All page wording beyond John's own words is drafted by Claude from the confirmed facts only, in plain, confident language, no superlatives or claims beyond §3.
- Before release, the complete wording of every page goes to John in an HTML review file (same style as the questionnaire), each block with an Approve / Change box; John's approval and date are recorded in `docs/CONTENT-SOURCES.md`. Pages ship only with approved wording.
- **Approval gate (builder's call):** each page's copy in `app/content/` carries `approval: { status: "draft" } | { status: "approved", approvedOn: "YYYY-MM-DD", by: "John Osborn" }`. Drafts are real proposed wording, never placeholders. A page is added to `PRERENDERED_PATHS` (and so to the production build and navigation) only when its copy is approved; until then it appears only in the local review build, which is how Chris and John see the pages before approval. A test fails if a published page has draft copy. Changes John asks for are made and go back to him for another round; only the wording he finally approves is marked approved. Chris may commit at any time: a draft can never reach the live site.

### 5.3 Facts module and guards

- `app/content/company.ts`: the confirmed facts as typed constants (name, legal name, owner line, registration number, insured, since year, phone (display and `tel:` forms), email + `emailVerified` flag, locality, region, hours, service area, response promise).
- `app/content/services.ts`: the 13 services (slug, name, approved paragraph, lead flag), in display order.
- `app/content/pages.ts` (or one file per page): approved page copy.
- Tests:
  - Every prerendered page shows the registration line and the phone number.
  - The word "licensed"/"licenced", "BBB", "accredited", "fully insured", star/rating text and any review markup appear nowhere in the build output.
  - The email is never displayed while `emailVerified` is false (no page shows it and the JSON-LD omits it). It is John's confirmed public web address, not private, so it may appear in the site's source code and browser JavaScript; it is hidden only until the mailbox is confirmed to work (amended 15 December 2026 after the code review).
  - `PRERENDERED_PATHS` contains exactly the published routes; nav shows only items whose pages exist.
  - Each page has a unique title and description.
  - ~~No page in `PRERENDERED_PATHS` has draft copy; approved copy records its date and approver.~~ *(Superseded by the amendment at the top: no approval gate; Chris approves the wording.)*

### 5.4 Structured data and metadata

- Unique `<title>` and meta description per page from approved copy.
- JSON-LD `HomeAndConstructionBusiness` on the home page with verified facts only: name, legal name, telephone, address locality/region (no street), area served (Carlisle area, 30 miles), opening hours (Mo–Su 08:00–17:00), founding year 2006. No ratings or reviews.
- **Search indexing (Chris, 15 December 2026, replacing his 11 December plan):** every page stays `noindex, nofollow` until the real domain is live in Phase 8, so the Vercel test address is never indexed. No canonical URLs until then; Phase 8 adds them with the domain and lifts `noindex`. The not-found page stays `noindex` permanently.

### 5.5 Visual design

Phase 2 system unchanged: materials, Antonio headlines, square buttons, asymmetric editorial layout, dark-to-light progression down each page. No photos yet; John's photo is added to About when supplied (asset register entry first). New components are composed from existing ones (Surface, DisplayHeading, Kicker, ButtonLink) plus a contact block and a services list.

### 5.6 Email gate

`emailVerified` stays false until Chris confirms john@johnosbornrenovations.com sends and receives. Flipping it is a one-line change plus a test run; until then the site lists the phone only.

## 6. Acceptance (blueprint Phase 3)

- All published facts have an approved source (CONTENT-SOURCES.md); wording approved by Chris under John's standing approval (amendment).
- Direct loads of every page work; real links only; useful headings; one h1 per page.
- Phone verified (`tel:` link dials on the physical iPhone).
- Useful without 3D or photos.
- Metadata and structured data match the facts.
- Lint, typecheck, unit, build-output, e2e (Chris), fresh code review with every finding fixed, physical iPhone Safari check.

## 7. Open — Chris (not blocking)

- BBB public profile link, if the BBB should appear at all. Until it arrives, the BBB is not mentioned.

## 8. Left to the builder

- Exact layout of each section within the approved design system.
- Drafting page copy from §3 for Chris's approval (amendment).
- File names inside `app/content/`, component split, test file layout.
