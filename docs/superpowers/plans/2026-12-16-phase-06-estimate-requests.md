# Phase 6 — Estimate requests Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A `/request-estimate` form (with up to 4 photos) whose requests are saved exactly once in the website's own Supabase before "Request received" is shown, then emailed to John through Resend with retries, alerts and 2-year deletion; switched off until Chris supplies the services.

**Architecture:** Shared pure rules (`app/intake/`) validate on both sides. Vercel functions in `api/` (Node runtime, Web `Request`/`Response` handlers) do the server work through small interfaces (`server/intake/`): a store (Supabase), a photo store (Supabase Storage, private bucket), a mailer (Resend over `fetch`). The database does the single-step save in one SQL function with a unique operation ID. Scheduled functions retry email and delete expired data. The page is published only when the build flag `OSBORN_INTAKE=on` is set (the review build always sets it).

**Tech Stack:** React 19.3.1, React Router 8.5.4 (prerender), TypeScript 6.0.3 strict, Vercel Functions (Node 24) and Cron (Vercel Pro), Supabase Postgres + Storage via `@supabase/postgrest-js` and `@supabase/storage-js` 2.120.1 (server only, approved 2026-12-16 in place of `@supabase/supabase-js`), Resend HTTP API, Vitest 5, Playwright 1.66.

**Spec:** docs/superpowers/specs/2026-12-16-phase-06-estimate-requests-design.md

## Global Constraints

- Saved exactly once per operation ID, and "Request received" only after the save commits; never claim the email was sent.
- No key, secret or customer detail in the browser bundle, `VITE_` variables, the repository, URLs, analytics or logs; logs carry only the reference, state and error category.
- Supabase: RLS on every table with no policies for `anon`/`authenticated` (all access via the server key); private bucket; versioned SQL migrations in `supabase/migrations/`.
- Photos: at most 4; the browser converts each to JPEG ≤ 2000 px on the long side; the server accepts only JPEG (magic bytes `FF D8 FF`) of at most 3 MB each, in the request's own upload folder.
- Email from `chris@allencodeco.com` to John (production) or Chris (previews); alert to Chris and John after 24 h still failing; requests and photos deleted 2 years after arrival.
- Downtown Harrisburg: accepted and flagged "Downtown Harrisburg (not served)" in John's email; the customer is not refused or warned.
- No CAPTCHA, analytics or outside service beyond Vercel, Supabase and Resend; new packages only `@supabase/postgrest-js` and `@supabase/storage-js`, pinned exactly (added in Task 3).
- Every page `noindex, nofollow`; no type assertions, `eslint-disable`, `@ts-*`; hex colours only in `tokens.css`; never run Prettier.
- Claude runs lint, typecheck, unit, build and build:review (fresh workspace copy); Chris runs `npm run test:e2e` and `npm run test:db` on Windows and does all Git.

## Review Focus

1. Double tap, retry after a timeout, or refresh-and-resend with the same operation ID: one request, the same reference returned. Pinned in Task 3 (db test) and Task 4 (handler test).
2. A photo upload that never arrives, is too big, is not a JPEG, or sits in another request's folder: the request is refused with a clear message, nothing saved. Pinned in Task 4.
3. Saving fails (database down, keys missing): no "received", typed fields kept, Call or text shown; the email is never attempted. Pinned in Task 4 (handler) and Task 6 (e2e with a failing API).
4. Resend down or timing out during the inline send: the visitor still gets "received", the delivery stays pending and the scheduled job sends it once (idempotency key), alerting after 24 h. Pinned in Task 5.
5. A long description with emoji, a phone typed with spaces or dashes, an email with capitals, and HEIC photos from an iPhone: accepted and normalised; a description over 4000 characters refused with its limit shown. Pinned in Task 2 (unit) and Task 6 (e2e).

---

### Task 1: John's email on the site

**Files:** Modify `app/content/company.ts` (`email.verified: true`), `docs/CONTENT-SOURCES.md` (confirmed by Chris 2026-12-16), `tests/unit/content-company.test.ts`, `tests/build-output/static-output.test.ts` (the unverified-email check becomes: every page's contact block shows `mailto:john@johnosbornrenovations.com`; the JSON-LD carries the email).

- [ ] Step 1: Write failing tests: `COMPANY.email.verified` is true; build output — home and About contact blocks contain `href="mailto:john@johnosbornrenovations.com"`; home JSON-LD `email` is `john@johnosbornrenovations.com`.
- [ ] Step 2: `npm run test` / `npm run test:build` → FAIL.
- [ ] Step 3: Flip the flag; update the source record.
- [ ] Step 4: `npm run verify` → exit 0.
- [ ] Step 5: Chris: e2e, commit.

### Task 2: Request rules shared by form and server

**Files:** Create `app/intake/request.ts`, `app/intake/reference.ts`; Test `tests/unit/intake-request.test.ts`.

**Interfaces — Produces:**
- `TIMELINES = ["asap", "within-3-months", "3-to-6-months", "planning"]` with labels "As soon as possible", "Within 3 months", "3–6 months", "Just planning"; `BUDGETS = ["under-10k", "10k-25k", "25k-50k", "50k-100k", "over-100k", "not-sure"]` with labels "Under $10,000", "$10,000–$25,000", "$25,000–$50,000", "$50,000–$100,000", "Over $100,000", "Not sure".
- `OTHER_SERVICE = "something-else"` (label "Something else"); `MAX_PHOTOS = 4`; `MAX_PHOTO_BYTES = 3 * 1024 * 1024`; `MAX_DESCRIPTION = 4000`; `PRIVACY_NOTICE_VERSION = "2026-12-16"`.
- `interface RequestFields { name: string; phone: string; email: string; location: string; service: string; description: string; timeline: string; budget: string }` (empty string = not given).
- `type FieldErrors = Partial<Record<keyof RequestFields | "contact" | "photos", string>>`.
- `validateRequest(fields: RequestFields, photoCount: number, serviceSlugs: readonly string[]): { ok: true; value: CleanRequest } | { ok: false; errors: FieldErrors }` where `CleanRequest` has trimmed text, `phone` normalised to digits with an optional leading `+` (10–15 digits), `email` lower-cased, `timeline`/`budget` `null` when empty.
- `isDowntownHarrisburg(location: string): boolean`; `newReference(random: () => number): string` → `OR-` + 6 characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ`.

- [ ] Step 1: Failing tests: name 1–100 chars; at least one of phone/email (`errors.contact` "Give a phone number or an email address so John can reply."); phone "(717) 701-5458" → "7177015458", "+1 717 701 5458" → "+17177015458", 9 digits refused; email "John@Example.COM" → "john@example.com", "john@" refused; location 3–200; service must be a published slug or `something-else`; description 10–4000 with emoji counted as characters, 4001 refused with "Keep the description under 4,000 characters."; unknown timeline/budget refused; `photoCount` 0–4; `isDowntownHarrisburg` true for "Downtown Harrisburg", "Market St, Harrisburg, PA 17101", "harrisburg 17101", false for "Camp Hill", "Harrisburg Pike, Carlisle", "Lower Paxton Township, Harrisburg, PA 17112"; `newReference` format `/^OR-[2-9A-HJKMNP-Z]{6}$/`.
- [ ] Step 2: `npm run test` → FAIL (module missing).
- [ ] Step 3: Implement. Downtown Harrisburg rule: the text contains "downtown harrisburg", or contains "harrisburg" and ZIP 17101 (downtown's ZIP), case-insensitive.
- [ ] Step 4: `npm run verify` → exit 0.
- [ ] Step 5: Chris: e2e, commit.

### Task 3: Database

**Files:** Create `supabase/migrations/20261216000001_estimate_requests.sql`, `supabase/README.md` (how Chris applies migrations to production and test), `vitest.config.ts` (project `db`), `package.json` (`"test:db": "vitest run --project db"`; dependencies `@supabase/postgrest-js` and `@supabase/storage-js` 2.120.1, exact), `tests/db/intake.test.ts`.

**Interfaces — Produces (SQL):**
- Tables `estimate_requests` (id uuid pk, reference text unique, operation_id uuid unique, created_at, delete_after = created_at + 2 years, source_path, name, phone, email, location, service, description, timeline, budget, privacy_notice_version, downtown_harrisburg boolean), `estimate_request_photos` (id, request_id fk on delete cascade, storage_path unique, bytes, position 1–4), `estimate_deliveries` (id, request_id fk cascade, destination text check in ('email'), state text check in ('pending','sent','failed'), attempts int, next_attempt_at, last_attempt_at, last_error_category, provider_message_id, alerted_at, unique(request_id, destination)), `intake_attempts` (ip_hash text, at timestamptz).
- Function `accept_estimate_request(request jsonb, photos jsonb) returns table(reference text, created boolean)`: inserts the request, its photos and one `pending` email delivery in one transaction; on an existing `operation_id` returns that request's reference with `created = false`. `security invoker`; execute granted to `service_role` only.
- RLS enabled on all four tables, no policies; `revoke all` from `anon`, `authenticated`. Private bucket `estimate-photos` (not public, 3 MB limit, `image/jpeg` only).

- [ ] Step 1: Failing db tests (run only when `TEST_SUPABASE_URL` and `TEST_SUPABASE_SECRET_KEY` are set; otherwise reported skipped): the same operation ID twice → one row, same reference, `created` true then false; request, photos and delivery all present or all absent (a photo row violating `position` rolls everything back); the anon key cannot select, insert, update, delete or call the function on any table; the anon key cannot read or list the bucket; `delete_after` is two years after `created_at`.
- [ ] Step 2: Chris applies the migration to the **test** project and runs `npm run test:db` → FAIL before / PASS after (Claude cannot reach Supabase; the RED run is the empty project).
- [ ] Step 3: Write the migration and README.
- [ ] Step 4: Claude: `npm run verify` → exit 0 (db project excluded from `npm run test`).
- [ ] Step 5: Chris: apply to test, `npm run test:db` green, e2e, commit.

### Task 4: Accepting a request on the server

**Files:** Create `server/intake/config.ts`, `server/intake/store.ts` (Supabase implementation of `IntakeStore` and `PhotoStore`), `server/intake/accept.ts`, `api/estimate-uploads.ts`, `api/estimate-requests.ts`; modify `tsconfig.json` (include `api/**/*`, `server/**/*`), `eslint.config.js` if needed, `tests/build-output/static-output.test.ts` (no server module or key name in `build/client`); Test `tests/unit/intake-accept.test.ts`.

**Interfaces — Produces:**
- `readIntakeConfig(env: Record<string, string | undefined>): IntakeConfig | null` (null when any of `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `INTAKE_EMAIL_TO`, `INTAKE_EMAIL_FROM`, `INTAKE_ALERT_TO`, `INTAKE_ALLOWED_ORIGINS`, `INTAKE_HASH_SECRET`, `CRON_SECRET` is missing).
- `interface RequestMeta { operationId: string; reference: string; sourcePath: string; downtownHarrisburg: boolean; privacyNoticeVersion: string }`; `interface PhotoRecord { path: string; bytes: number; position: number }`; `type StoredRequest = CleanRequest & RequestMeta & { createdAt: string }`.
- `interface IntakeStore { accept(request: CleanRequest & RequestMeta, photos: PhotoRecord[]): Promise<{ reference: string; created: boolean }>; recentAttempts(ipHash: string, sinceMs: number): Promise<number>; recordAttempt(ipHash: string): Promise<void> }`; `interface PhotoStore { uploadUrls(operationId: string, count: number): Promise<{ path: string; url: string }[]>; inspect(path: string): Promise<{ bytes: number; head: Uint8Array } | null> }`.
- `handleUploads(request: Request, deps): Promise<Response>` and `handleRequest(request: Request, deps): Promise<Response>` in `accept.ts`; the `api/` files only build deps from config and call them. JSON in and out; responses `{ reference }` (200/201), `{ errors }` (422), `{ error: "rate-limited" }` (429), `{ error: "unavailable" }` (503), `{ error: "forbidden" }` (403).
- Rules: origin must be in `INTAKE_ALLOWED_ORIGINS`; body ≤ 64 KB; honeypot field `website` non-empty → 422 without saving; `startedAt` < 3 s before now → 422; ≤ 5 attempts per IP hash (HMAC-SHA256 with `INTAKE_HASH_SECRET`) per 10 minutes and 20 per day → 429; photo paths must be exactly `pending/<operationId>/<1..n>.jpg`, each present, ≤ 3 MB and starting `FF D8 FF`.

- [ ] Step 1: Failing unit tests with in-memory fakes of both stores: valid → 201 with reference; same operation ID again → 200 same reference; each invalid field → 422 with its message (from Task 2); missing photo, 3 MB + 1 byte photo, PNG bytes, another operation's path → 422 "photos" and nothing accepted (Review Focus 2); store throws → 503 and nothing else attempted (Review Focus 3); wrong origin → 403; honeypot/too-fast → 422; sixth attempt in 10 min → 429; config missing → 503; response bodies never echo the submitted fields. Build output: `build/client` contains none of `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `server/intake`, `postgrest-js`, `storage-js`.
- [ ] Step 2: `npm run test` → FAIL.
- [ ] Step 3: Implement; `api/*.ts` export `POST` handlers.
- [ ] Step 4: `npm run verify` → exit 0.
- [ ] Step 5: Chris: e2e, commit.

### Task 5: Email to John, retries, alerts and deletion

**Files:** Create `server/intake/mailer.ts` (Resend over `fetch`, `Idempotency-Key: delivery-<deliveryId>`, 8 s timeout), `server/intake/email.ts` (subject, text and HTML body), `server/intake/deliver.ts`, `server/intake/retention.ts`, `api/cron/deliver.ts`, `api/cron/retention.ts`; modify `server/intake/accept.ts` (send inline after a new save, ignoring the result for the response), `server/intake/store.ts` (delivery and retention queries), `vercel.json` (`crons`: deliver every 5 minutes, retention daily at 07:17 UTC); Test `tests/unit/intake-deliver.test.ts`.

**Interfaces — Produces:**
- `composeRequestEmail(request: StoredRequest, photos: { filename: string; content: Uint8Array }[]): { subject: string; text: string; html: string; attachments }` — subject `Estimate request OR-XXXXXX — <service label> — <location>`, with "Downtown Harrisburg (not served)" first when flagged; every field labelled; HTML escaped.
- `deliverDue(now: Date, deps): Promise<{ sent: number; failed: number; alerted: number }>`: picks pending/failed deliveries with `next_attempt_at ≤ now`, sends, records `sent` or `failed` with error category (`timeout`, `rejected`, `server`), backoff 5, 10, 20, 40 min then hourly; a delivery failing 24 h after its request arrived and not yet alerted → one alert email to `INTAKE_ALERT_TO` (reference only, no customer details).
- `purgeExpired(now: Date, deps): Promise<{ requests: number; photos: number }>`: deletes requests past `delete_after` and their photos; `intake_attempts` older than 1 day; uploads under `pending/` older than 1 day with no request.
- Cron handlers require `Authorization: Bearer <CRON_SECRET>`.

- [ ] Step 1: Failing unit tests with a fake mailer: email contains every field, the reference, the flag when set, escapes `<script>`; a timeout leaves the delivery pending with the next attempt in 5 min and the visitor's response still 201 (Review Focus 4); a second `deliverDue` run never sends a delivery already `sent`; the same idempotency key on every attempt; 24 h failing → one alert, never two; purge deletes only expired requests and their photos; cron without the secret → 401.
- [ ] Step 2: `npm run test` → FAIL.
- [ ] Step 3: Implement.
- [ ] Step 4: `npm run verify` → exit 0.
- [ ] Step 5: Chris: e2e, commit.

### Task 6: The form page

**Files:** Create `app/routes/request-estimate.tsx` (+ CSS module), `app/components/intake/EstimateForm.tsx` (+ CSS), `app/components/intake/photos.ts` (`shrinkToJpeg(file: File): Promise<Blob>` via `createImageBitmap` and a canvas, long side ≤ 2000 px, quality 0.82), `app/content/request-estimate.ts` (page wording); modify `app/content/pages.ts` (add `/request-estimate` when `INTAKE_ENABLED`), `config/build-mode.ts` (`INTAKE_ENABLED` = `OSBORN_INTAKE === "on"` or the review build), `app/routes/services.tsx` (each service links to `/request-estimate?service=<slug>` when published), home contact section (link), `tests/e2e/estimate.spec.ts` (review build), `playwright.config.ts` (add to review specs); Test `tests/unit/estimate-form.test.tsx`, `tests/unit/build-mode.test.ts`.

**Interfaces — Consumes:** Task 2 rules and labels; the two endpoints of Task 4.

- Behaviour: one operation ID (`crypto.randomUUID()`) per filled-in form, kept across retries and reused after an error; uploads then submit; states idle → sending → received (reference, what happens next) or failed (message, fields kept, Call or text); a second press while sending does nothing visible beyond the sending state; errors shown under each field and summarised at the top with focus moved there; `?service=` pre-selects a published service only.

- [ ] Step 1: Failing tests: unit — the page renders every field with "Required"/"Optional" labels, the service list (17 + "Something else"), the privacy link, and pre-selects `?service=kitchens`; build-mode — production without `OSBORN_INTAKE=on` publishes no `/request-estimate` and no "Request an Estimate"; the review build publishes both. E2E (review build, API mocked with `page.route`): success shows the reference; a 422 shows the field errors with focus on the summary; a 503 or network failure keeps every typed value and shows Call or text (Review Focus 3); double click sends once; a 4001-character description shows its error (Review Focus 5); a HEIC/PNG test image is shrunk and sent as JPEG (`image/jpeg` in the mocked upload) on Chromium; no sideways scrolling at 320, 390, 1280 px.
- [ ] Step 2: Run → FAIL.
- [ ] Step 3: Implement within the Osborn Grey system (paper section, square controls, 44 px targets).
- [ ] Step 4: `npm run css-types && npm run verify && npm run build:review` → exit 0; Claude's Chrome: `estimate.spec.ts` passes.
- [ ] Step 5: Chris: e2e, commit.

### Task 7: Privacy page and wording

**Files:** Modify `app/content/privacy.ts` (Chris approves the wording at this task), `docs/CONTENT-SOURCES.md`, `tests/unit/legal-pages.test.tsx`, `tests/build-output/static-output.test.ts` (privacy statements).

- Content: when the form is published, the Privacy page states what the form collects (the fields and photos), why (to reply and prepare an estimate), who receives it (John; Vercel, Supabase and Resend as service providers), that it is kept 2 years then deleted, and how to ask for deletion (email john@johnosbornrenovations.com); with the form off, the page keeps today's "no forms" statement.
- [ ] Step 1: Failing tests for both states (flag off: unchanged "no forms"; flag on: each statement present, version `2026-12-16` shown).
- [ ] Step 2–4: Implement, `npm run verify && npm run build:review` → exit 0.
- [ ] Step 5: Chris: approve wording, e2e, commit.

### Task 8: Docs, review and going live

**Files:** create `docs/PHASE-06-ESTIMATE-REQUESTS.md` (including the runbook: applying migrations, environment variables per deployment, turning the form on, a stuck request, a deletion request, rotating keys); update `CLAUDE.md`, `README.md` (toolchain, commands `test:db`, environment variables, build baseline), `docs/SECURITY-REVIEW-CHECKLIST.md`, blueprint §15, §16.

- [ ] Step 1: Clean run in a fresh workspace copy: `npm ci && npm run verify && npm run build:review` → exit 0.
- [ ] Step 2: Fresh whole-phase code review (most capable model); fix every finding test-first; rerun Step 1.
- [ ] Step 3: Chris: create the two Supabase projects, apply migrations, set Vercel variables (production: John; previews: test project and Chris), Vercel Pro, `npm run test:db` and `npm run test:e2e` green; a real test request on a preview (Chris receives the email with photos); set `OSBORN_INTAKE=on` on production; one real request from his iPhone (camera-roll photos) that John confirms receiving. Record; request acceptance.
