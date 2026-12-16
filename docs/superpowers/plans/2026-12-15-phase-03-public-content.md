# Phase 3 — Verified public content and editorial home: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish Home, Services, About, Privacy and Accessibility pages built only from John Osborn's confirmed facts, with every page gated on John's approval of its wording.

**Architecture:** Facts and page copy live as typed constants in `app/content/`. One approvals table decides which copy is approved; the published path list, the route table and the navigation are all derived from it, so draft copy can never reach the production build. Drafts are viewed only in the local review build under `/review/…`. Pages are composed from the Phase 2 design system.

**Tech Stack:** React Router 8.5.4 (framework mode, prerender, `ssr:false`), React 19.3.1, TypeScript 6.0.3 strict, CSS Modules with generated declarations, Vitest 5.1.2, Playwright 1.66.0. No new dependencies.

**Spec:** docs/superpowers/specs/2026-12-15-phase-03-public-content-design.md

> **Amendment (Chris, 15 December 2026, during Task 4):** no approval gate. John has given standing approval to Chris's changes; Chris approves wording at each task stop. Removed: `approval.ts`, `approvals.ts`, `drafts.ts`, `DraftNote`, the `/review` index and `/review/home` (Task 2), and Task 9 (wording review file for John). Content pages are published as soon as their route exists; `CONTENT_PAGES` lists them. Task 10 Step 1 (John's approval round) no longer applies. Review Focus 1 and 5 now mean: no unconfirmed fact anywhere, and `/review/navigation` never in production.

## Global Constraints

- Facts only from spec §3. No "licensed"/"licenced", "fully insured", "BBB", "accredited", ratings, reviews, prices, timelines beyond "3–5 days" for estimates and "within 2 days" for replies.
- Registration line exactly: `PA Home Improvement Contractor Registration PA080439`, beside `Insured`, on every page (footer).
- Phone display `717-701-5458`, link `tel:+17177015458`. Email `john@johnosbornrenovations.com` hidden while `email.verified` is `false`.
- Location shown as `Carlisle, PA` only. John's mailing address never appears in the repository.
- Headline exactly `TEAMWORK MAKES THE DREAM WORK.` John's promise exactly `I show up. I will return your call, I will follow up. If it's not right, we make it right.` Warranty exactly `Our workmanship is guaranteed, typically for one year; your contract states the exact terms.` Response exactly `We'll get back to you within 2 days.`
- Every page `noindex, nofollow` (not-found stays `noindex`). No canonical URLs.
- CLAUDE.md hard rules: no `as` assertions, `@ts-*`, `eslint-disable`; no placeholders; hex only in tokens.css; components take colours from their surface; complete files; stop after each task for Chris.
- Claude runs `npm run verify` and `npm run build:review` on Linux; Chris runs `npm ci` and `npm run test:e2e` on Windows and does all Git.

## Review Focus

1. A page or home section still marked draft must not appear in the production HTML, routes, sitemap of paths or navigation, even though its copy module is in the repo.
2. The phone link must work from every page on an iPhone, including the 320px header (wordmark + Call + Menu must fit with no sideways scroll).
3. Email must stay invisible everywhere (HTML, JSON-LD, footer) while unverified, then appear everywhere at once when flipped.
4. Structured data must carry only §3 facts: no street address, no ratings, hours exactly Mo–Su 08:00–17:00.
5. Review-build-only routes (`/review/...`) must never leak into the production build.

---

### Task 1: Facts, approvals and content sources

> Approval-gate steps in this task were superseded by the amendment above; the rest was built as written.

**Files:**
- Create: `app/content/approval.ts`, `app/content/company.ts`, `app/content/approvals.ts`, `docs/CONTENT-SOURCES.md`
- Test: `tests/unit/content-company.test.ts`

**Interfaces:**
- Produces:
  - `type Approval = { status: "draft" } | { status: "approved"; approvedOn: string; by: "John Osborn" }`; `isApproved(approval: Approval): boolean` (approval.ts).
  - `COMPANY: CompanyFacts` (company.ts) with: `name`, `legalName`, `owner {name, title}`, `registration` (`"PA080439"`), `insured: true`, `since: 2006`, `phone {display, tel, text: true}`, `email {address, verified: false}`, `locality: "Carlisle"`, `region: "PA"`, `hours {display: "8 a.m.–5 p.m., Monday to Sunday", opens: "08:00", closes: "17:00"}`, `serviceArea: "Within 30 miles of Carlisle"`, `clients: "Homes and commercial"`, `headline`, `promise`, `warranty`, `responsePromise`, `estimateTurnaround: "3–5 days"`.
  - `ContentKey = "home.opening" | "home.promise" | "home.services" | "home.process" | "home.contact" | "services" | "about" | "privacy" | "accessibility"`; `APPROVALS: Readonly<Record<ContentKey, Approval>>` (approvals.ts), all `{ status: "draft" }` except `home.opening` and `home.promise`, which are John's own words from the questionnaire: `{ status: "approved", approvedOn: "2026-12-15", by: "John Osborn" }`.

- [ ] **Step 1: Write the failing test.** `content-company.test.ts`: every §3 value exactly as in Global Constraints; `phone.tel === "+17177015458"`; `email.verified === false`; `isApproved` true only for approved; `APPROVALS` has exactly the nine keys; only the two home keys are approved; no string in `COMPANY` matches `/\d+\s+\w+\s+(dr|drive|rd|road|st|street|ave)\b/i` (no street address).
- [ ] **Step 2:** `npm run test` → FAIL (modules missing).
- [ ] **Step 3:** Implement the three modules. `docs/CONTENT-SOURCES.md`: a table of every fact (value, where it is used, source "John's questionnaire 2026-12-15" or "John, in person to Chris, 2026-12-15") and an approvals log (key, status, date, by). States that raw answers are kept outside the repository because they include a private address.
- [ ] **Step 4:** `npm run test`, `npm run typecheck`, `npm run lint` → PASS. Stop for Chris.

### Task 2: Publishing gate, routes and review index

> Approval-gate steps in this task were superseded by the amendment above; the rest was built as written.

**Files:**
- Create: `app/content/pages.ts`, `app/content/drafts.ts`, `app/components/content/DraftNote.tsx` (+ module css), `app/routes/review-index.tsx`
- Modify: `app/site-routes.ts`, `app/routes.ts`, `react-router.config.ts`, `tests/unit/site-routes.test.ts`, `tests/unit/build-mode.test.ts`

**Interfaces:**
- Consumes: `APPROVALS`, `isApproved` (Task 1).
- Produces:
  - `CONTENT_PAGES: readonly { path: "/services" | "/about" | "/privacy" | "/accessibility"; key: ContentKey; file: string; title: string }[]` and `publishedContentPaths(): string[]` (pages.ts).
  - `PRERENDERED_PATHS = ["/", ...publishedContentPaths(), "/404"]` (site-routes.ts; still the only source of published paths).
  - `REVIEW_PATHS: readonly string[]` = `"/review"` plus `"/review" + path` for home (`/review/home`) and every content page (pages.ts).
  - `useShowDrafts(): boolean` — true only when the pathname starts with `/review/` (drafts.ts). `shouldRender(key: ContentKey, showDrafts: boolean): boolean` = approved or showDrafts.
  - `DraftNote` — renders "Draft: awaiting John's approval" (kicker style) only for draft keys and only when showing drafts.
- routes.ts: content page routes only for published paths; in the review build add `route("review", "routes/review-index.tsx")`, `route("review/home", "routes/home.tsx", {id: "review-home"})` and `route("review/<page>", "routes/<page>.tsx", {id: "review-<page>"})` for every content page. react-router.config.ts prerenders `REVIEW_PATHS` in the review build.

- [ ] **Step 1: Failing tests.** site-routes: `PRERENDERED_PATHS` equals `["/", "/404"]` while all pages are draft; with a test approvals map, `publishedContentPaths` returns exactly the approved pages in `CONTENT_PAGES` order (make `publishedContentPaths(approvals = APPROVALS)` take the table as a parameter). build-mode: production routes contain no path starting with `review`; review build contains `review`, `review/home` and the four `review/<page>` paths and prerenders them. drafts: `shouldRender` truth table.
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Implement. The page route modules named in `CONTENT_PAGES.file` are created in Tasks 5–7; until then the review build's page routes are added only for files that exist (the config test lists the expected set per task). Review index: `handle = { siteShell: true }`, `noindex, nofollow`, title "Content review", a list of every page with its status ("Approved 2026-12-15" / "Draft").
- [ ] **Step 4:** `npm run verify`, `npm run build:review` → PASS. Stop for Chris.

### Task 3: Phone destination, header Call button, footer contact and registration

**Files:**
- Modify: `app/components/navigation/nav-items.ts`, `NavItemLink.tsx`, `SiteHeader.tsx` (+ css), `SiteFooter.tsx` (+ css), `app/components/ui/ButtonLink.tsx`, `app/root.tsx`, `app/routes/review-navigation.tsx`, `tests/unit/nav-items.test.ts`, `tests/unit/site-shell.test.tsx`, `tests/unit/ui.test.tsx`, `tests/unit/review-navigation.test.tsx`, `tests/e2e/menu.spec.ts`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Consumes: `COMPANY` (Task 1), `PRERENDERED_PATHS` (Task 2).
- Produces:
  - `NavDestination` gains `{ kind: "phone" }`. `availableNavItems(items, publishedPaths, options: { clientPortalUrl: string | null; phoneTel: string | null })`: a phone item appears when `phoneTel` is set, `href = "tel:" + phoneTel`, `external: true`.
  - `PRIMARY_NAV` gains `{ label: "Call or text", destination: { kind: "phone" }, emphasis: "button" }` after "Request an Estimate" (Phase 6 removes it when the estimate page publishes).
  - `ButtonLink` accepts `href` (plain `<a>`, for `tel:`/external) as an alternative to `to`; exactly one is required (a discriminated props union, no assertions). `NavItemLink` renders external button items with it.
  - `SiteHeader({ items, phone })` where `phone: { display: string; tel: string } | null`: below 64em the bar shows a compact "Call" link (`href="tel:…"`, `aria-label="Call Osborn Renovations at 717-701-5458"`, ≥ 44 × 44 px, `--surface-control` border) between the wordmark and Menu; hidden from 64em, where "Call or text" sits inline.
  - `SiteFooter({ items, legal, company })` adds: phone link, `Carlisle, PA`, `PA Home Improvement Contractor Registration PA080439 · Insured`, email only when `company.email.verified`, and `© Osborn Renovations LLC`.
- [ ] **Step 1: Failing tests.** nav-items: phone item rules and order. ButtonLink: `href` renders `<a href="tel:…">` with button classes. site-shell: header shows Call link only when `phone` given; footer always shows the registration line and phone, never the email while unverified, and the email when verified (test fixture). e2e: Call link visible at 320 and 390px in the header bar with Menu, no overflow at 320; desktop shows "Call or text" inline and no compact Call; the footer registration line on `/` and `/does-not-exist`; `tel:` href correct.
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Implement; regenerate css declarations (`npm run css-types`). Review navigation page passes `COMPANY` to the footer and a phone to the header.
- [ ] **Step 4:** `npm run verify`, `npm run build:review`; real-Chrome screenshots at 320/390/1280 (header and footer). Chris: `npm ci`, `npm run test:e2e`. Stop for Chris.

### Task 4: Home page

> Approval-gate steps in this task were superseded by the amendment above; the rest was built as written.

**Files:**
- Create: `app/content/home.ts`, `app/content/services.ts` (names, slugs and lead flags only), `app/components/content/ContactBlock.tsx`, `app/components/content/ProcessSteps.tsx` (+ css each)
- Modify: `app/routes/home.tsx` (+ css), `tests/unit/routes-render.test.tsx`, `tests/build-output/static-output.test.ts`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Consumes: `COMPANY`, `APPROVALS`, `shouldRender`, `useShowDrafts`, `DraftNote`. Produces the first form of `SERVICES` (names, slugs, lead flags); Task 5 adds the summaries. The services section links to `/services` only when that page is published.
- Produces: `HOME: { opening: { intro: string }; services: { heading: string; intro: string }; process: { heading: string; steps: readonly { title: string; text: string }[] }; contact: { heading: string } }`. `ContactBlock({ company })`: phone (call or text), email when verified, hours, service area, clients, response promise. `ProcessSteps({ steps })`: an ordered list.
- Sections in order (spec §5.1): granite opening (h1 = headline, `HOME.opening.intro`, "Call or text 717-701-5458" ButtonLink `href`); steel promise (John's words, attributed "John Osborn, Owner"); concrete services (heading, intro, the 13 names with the lead three first; link to `/services` only when published); concrete process (steps from spec §3 process facts, the estimate turnaround and the warranty sentence); paper contact (`ContactBlock`).
- [ ] **Step 1: Failing tests.** routes-render: h1 is the headline; promise text exact; each section renders only when `shouldRender` allows (render once with showDrafts false: opening and promise only; once at `/review/home`: all five + DraftNote on drafts). build-output: production `index.html` contains the headline and promise and none of the draft section headings. e2e: home heading updated (replaces "We build what's next." in routing.spec); `/review/home` shows all sections.
- [ ] **Step 2:** `npm run test` → FAIL.
- [ ] **Step 3:** Draft `HOME` copy from spec §3 facts only, plain and specific (no superlatives). Service names come from Task 5's `SERVICES` once it exists; Task 4 adds `SERVICES` with names, slugs and `lead` flags only (summaries arrive in Task 5) to avoid a second list.
- [ ] **Step 4:** `npm run verify`, `npm run build:review`; screenshots of `/` and `/review/home` at 320/390/1280. Chris: e2e. Stop for Chris.

### Task 5: Services page

> Approval-gate steps in this task were superseded by the amendment above; the rest was built as written.

**Files:**
- Create: `app/routes/services.tsx` (+ css)
- Modify: `app/content/services.ts`, `app/content/pages.ts`, routes/config tests, `tests/unit/routes-render.test.tsx`, `tests/e2e/routing.spec.ts`

**Interfaces:**
- Produces: `SERVICES: readonly { slug: string; name: string; lead: boolean; summary: string }[]` (13, lead three first: bathrooms, kitchens, basements); `SERVICES_PAGE: { title, description, intro }`.
- Page: granite heading band ("Services"), intro (any size, homes and commercial, permits and inspections, design help, crew and trusted subcontractors), the 13 services as `h2` + summary, lead three visually first, ContactBlock. `meta()`: title "Services | Osborn Renovations", description from copy, `noindex, nofollow`.
- [ ] **Step 1: Failing tests.** 13 unique slugs and names in the required order; each summary non-empty and free of the forbidden words; page renders every name as h2; page only in the review build while draft.
- [ ] **Steps 2–4:** RED → draft summaries from spec §3 (one or two sentences each, describing the work, no promises) → `npm run verify`, `npm run build:review`, screenshots. Stop for Chris.

### Task 6: About page

> Approval-gate steps in this task were superseded by the amendment above; the rest was built as written.

**Files:** Create `app/content/about.ts`, `app/routes/about.tsx` (+ css); modify pages/routes tests and e2e.

**Interfaces:** `ABOUT: { title, description, story: readonly string[] }` (paragraphs). Page: granite band with "About" and "John Osborn, Owner"; John's story rewritten professionally from spec §3 background (high school construction work, 8 years U.S. Air Force jet mechanic, accounting, own shoe business, working alongside better tradesmen, Osborn Renovations since 2006); his promise; `Registered with the Pennsylvania Attorney General (PA080439) and insured`; ContactBlock. No photo until John supplies one and it is in the asset register.

- [ ] **Steps 1–4:** tests (facts present: 2006, Air Force, jet mechanic, registration; forbidden words absent; review-only while draft) → RED → implement → verify, build:review, screenshots. Stop for Chris.

### Task 7: Privacy and Accessibility pages

**Files:** Create `app/content/privacy.ts`, `app/content/accessibility.ts`, `app/routes/privacy.tsx`, `app/routes/accessibility.tsx` (+ css); modify tests.

**Interfaces:** each `{ title, description, sections: readonly { heading: string; body: readonly string[] }[], updatedOn: "2026-12-15" }`. Privacy: the site has no forms, no analytics and sets no cookies; Vercel hosts the site and handles requests to deliver pages; contact John Osborn by phone (email when verified); updated when the estimate form arrives. Accessibility: what the site aims for (readable text, keyboard use, screen readers, zoom, reduced motion), no conformance claim, how to report a problem to John. Both linked from the footer when published (FOOTER_LEGAL_NAV already lists them).

- [ ] **Steps 1–4:** tests (no conformance claim such as "conforms"/"compliant"/"certified"; no "cookie" claim contradicting the build — build-output asserts no `document.cookie` or `Set-Cookie` use in client JS; contact present) → RED → implement → verify, build:review. Stop for Chris.

### Task 8: Metadata, structured data and build-output guards

**Files:** Create `app/content/structured-data.ts`; modify `app/routes/home.tsx` (meta), `tests/build-output/static-output.test.ts`, `tests/unit/routes-render.test.tsx`.

**Interfaces:** `businessJsonLd(company: CompanyFacts): Record<string, unknown>` → `@type: "HomeAndConstructionBusiness"`, name, legalName, telephone (`+17177015458`), `address: { @type: "PostalAddress", addressLocality: "Carlisle", addressRegion: "PA", addressCountry: "US" }`, `areaServed` "Within 30 miles of Carlisle, PA", `openingHoursSpecification` Mo–Su 08:00–17:00, `foundingDate: "2006"`, `email` only when verified. Home `meta()` adds `{ "script:ld+json": businessJsonLd(COMPANY) }`.

- [ ] **Step 1: Failing tests.** Unit: JSON-LD exact shape; no `streetAddress`, `aggregateRating`, `review`. Build-output, for every prerendered HTML file: unique `<title>`; `noindex` meta (`noindex, nofollow` except 404's `noindex`); the registration line; the phone; none of the forbidden words (case-insensitive: licensed, licenced, fully insured, BBB, accredited, rating, stars); no email while unverified; no `/review` path or "Draft: awaiting" text; no file under `review/`.
- [ ] **Steps 2–4:** RED → implement → `npm run verify`. Stop for Chris.

### Task 9: Wording review file for John

> Dropped by the amendment above.

**Files:** Create `scripts/copy-review.ts`; modify `package.json` (`"copy-review": "node scripts/copy-review.ts"`), `.gitignore` (`copy-review/`).

**Interfaces:** `npm run copy-review` writes `copy-review/Osborn website wording for John.html`: every content block (`ContentKey`) with its full wording, current status, and Approve / Change fields; same look, autosave, "Save to finish later", "Copy answers" and "Send to Chris" (chris@allencodeco.com, `.txt` download) behaviour as the questionnaire. The text export lists, per key, "Approved" or the requested change, for Claude to apply.

- [ ] **Step 1: Failing test** (`tests/unit/copy-review.test.ts`): the generated HTML contains every `ContentKey` and its wording, escapes HTML, and the export function produces one line per key.
- [ ] **Steps 2–4:** RED → implement → run it; open in real Chrome: fill, send, save-for-later round trip, phone width. Send the file to Chris. Stop for Chris.

### Task 10: Approval round, docs, review and sign-off

> Step 1 no longer applies (amendment above).

**Files:** modify `app/content/approvals.ts` (from John's returned file), `docs/CONTENT-SOURCES.md`, create `docs/PHASE-03-PUBLIC-CONTENT.md`; update `README.md`, `CLAUDE.md` (content rules, approvals workflow, copy-review command), `docs/SECURITY-REVIEW-CHECKLIST.md`, blueprint §15/§16, `docs/ASSET-REGISTER.md` if John's photo arrives.

- [ ] **Step 1:** Apply John's changes; changed blocks go back to him (Task 9 file) until approved; mark approved keys with date. Tests prove only approved pages publish.
- [ ] **Step 2:** Clean run: delete `node_modules`, `build`, `build-review`, `.react-router`; `npm ci && npm run verify && npm run build:review` → exit 0.
- [ ] **Step 3:** Fresh whole-phase code review; fix every finding test-first; rerun Step 2.
- [ ] **Step 4:** Chris: `npm ci`, `npm run test:e2e`; commit and push; on the Vercel deployment, physical iPhone Safari: every page loads, Call opens the phone dialler, footer registration visible, no sideways scrolling. Record results; request acceptance.
