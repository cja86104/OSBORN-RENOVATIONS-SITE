# Phase 6 — Estimate requests: design

**Status:** approved by Chris, 16 December 2026, including the package `@supabase/supabase-js`, replaced the same day with Chris's approval by `@supabase/postgrest-js` and `@supabase/storage-js` 2.120.1 (supabase-js's sign-in types fail the strict typecheck) (builder check done; Chris answered its four open questions the same day). Authority: OSBORN-WEBSITE-BLUEPRINT.md (Phase 6, §07, §08.1–08.3, §10, D07) and CLAUDE.md. Builds on the accepted Phases 1–5.

## 1. Intent

Let a customer ask John for an estimate from the website at any hour, with photos of the job, and make sure every request reaches John and is never lost or falsely confirmed. Today the site only offers "Call or text". John reads requests by **email** now, and **in the Contractor OS app** once the app is connected (Phase 7); this phase builds the website side so that connection is a later add-on, not a rebuild.

## 2. Decisions by Chris (16 December 2026)

- **Approach A:** the website gets its own database (a new Supabase project, separate from the app's) and a server function; it emails John through Resend. Not the app's database (the site must work with the app switched off), not email only (a Resend failure would lose a request already confirmed).
- John reads requests by **email** (now) and **in the app** (Phase 7). His address **john@johnosbornrenovations.com is confirmed**: the site may now show it.
- **Photos:** yes, a few per request.
- **Questions:** name, phone and/or email, job location, service, description; optional **timeline** and **budget range**.
- **Sender:** request emails come from **chris@allencodeco.com** for now (already live in Resend, as in the app); an Osborn address later.
- **Keep requests 2 years**, then delete them (request and photos).
- **Downtown Harrisburg** (not served): the request is accepted; John's email flags it "Downtown Harrisburg (not served)" so he decides and replies. The customer is not refused or warned.
- **Failed email:** if an email to John is still failing after 24 hours of automatic retries, **Chris and John** are both alerted.
- **Plans:** **Supabase Pro** (no pausing, daily backups) and **Vercel Pro** (scheduled jobs every few minutes).
- **Deletion requests:** the Privacy page says to email John; John forwards it and **Chris deletes** the request and its photos.

## 3. Goals

- `/request-estimate` page: the form, linked from the header's "Request an Estimate" button (appears by itself once the page exists), from each service, and from the home contact section. "Call or text" stays everywhere.
- Fields (required unless marked): name; phone or email (at least one; both allowed); job address or town; service (the 17 services plus "Something else"); description; timeline (optional: as soon as possible, within 3 months, 3–6 months, just planning); budget range (optional: under $10k, $10k–$25k, $25k–$50k, $50k–$100k, over $100k, not sure); up to **4 photos**. Coming from a service's link pre-selects that service. Required versus optional is stated on each field.
- Before sending, the customer sees what happens next and a link to the updated Privacy page. No marketing consent (no marketing exists).
- **Truthful receipt:** the server validates everything again, saves the request (and its photo records) in one step with a unique operation ID, and only then answers "Request received" with a short reference (e.g. OR-7K3F9Q). Sending twice (double tap, retry, refresh) never creates two requests. If saving fails, the page says so, keeps what was typed, and shows Call or text.
- **Email to John:** after saving, the server emails John at john@johnosbornrenovations.com, with all details and the photos attached, flagging a downtown Harrisburg address. A failed or uncertain send is retried automatically every few minutes with backoff (a Vercel Pro scheduled job), never sending twice for one request (Resend idempotency key per request); every attempt and its result is recorded. After 24 hours still failing, an alert email goes to Chris and John (if Resend itself is down the alert waits with the retries; the failure stays recorded in the database). The customer is never told the email was sent, only that the request was received.
- **Photos:** up to 4, chosen from the camera roll or taken on the spot. Before upload the browser shrinks each to at most 2000 px on its long side and saves it as JPEG (Claude's call: a few MB in total, so the email fits any mailbox and opens on any device, with no new package); a photo the browser cannot read (e.g. HEIC on a desktop browser that cannot open it) is refused with a clear message. The server accepts only JPEG of at most 3 MB each. The browser uploads each photo straight to a private storage bucket using a one-time upload link issued by the server; the server checks each file's real type and size before the request is accepted, and rejects anything else. Photos are never public.
- **Abuse protection without outside services:** a hidden honeypot field, a minimum time on the page, per-address rate limits enforced by the server, request size limits, origin checks. No CAPTCHA or tracking service.
- **Retention:** a scheduled job deletes requests and their photos 2 years after they arrive; the Privacy page says so.
- **Privacy and contact:** the Privacy page is rewritten to describe the form (what is collected, why, who receives it, Vercel, Supabase and Resend as processors, 2-year retention, how to ask for deletion). John's email is shown wherever contact details appear (`COMPANY.email.verified` becomes true).
- **Ready for the app (Phase 7):** each request records one delivery per destination (email now; the app later), so the app connection adds a destination, not a new form.

- **Test requests never reach John (Claude's call):** only the main (production) deployment uses the real database and emails John; preview deployments and local runs use a separate test Supabase project and email Chris. The server accepts requests only from the site's own deployments (origin check).
- **Database tests (Claude's call):** the migrations, the single-step save, duplicate handling and "anonymous access refused" tests run against the test Supabase project; they join Chris's big test runs (Claude's Linux runs keep lint, typecheck, unit and build). No Docker or new tool.

## 4. Non-goals

- No office page on the website to browse requests (John reads email now, the app later).
- No texts, auto-reply email to the customer, or marketing.
- No connection to Contractor OS (Phase 7).
- No AI, analytics or tracking.

## 5. Anti-goals

- "Request received" shown when nothing was saved.
- A request lost because an email failed.
- A request saved twice.
- Any database key, Resend key or customer detail in the browser bundle, the repository, URLs, analytics or logs.
- Public photo links.

## 6. Approaches considered

1. **Website's own database + Resend email (chosen):** never loses a request, never over-claims, and plugs into the app later. Costs one more Supabase project to run and back up.
2. Save straight into the app's database: fewer parts, but the website would hold the app's private keys and stop working when the app is down (blueprint forbids).
3. Email only: cheapest, but a Resend failure loses a request already confirmed (blueprint forbids fake success).

## 7. Needs from Chris before the form can go live

- Two new Supabase projects for the website, separate from the app's: **production** (Pro, US East) and **test**. Each one's URL and server key as Vercel environment variables (server only; production values on the main deployment, test values on previews), and the SQL migrations applied to both.
- The Vercel project on **Pro** (scheduled jobs every few minutes).
- A Resend API key for the website (server only) allowed to send from chris@allencodeco.com.
- Package approval: `@supabase/postgrest-js` and `@supabase/storage-js` (server functions only; approved 16 December 2026 in place of `@supabase/supabase-js`). Resend is called over HTTPS with no package.
- Until these exist, the form is built and tested but switched off: the page is not published and "Request an Estimate" does not appear (no fake form).

## 8. Left to the builder

Exact table and column names (within §08.2), migration layout, RLS policies (anonymous access denied everywhere; only the server key writes; direct denial tests), function file layout on Vercel, validation code, reference format, retry schedule and backoff, rate-limit numbers, email layout, form layout within the Osborn Grey system (a paper section, square controls, large tap targets), and test layout.

## 9. Acceptance (blueprint Phase 6)

A valid request is saved exactly once per operation and confirmed only after saving; duplicate, invalid, oversize and retried submissions behave correctly; no fake success; photos private and recoverable; email delivery failures visible and retried; John verifies he received a real test request by email; the website works with the app absent. Chris: Playwright green, Vercel check with a real submission, physical iPhone check (form, photos from the camera roll, receipt).
