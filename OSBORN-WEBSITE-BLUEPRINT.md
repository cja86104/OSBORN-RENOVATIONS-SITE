# OSBORN RENOVATIONS — MASTER WEBSITE BLUEPRINT

**Canonical public website build specification | v1.0 | 11 December 2026 | Allen Code Co.**

**Status:** Accepted by Chris on 11 December 2026. Phase 1 accepted by Chris on 11 December 2026 (all gates passed: local, Vercel check deployment, physical iPhone Safari). Phase 2 accepted by Chris on 14 December 2026. Phase 3 accepted by Chris on 15 December 2026. Phase 4 accepted by Chris on 16 December 2026. Phase 5 accepted by Chris on 16 December 2026. Phase 6 was authorized by Chris on 16 December 2026 (see the Phase 6 design and repository instructions). The Built, Not Decorated visual refinement was approved separately on 16 December 2026; Chris approved Section 3 and authorized Section 4 after Sections 1-3 were accepted to proceed. Chris accepted Section 4 on 16 December 2026, completing the four-section visual refinement with all local gates passed. On 16 December 2026 Chris confirmed that every check to date has passed, including physical iPhone Safari, the live Vercel deployment and the formal review checks; the project is green. Chris authorized the house-only completed color still in the homepage opening and a 560 KiB homepage media budget on 16 December 2026; this narrow amendment is implemented and locally verified, and Chris accepted it on 16 December 2026. Chris also accepted the Anatomy reading and homepage photography amendments and authorized gallery P2 on 16 December 2026 (see §15). The Phase 1 check deployment was osborn-site-sigma.vercel.app (no custom domain, noindexed); deployments are Chris's, and he confirmed the live Vercel deployment passed on 16 December 2026.

**Authority:** This file is the source of truth for every human or AI working in the Osborn Renovations website repository. The approved Contractor OS blueprint remains authoritative for the licensed application's internal behavior. An approved change to either product must not silently alter the other.

**Current narrow amendment (16 December 2026):** Chris approved the Osborn in the Making photographic exhibition concept, supplied the second ZIP locally, and separately approved adding the basement homepage image and increasing only the deferred exhibit allowance to 300 KiB. Section P0 (private intake, reviewed third homepage photograph, gallery design and handoff) is implemented. The detailed next-builder authority supplement is [docs/OSBORN-IN-THE-MAKING-GALLERY.md](docs/OSBORN-IN-THE-MAKING-GALLERY.md). Chris accepted P0 and authorized P1 and the exact gallery scope/route contract. P1 built 13 reviewed photographs (39 responsive WebPs) and validates exact releases, paths and limits. Chris authorized P2 on 16 December 2026 and directed building on the committed gallery (commit c8d76e7): the 39 derivatives are in public/work/gallery/ and /work plus /work/gallery/<service> are in the production build. P2 was accepted by Chris on 16 December 2026: gate review, independent code review (7 minor findings, all fixed) and local gates done; tests/e2e/exhibition.spec.ts replaced the P1-only staging spec; Chris's Playwright run was clean and he reviewed the gallery on desktop and mobile, including the live Vercel deployment. P3 (interactive filmstrip) is next. See docs/EXHIBITION-P1-CATALOG.md. Existing portfolio case-study gate, 560 KiB homepage initial media, 3D, 17 services and independent intake are unchanged.

**Prior narrow amendment (16 December 2026):** Chris authorized richer homepage Anatomy chapters with much less empty vertical space, and reversal of the mobile presentation so the text scrolls above the bottom-pinned visual. This is a refinement of accepted Phase 4, not a new phase or intake or release authorization.

**Services refinement (17 December 2026):** Chris approved The Detail Room (the architectural specification book concept) and authorized starting it. Section 1 establishes the opening and native five-division service schedule on `/services`, preserving every verified service, its existing fragment, and the independent estimate and photography gates. See [design](docs/superpowers/specs/2026-12-17-detail-room-design.md) and [plan](docs/superpowers/plans/2026-12-17-detail-room.md). Chris authorized starting Section 2 following the Section 1 handoff. Chris approved the Section 2A visual direction and authorized Section 2B on 17 December 2026. All 17 original architectural specimens were reviewed in the local-only /review/detail-room route. Chris authorized Section 3 on 17 December 2026 by directing continuation after the Section 2B handoff. The public Services route now connects all 17 specimens with native fragments, exactly one selected drawing, 68 static explanations, desktop side-by-side reading and inline mobile layout. Section 3 local gates passed; acceptance requested. Chris directed proceeding to Section 4, then paused it on 18 December 2026 to repair gallery full-photo navigation; do not resume without his go-ahead. Chris also explicitly requested rewriting the homepage and Services opening paragraphs using Carlisle, PA, and the surrounding areas without staffing details. The Services metadata follows the same wording; the actual radius, service facts, homepage design and other functionality remain unchanged. This amendment does not accept the exhibition wall or Phase 6, or authorize release.

**Gallery full-photo correction (18 December 2026):** Chris reported the direct full-photo link left visitors on the image without an exit. Both gallery layouts now use the shared native modal with Close photograph and Escape, restoring focus and maintaining the active gallery photo. No change to photo releases, routes, package selection or deployment. The existing raw derivative link remains for unenhanced and modified clicks. See docs/GALLERY-FULL-PHOTO-CORRECTION.md. Chris subsequently authorized resolving the Filmstrip hover regression: the existing render lifecycle reports pending/settled, and the browser test synchronizes to actual settled frames, verifies a real hover and retains exact unchanged-region comparison. No animation or asset change. See docs/GALLERY-HOVER-CORRECTION.md.

**Workspace:** `C:\Users\cjall\Desktop\OSBORN-RENOVATIONS-SITE`

## 00 · Read this first

1. Read repository instructions, this complete blueprint and actual affected files before making a plan or editing. Confirm the currently authorized numbered phase.
2. Work on exactly one phase at a time. Correct root causes, preserve accepted behavior, and do not move to the next phase without Chris's sign-off.
3. No invented data, fake integrations, mock success paths, placeholder production sections, unauthorized packages, provider changes, Git mutations or deployments. No suppressing errors or downgrading functionality to pass a check.
4. A planned path or capability in this document is NOT evidence that it exists. Inspect the real implementation. Where a contract, asset, business fact or dependency is unavailable, stop that affected work and report the precise blocker. Do not guess.
5. Read changes back, run the actual lint, strict TypeScript, relevant regression tests and production build. Verify affected mobile flows, especially physical iPhone Safari. Re-read this blueprint, report exact paths, changes/deletions, commands and outcomes, limitations and out-of-scope findings, then stop for Chris.
6. Chris controls scope, architecture, packages, model/provider selection, Git, merge, production credentials and deployment. Keep client data and private onboarding materials out of public repositories.
7. Approved amendments must change the affected diagrams, phase acceptance gates, contracts and decisions together. An AI's phase report cannot redefine the product.
8. In this document, **locked** means established by Chris or inherited from the approved project mandate; **proposed** means specified here for review before implementation; **blocked** means a required decision or dependency is unavailable. Production requirements are goals, not statements of completed work.

## 01 · Product vision

Osborn Renovations is a full-service construction company. Its public website must make a prospective customer understand the breadth of its work, see how a build comes together, discover real examples of workmanship and comfortably request a project estimate. It must also offer a clear path to a licensed customer portal when that service is commissioned.

This is not a glossy brochure with interchangeable stock photography and generic service cards. It is an architectural experience with a beginning, middle and end: structure, workmanship, transformation and confidence.

**Creative north star:** The Anatomy of a Build meets Osborn in the Making.

- The Anatomy of a Build supplies the signature, navigable, real-time architectural experience.
- Osborn in the Making supplies the editorial craft, documentary photography, human detail and genuine project transformations. Chris approved a photographic exhibition on 16 December 2026: real full-color room and detail photography on architectural mounts, visitor-selected categories and filmstrip, no autoplay; genuine matched transformations only when verified. The Anatomy shows how Osborn builds; the photography shows the actual workmanship.
- The Project Table concept is retired; do not turn the site into a conventional dossier/dashboard interface.
- Design for award-level originality and craft; there is no promise of winning an award.
- Make the website valuable to customers even if they never touch a 3D control.
- The public website is Osborn's identity. Contractor OS is Allen Code Co.'s independently licensed, reusable product.

### Success criteria

- A first-time visitor can identify the company and its core services without interacting with the 3D scene.
- The signature interaction teaches what the company builds; changing interaction state has a clear, relevant consequence.
- Real, authorized project content substantiates craftsmanship. No invented reviews, project locations, awards, licenses, prices, completion counts or years in business.
- A customer can request an estimate without an account, interact with the website on a phone and receive a truthful response.
- Existing customers reach the correct secure portal without exposing app sessions, jobs or private records on the public site.
- The site remains useful and independently deployable when Contractor OS is unavailable or its license ends.
- Keyboard, touch, reduced-motion and GPU-unavailable users can navigate equivalent public information and conversion paths.
- Acquisition-ready source, traceable decisions, reproducible builds, independent release and evidence-based validation.

## 02 · Sources and design authority

| Reference | Purpose | Authority |
| --- | --- | --- |
| Website Design Concepts conversation, 11 December 2026 | Selected merger of concepts 01 and 02; React/Vite, grey palette, separate license | User-approved direction |
| The Anatomy of a Build.png | Architectural composition, exploded layers, navigation and service exploration | Visual concept reference, not production asset or factual copy |
| Osborn Renovations: Built With Purpose.png | Monochrome editorial treatment, transformation and typography | Visual concept reference, not production asset or factual copy |
| CONTRACTOR-OS-BLUEPRINT.md, 7 December 2026 | App architecture, isolated installations, CRM intake, portal, consent-based publishing, security | Authoritative for app scope; not evidence endpoints are implemented |
| Restored Antique Bald Eagle Emblem.png | Candidate Osborn identity asset | Verify original rights, approved revision and web-ready treatment before publishing |

The references are in Chris's saved files. Approved design images and business assets may be imported into this repository only with authorization and documented provenance. Do not screenshot or ship the concept mockups as the actual site. Build the interface and its interactions. Never use generated construction imagery to imply completed client work.

## 03 · Locked and proposed decisions

| Decision | Status | Rule |
| --- | --- | --- |
| Public site framework | Locked | React + Vite; do not replace with Next.js merely because Contractor OS uses it. |
| Languages | Locked | Strict TypeScript, semantic HTML, CSS design tokens; use the approved toolchain once established. |
| Product independence | Locked | Separate source, deployment, environment and lifecycle for public site and Contractor OS. No embedded app, app database access or permanent attachment. |
| License | Locked | Allen Code Co. owns Contractor OS source and can license it to other companies. Osborn receives its configured installation and agreed license. Website integration does not transfer software ownership. |
| Brand | Locked | Grey-toned design; retain the Osborn eagle identity. Exact approved logo, fonts and production photography required. |
| Visual approach | Locked | Combine architectural exploration and human craftsmanship; reject generic template styling. |
| 3D approach | Proposed | Genuine interactive geometry, rendered on demand; DOM-first content. No video standing in for the interactive building. Renderer, asset pipeline and package versions require Chris's approval. |
| App integration | Locked boundary | Public intake, public consent-approved content and portal navigation through narrow, revocable, verified interfaces only. App's real implementation determines contracts. |
| Public runtime | Locked architecture | React Router framework mode with Vite prerendering; independent Vercel static deployment, with narrowly scoped Node.js server functions when intake is commissioned. Never expose secrets in Vite client variables. Exact compatible dependency versions and production routing must be verified during Phase 1. |
| Foundation toolchain | Locked selection | Node 24 LTS, npm, React, React DOM, Vite, React Router, strict TypeScript, ESLint, Vitest and Playwright. Exact versions require actual registry and compatibility verification. No authorization for machine-wide runtime changes. |
| Intake continuity | Proposed | Independent durable intake path controlled by the website; optional delivery adapter to Contractor OS. Data storage, consent, retention and operational ownership must be approved before building. |
| App jurisdiction | Locked boundary | Do not add Pennsylvania-specific behavior to reusable Contractor OS. Site publishes only verified local business disclosures, if supplied and approved, without prescribing app-specific compliance. |
| AI | Locked boundary | No public AI chatbot, design generator or model changes in scope. Existing app model routing is untouched. |
| Release | Locked | No Git or production deployment actions without Chris's explicit authorization. |

## 04 · Experience architecture

```mermaid
flowchart TD
    H["Home: Built with Purpose"] --> A["Anatomy of a Build"]
    H --> W["In the Making: real craftsmanship"]
    H --> S["Services"]
    A --> S
    S --> D["Service details (existing /services fragments)"]
    W --> P["Our Work"]
    P --> C["Released project stories"]
    P -.-> G["Proposed photo exhibition categories (P1/P2 gated)"]
    G -.-> D
    D --> E["Request an Estimate"]
    C --> E
    H --> B["About / How We Work"]
    B --> E
    H --> L["Client Portal entry"]
    L --> X["Separate licensed installation, when enabled"]
    E --> R["Public intake acceptance"]
```

### 04.1 · Global navigation

Proposed primary navigation: **Home (header and phone menu) · Services · Our Work · About · Client Portal · Request an Estimate**. Logo leads home. Services opens keyboard-accessible service navigation. Estimate remains a prominent but restrained action. On narrow screens use a real menu button with focus management, Escape dismissal, readable menu items and no horizontal spill.

Portal entry is conditional on confirmed availability. No login modal, iframe, pretend portal or auth duplication. When no portal is configured, remove its action and provide a real approved contact route for existing customers. Maintain a stable website entry route if external links use it.

### 04.2 · Route and content specification (proposed)

| Route | Purpose | Required content and real actions |
| --- | --- | --- |
| / | Signature experience and conversion | Brand, verified service promise, architectural exploration, workmanship narrative, service links, actual published work where available, estimate CTA |
| /services | Service index / The Detail Room | Five divisions (Transform, Build, Protect, Power & Connect, Finish & Restore), all 17 verified descriptions, native division and existing service anchors. Section 1 opening and schedule; Section 3 integrates the service-specific illustrative specimens and selection. All 17 public fragments remain unchanged; one rendered board, all text alternatives. |
| /services/:slug | Specific service (proposed, not published) | Scope, work process, relevant verified visual evidence, FAQs if verified, contextual estimate CTA. Preserve `/services#<slug>`; The Detail Room Section 1 creates no new routes. |
| /work | Portfolio / proposed exhibition | Current P1: consent-approved real projects only. Chris-approved P2 contract: independently released standalone photo exhibition categories OR valid published projects; activated in P2 (accepted by Chris 16 December 2026) |
| /work/gallery/<service-slug> | Proposed photographic exhibition category | Real released images for a verified service, one large focal photo, optional filmstrip, accessible native navigation, no false project story; Chris-approved contract in P1; production routes for kitchens, bathrooms and basements activated in P2 (accepted by Chris 16 December 2026) |
| /work/:slug | Project case study | Approved public story, scope, images, before/after where actual matching media exists, relevant service links; no address or private detail by default |
| /about | Company and approach | Verified company identity, approved team/context, how projects progress, appropriate contact CTA |
| /request-estimate | Public intake | Real validated inquiry workflow; contact details, service, project context and optional authorized attachments |
| /client-portal | Existing customer wayfinding | Verified installation destination or a real contact alternative; no private data |
| /privacy | Privacy disclosure | Approved description of actual collection, processing, retention, vendors and contact route |
| /accessibility | Accessibility contact and information | Accurate scope and contact, no claim of conformance without evidence |
| Not found | Recovery | Useful navigation and no broken action; correct HTTP status on hosting where supported |

Do not publish routes for unapproved or nonexistent content. Unknown service/project slugs return a real not-found experience. Public URLs do not include app record IDs, email addresses, homeowner names, full addresses or invitation tokens.

### 04.3 · Home: narrative in sequence

| Chapter | Screen / interaction | Meaning and transition |
| --- | --- | --- |
| 01 — Built with Purpose | John's approved editorial headline, verified introduction and native phone action beside a responsive full-color, full-dusk house-only still of the actual completed Anatomy model, with illuminated windows and porch light, transparent background, no landscaping; explicit illustration disclosure and native Anatomy link. Mobile reads copy/action first. No new public renderer; one responsive WebP transfer, within the approved homepage media budget. | Establish the company and promise immediately. |
| 02 - Anatomy of a Build | The real-time model exposes build stages and highlights the active system. Seven content-sized editorial chapters explain the illustrated construction and verified services, with three substantive details per chapter; the text is above the bottom-pinned model on narrow screens and beside it on desktop. | Translate construction complexity into understandable expertise. |
| 02a - Service explorer | The completed model transitions into an architectural schematic; six accessible area selections reveal the corresponding verified services. | Translate the build into a practical project inquiry path, without additional WebGL or external assets. |
| 03 — Every Detail. Every Trade. | Architectural exhibits for the three verified lead services: kitchen, bathroom and basement. Each has a real service link and either an explicitly selected, released project photo, a separately authorized homepage-only photograph, or the approved "Image coming soon" image slot. | Bridge the schematic to actual workmanship when photographs arrive; no fabricated project or premature portfolio publication. |
| 04 — In the Making / Complete | Approved concept: restrained editorial photographic exhibition preview, large genuine photo and small selectable contact sheet, link to the real published exhibition; verified case studies or before/after comparisons only where approved. Currently conditional omission while no published projects; P4 activates the new preview only after approved gallery routing. | Show workmanship and transformation with evidence. |
| 05 — From first conversation to final detail | The five verified milestones form an ordered architectural timeline across paper on desktop and vertically on smaller screens. Use the approved process copy; do not promise timelines or commitments beyond supplied terms. | Reduce uncertainty and guide the visitor toward inquiry. |
| 06 — Let's build something | Graphite editorial closing with John's exact promise, attribution, verified credentials and About link alongside the existing verified contact block; stack in reading order on smaller screens. Footer/legal navigation remains. | Make it simple to act without forcing exploration. |

Creative copy is proposed pending approval. A visual rendering may demonstrate how a building system works, but must not be represented as a completed Osborn project.

## 05 · Signature interaction — Anatomy of a Build

### 05.1 · Interaction contract

The model is a designed architectural specimen with actual depth and selectable systems, not a full technical drawing or engineering instruction. Its design proportions and layer order must be physically plausible and reviewed for accuracy. The visitor controls the experience; scrolling never traps them, unexpectedly changes page navigation or imposes a delay.

Proposed layer sequence: Foundation → Framing → Envelope/roof → Interior systems → Finishes → Complete. Map layers only to verified Osborn services. Show optional service routes such as remodeling, additions, new construction and exterior upgrades only after confirmed by the company.

- Resting state is an attractive complete building with quiet lighting.
- Selecting a chapter, system, label or equivalent list item updates one shared interaction state, the camera target, relevant geometry and DOM copy together.
- Give the active system emphasis via tone, silhouette, outline and label, not color alone.
- Select or deselect a layer intentionally; present reversible, interruptible transitions; rapid input must not queue obsolete animations.
- Exploded layers maintain meaningful alignment. Demonstrate connections with restrained callouts; never obscure the primary building or overlap labels.
- Orbit/drag is optional. Preserve vertical page scrolling; use explicit interaction affordances and a reset view if orbit is enabled. Do not hijack touch pinch or browser zoom.
- Camera transitions respect reduced motion. No motion tied to a forced hold or locked scroll.
- Architectural visualization is educational content, not actual building specifications, engineering advice or an assurance of project suitability.
- No automatic audio.

```mermaid
stateDiagram-v2
    [*] --> ContentReady
    ContentReady --> Loading3D: capability and visitor/context allow
    Loading3D --> Complete: assets and context ready
    Loading3D --> AccessibleView: fail / unsupported / opt out
    Complete --> LayerSelected: select system
    LayerSelected --> LayerSelected: select another system
    LayerSelected --> Complete: reset
    Complete --> AccessibleView: context loss / fallback
    LayerSelected --> AccessibleView: context loss / fallback
    AccessibleView --> Loading3D: explicit retry if supported
    Complete --> [*]: route exit
    LayerSelected --> [*]: route exit
```

Reduced motion does not prevent access to 3D if the user explicitly chooses it; by default it removes nonessential animation. A blocked or unavailable renderer must leave all text, service links and conversion paths intact.

**Amendment for Phase 4 (v1.0.9, approved by Chris through the prototype and design, 15 December 2026):** the resting state is the plan (blueprint outline) at the top of the section and the complete house at the end, rather than a complete building at rest. Visitors move through build stages by scrolling or the stage buttons rather than selecting and deselecting individual layers, so there is no separate reset; interrupting a move settles on the stage the scroll position says. The Systems stage shows plumbing, electrical, and heating and air together through a cutaway, each labelled. The states are stills, loading and live (stills covers both "content ready" and the accessible view; "Try 3D again" is the explicit retry after context loss); disposal on route exit is verified by counting WebGL contexts. Orbit stays out. See docs/PHASE-04-ANATOMY-OF-A-BUILD.md.

### 05.2 · Desktop and mobile

Desktop uses a large composed canvas with a restrained editorial rail and synchronized text. Mobile prioritizes a useful case study/service story: readable heading and estimate action above demanding assets, contained visual stage, thumb-reachable layer controls, stacked content, no pinned viewport trapping or hover-only information. Keep touch actions separate from scroll zones. Respect safe-area insets and dynamic viewport changes in Safari. Provide a graphics-off content mode, whether user-selected or triggered by capability failure, without losing information.

**Amendment (v1.0.19, Chris, 16 December 2026):** The desktop editorial rail follows the natural height of the expanded chapters, without a forced full viewport for each chapter. Below 56em the stage sticks to the bottom of its own section (48svh), leaving the reading pane above it. Progress uses the measured reading pane; selecting a stage positions its heading there and retains the completed structural stage even when the chapter is tall. Compact screen-space system labels and separate control regions keep the smaller live view readable; short landscape puts controls beside the model within the bottom panel. Desktop renderer and model geometry, stills, service links, fallback and native scrolling remain intact. The stage releases at the end of Anatomy. Verify 320px, 390px, tablet, short landscape, desktop, fallback, stage selection, reversible scrolling and the existing performance budgets; physical iPhone Safari remains a separate check.

### 05.3 · Rendering discipline

Renderer/loader, file formats and tooling are not yet approved. Phase 4 begins by comparing available rendering choices against real target-device capability, asset requirements, licensing and bundle budget. Use physically plausible materials, baked or inexpensive lighting where justified, optimized meshes and textures, device-aware resolution, compression if supported, lazy initialization and an explicit disposal lifecycle. Render only while active or changing; pause when hidden or offscreen; release resources on route exit. Handle context failure truthfully. No claim of WebGPU or WebGL compatibility until verified. Use a real still/diagram of the architectural model as a noninteractive alternative, not a looping movie. A still is valid fallback artwork, not a fake interactive model.

## 06 · Visual design system

### 06.1 · Palette

The Osborn Grey palette (approved by Chris 11 December 2026, Phase 2; replaces the v1.0 proposal). The site opens dark and moves into light: granite, weathered steel, poured concrete, architectural paper, with a graphite footer.

| Token | Value | Intended use |
| --- | --- | --- |
| graphite | #242526 | Deep recesses, footer, text on light surfaces |
| granite | #393A39 | Primary dark (textured) surface |
| steel | #565857 | Structural surfaces, section seams |
| osborn-grey | #828480 | Brand accents and material transitions; never body text |
| pewter | #B4B6B2 | Secondary text and details on dark; large text only on steel |
| concrete | #D6D5D0 | Lighter (textured) content sections |
| chalk | #F0EFEB | Text on dark; brightest editorial surfaces |

Implementation and measured contrast: docs/PHASE-02-DESIGN-SYSTEM.md and `app/styles/tokens.css` / `materials.css` (the only place hex values live).

Define actual semantic tokens for background, foreground, muted text, border, focus, interactive, error and success. Verify contrast on rendered backgrounds; the named palette is not a blanket guarantee. Use clear textual state indicators and a visible keyboard focus ring. Any restrained accent requires approval rather than drifting into the app's navy-and-gold administration identity.

### 06.2 · Typography, layout and imagery

- Architectural editorial scale: large expressive display headlines, disciplined small labels, generous measured negative space; body copy readable at handheld widths. Choose font files with verified web license and approved weight subset; avoid render-blocking font stacks.
- Desktop alignment uses a reusable editorial grid, variable section composition and a consistent vertical rhythm rather than repeating card rows. Mobile uses coherent reading order and compact spacing.
- Photography: high-quality actual Osborn images, selective monochrome grading, truthful lighting, detail crops and matched framing for comparisons. Do not retouch facts or materially alter the completed work. Obtain documented permission and remove sensitive metadata, identifiers, faces or surroundings where needed.
- The Built, Not Decorated refinement (Chris, 16 December 2026) makes architectural materials, depth and linework part of the interface. Section 1 is the service explorer directly after Anatomy; Section 2 is the lead-service exhibits, with Chris's approved image waiting slots until released photos are available. Section 3 is the five-stage construction timeline and graphite owner/contact composition, authorized by Chris. Section 4 is the model-derived opening specimen, full narrative composition and cross-route graphite contact closings, accepted by Chris on 16 December 2026, completing the visual refinement (physical device, Vercel preview and formal accessibility evidence outstanding). Chris subsequently approved replacing only the monochrome opening with the house-only full-dusk color render and the homepage-only media budget amendment. See docs/superpowers/specs/2026-12-16-built-not-decorated-design.md. The eagle is an identity mark, not visual clutter. Use a verified vector if available; do not invent an altered legal logo.
- Motion is meaningful: layer selection, spatial transition, comparison reveal, focus/hover feedback. No continuous marquee, unnecessary particles, autoplay spectacle, artificial scrolling, distracting cursor or motion on every element.
- Before/after control, when real matching assets exist: keyboard accessible slider plus labelled two-image comparison that doesn't rely exclusively on dragging. Preserve original aspect/meaning and identify before versus after. If no suitable pair exists, show an approved individual photo/story.

- **Photographic exhibition direction (v1.0.21, Chris, 16 December 2026):** Real full-color photographs take priority over ornamental motion. Large architectural mount, deliberate category selection, contact-sheet filmstrip, meaningful source-specific captions, keyboard/touch/native fallback, no autoplay or scroll interception. Retain Osborn Grey materials and existing typography. See the gallery supplement; the visual concept and P1 catalog/route contract are approved; P2 route implementation was accepted by Chris on 16 December 2026.

### 06.3 · Accessibility and responsive requirements

Target WCAG 2.2 AA for applicable web content. Semantic landmarks, logical headings, skip navigation, keyboard focus, meaningful links, descriptive labels, useful alternative text, validation feedback, no inaccessible canvas-only text, no color-only state. Support reduced motion, zoom/reflow, browser font sizing and high-contrast settings. Minimum accessible pointer targets; aim for 44 CSS pixels for primary touch actions. Test keyboard and screen-reader use and manual contrast as well as automated checks. Record any unresolved exception; do not claim formal certification.

## 07 · Independent product architecture and license boundary

```mermaid
flowchart LR
    V["Public visitor"] --> SITE["Osborn website · React / Vite"]
    SITE --> PUB["Approved public content / media"]
    SITE --> INTAKE["Website-controlled validated intake"]
    INTAKE --> STORE["Durable website inquiry record"]
    STORE --> DELIVERY["Delivery worker / replaceable adapter"]
    DELIVERY -->|Verified, authorized integration| CRM["Contractor OS · Phase 2 CRM intake"]
    STORE --> OFFICE["Approved website-owned delivery / office recovery"]
    SITE -->|Explicit navigation| PORTAL["Contractor OS · separate origin / auth"]
    PUBLISH["Contractor OS · Phase 12 approved portfolio"] -->|Opt-in public projection only| PUB
    PORTAL --> PRIVATE["App-controlled jobs / Supabase / storage / billing"]
```

### 07.1 · Separate ownership and failure domains

| Website owns | Contractor OS owns |
| --- | --- |
| Public experience, website route/content policy, marketing analytics if approved, approved public assets | Authorized installation, auth/roles, private customers/jobs and documents, estimates/contracts, finance, accounting, schedules, private photos and app operations |
| Public request UX, website-owned durable request identity and delivery status (proposed) | CRM record ownership and processing of accepted lead delivery |
| Public-only portfolio projection and revocation handling | Source consent, publication decision and release-controlled project projection |
| Portal destination configuration and honest availability | Login, session, invitations, authorization, job access, payment and all portal actions |

Website has no access to Contractor OS database credentials, private Supabase client shortcuts, service-role keys, Stripe/QBO credentials, private jobs or application cookies. Do not copy app source or ship it as a website bundle. Do not require the website to build, render or deploy through the app repository. No hidden dependency through shared package, database, SSO cookie, direct table query or client-side privileged service. Do not create a separate identity database for portal users.

The reusable Contractor OS has one installation per licensed company, per its blueprint. Configure the verified current Osborn installation via environment/deployment settings; never hardcode another tenant. License status and integration authorization come from the commissioned service or an independently approved configuration/verification mechanism, not from a client-side boolean presented as licensing enforcement.

### 07.2 · Capability and failure behavior

| State | Website behavior |
| --- | --- |
| App not installed or integration not enabled | Public routes, work, service exploration and independently commissioned inquiry workflow operate. No dead app link. |
| App enabled and delivery available | Real accepted inquiries are delivered through approved interface; show confirmation only for the website's actual durable receipt or verified app acknowledgment as applicable. |
| App temporarily unavailable | Accepted website inquiry remains durable; retry delivery or route to the approved website-owned office recovery channel. No claim the app received it before acknowledgment. |
| App authorization revoked/license discontinued | Disable app-specific delivery and portal links; stop accessing app-publication interface, close credentials and use the approved independent intake/work policy. Keep site functional without the app. Remove app-sourced public content where ongoing publication authority cannot be established. |
| Website intake itself unavailable | No submission success message. Preserve editable fields where safe, explain the failure and offer a verified contact alternative if available. |
| Publication consent revoked | Unpublish the affected projection and derivatives, purge controlled caches/CDN as approved, remove search/sitemap references and record execution; preserve private app records. |

**Independence acceptance:** with app configuration absent, unavailable or explicitly disabled, run production website checks and complete a genuine website-owned submission and delivery via the commissioned independent path. The website must not depend on licensed software for its continued ordinary operation. If the proposed independent delivery/storage arrangement is not approved or cannot be securely commissioned, estimate intake is blocked; it must not be replaced with fake submissions.

## 08 · Public inquiry & integration contract

The following are **proposed semantic contracts**, not actual routes or existing schema. Contractor OS Phase 2 already specifies public embeddable intake, ownership, next action, source tracking and atomic lead conversion. Verify the app implementation and obtain Chris's approval of actual transport, schema, authorization, storage and delivery mechanism before writing the adapter. No modifications to the app repository under this website phase.

### 08.1 · Customer journey

1. Choose service or describe work; optionally carry the selected service in a public-safe form parameter.
2. Enter name, verified contact channel(s), project location/address as required, trade/service, description, timeline and budget range if approved. Explain required versus optional fields. Optional photos only where a secure upload path and deletion policy exist.
3. Review actual privacy notice, required processing information and separate marketing consent if marketing is enabled; do not bundle them.
4. Submit through a defined server endpoint (actual path to be approved). Server validates schema, length, formats, supported values, consent version, upload ownership/type/size and rate limits; no browser-only trust.
5. Persist one canonical inquiry with an idempotent operation identifier. Only then acknowledge receipt with a non-sensitive reference. Use inline status; prevent duplicate-click confusion without relying on client button disabling for deduplication.
6. Deliver to office via the approved independent route and, if commissioned, to Contractor OS via the adapter. Track delivery and receipt separately, including recoverable failures. Identify whether the app or website office path owns triage so parallel delivery does not create duplicate work.
7. Customer enters a separate invitation or portal journey only when the app initiates an authorized interaction.

### 08.2 · Minimum logical data boundary

| Object | Website-side proposed fields / conditions |
| --- | --- |
| Inquiry | Website inquiry ID, operation ID, created/updated timestamp, source route and approved attribution, contact name, validated contact channel(s), project location, approved service/trade identifier, description, optional timeline/budget, processing-notice version and applicable consent record |
| Attachment | Opaque reference, ownership, safe type/size, checksum, private location, scan/processing result, retention state; never public bucket access |
| Delivery operation | Inquiry ID, destination configuration identity, external idempotency identifier, state, attempt count/timestamps, permitted error category, app acknowledgment/reference if authorized |
| Public receipt | Non-sensitive reference and actual receipt state; no job ID, private lead record, credentials or internal pricing |

Do not assume these are actual database table/column names. Storage provider, schema/migrations, retention and permissions require approval as one explicit design. If Supabase is used, migrations and RLS on every table plus private storage and direct denial tests are mandatory; auth before private DB operations, no browser service key. No client PII in URLs, analytics, general telemetry or source. A public form is anonymous by design; a dedicated server route acts only with the least privilege required to record validated intake. Any office access must require authentication and authorization.

### 08.3 · Delivery correctness

```mermaid
sequenceDiagram
    actor C as Customer
    participant W as Public website
    participant S as Website intake server
    participant D as Durable store
    participant A as Optional adapter
    participant O as Contractor OS / approved office route
    C->>W: Complete estimate request
    W->>S: Validated submission with operation ID
    S->>S: Revalidate, constrain, rate-limit
    S->>D: Atomically persist inquiry and delivery operation
    D-->>S: Committed receipt
    S-->>W: Truthful receipt / reference
    W-->>C: Request received; no false CRM claim
    A->>D: Claim delivery with bounded lease
    A->>O: Authorized delivery with stable identity
    O-->>A: Verified acknowledgment or error
    A->>D: Persist delivery result / retry or reconciliation
```

Server-only credentials, HTTPS, allowlisted destinations and bounded timeouts. Agree whether receiving interface supports idempotency keys, durable source ids, signed/authenticated requests, attachment transfer, response status, retries and versioning. Never blindly retry an ambiguous external write; reconcile via supported durable receipt/retrieval. Invalid/revoked authorization disables delivery, does not expose credentials to users, and routes to permitted operational recovery. A rate-limited provider can delay delivery without losing accepted inquiries. Track failures without logging message bodies or sensitive values.

### 08.4 · Portfolio and consent

Use approved original job photography and public summaries independently of private app data. The Phase 12 source collects before/after photos into a portfolio only with recorded homeowner consent and owner publication approval. No automatic release of every job marked shareable to a homeowner; private sharing and public publishing are separate audiences.

Proposed public projection: public slug, approved title, service categories, permitted generalized location, approved story, allowed date granularity, licensed public derivatives, alt/caption, comparison grouping, publication revision and consent/revocation provenance retained privately. No personal contact, exact property address, estimate, finance, private job links or source storage tokens in the projection. Maintain a website-owned content source for independently licensed assets. Integrate optional app-provided published projection only after consent and actual implementation are verified. Define source authority, freshness and unpublish SLA before commissioning. Fail closed for uncertain app publication authorization; no indefinite uncontrolled cache. Public downloads cannot be recalled once copied by others, but controlled website copies must be removed when authority is withdrawn.

**Amendment (v1.0.20, Chris, 16 December 2026):** Owner-cleared kitchen and bathroom photography may fill homepage exhibit slots independently of portfolio case studies. Record Chris's actual authorization and provenance privately, inspect identifying details, strip metadata, and publish only the exact registered responsive derivatives. The build verifies the authorization, derivative hashes, asset register and public directory contents. Do not invent a project title, town, story, project-specific release or portfolio route. Existing Phase 5 project publication requirements remain unchanged. Withdrawal clears the homepage selection, corresponding authorization and both public variants before rebuilding. Lazy-load these deeply below-fold photographs; the 500/560 KiB initial-media budgets remain unchanged and the separate exhibit budget is 60 KiB per small image, 120 KiB per large image and 200 KiB combined largest candidates, with browser checks of actual deferral.

**Amendment (v1.0.21, Chris, 16 December 2026):** Round-two photo intake and F51 basement exhibit are authorized. Three exact responsive homepage derivative pairs; Chris approved 300 KiB combined largest deferred exhibit transfer budget (per-small 60 KiB and per-large 120 KiB unchanged), no change to 500/560 KiB initial media or initial JS/lazy 3D. Photograph sources, aliases and clearance records remain private. The separate approved exhibition concept is specified in docs/OSBORN-IN-THE-MAKING-GALLERY.md. Chris approved the exact standalone gallery publication scope and route eligibility in v1.0.22; keep case-study homeowner/owner releases and project story gates independent. P1 catalog is staged outside public/; standalone photos do not authorize a case study. No project or case-study routes are created by this amendment.

### 08.5 · Portal navigation

A verified configured HTTPS origin leads to the appropriate app-owned portal entry; validate host and avoid open redirects. Actual route and invitation behavior must be read from the commissioned app. Browser handles navigation; app verifies auth and permissions. Do not forward arbitrary return URLs, share website request IDs as auth grants or proxy private pages. Never render auth/portal content in an iframe. Invitation links originate only from authorized app workflows. Acceptance includes app separation, link routing, wrong-installation prevention and disabled/unavailable mode. Phase 6 unifies the homeowner portal; earlier sent proposal links remain app-owned.

## 09 · Repository and implementation architecture

**Locked in Phase 1 (2026-12-11):** the actual layout is `app/` (routes and pages), `config/` (build helpers), `tests/unit`, `tests/build-output`, `tests/e2e`, with root config files; see CLAUDE.md. The tree below is the original proposal, kept for reference.

Target organization below is a **proposal** for this empty folder. Phase 1 locks actual names, package manager/toolchain, routing/rendering approach and approved dependencies. No files other than this blueprint exist at its creation.

```text
OSBORN-RENOVATIONS-SITE/
  OSBORN-WEBSITE-BLUEPRINT.md
  CLAUDE.md                     # repository instructions and Chris's standing rules
  README.md                     # setup, verification, release runbook
  package.json
  [approved lockfile]
  [approved toolchain configuration]
  src/
    app/                        # layout, routing, app lifecycle
    pages/                      # route compositions
    components/                 # semantic reusable UI
    features/
      anatomy/                  # state, renderer boundary, geometry and accessible alternative
      work/                     # published portfolio / comparisons
      estimate/                 # validation UX and receipt states
      portal/                   # safe external portal navigation
    content/                    # approved typed public content
    integrations/               # public-safe transport and contracts only
    styles/                     # tokens, typography, layouts, responsive rules
    lib/                        # shared pure logic and validation contracts
  public/                       # approved published-only assets, icons, metadata
  server/                       # approved server runtime: intake, delivery, publication interfaces
  tests/
    unit/
    integration/
    e2e/
  docs/                         # actual contracts, decisions, asset register, operational runbooks
```

Keep browser modules free of secrets and server-only imports. Use compile-time and runtime configuration guards. Prefer static/prerendered content for indexing, reliability and fast first paint; investigate how this is delivered with the approved Vite stack before committing to a platform-specific solution. Do not implement intake via a dev-server proxy. The production server boundary must run in the actual deployed environment and its release be verifiable.

Chris approved the foundation package selection and Vercel architecture on 11 December 2026 (D02). Exact compatible versions, supported project runtime, deterministic lockfile and deployment routing remain Phase 1 gates; the selection does not authorize additional packages, global runtime installation, dependency substitutions or package installation against an unverifiable registry. Phase 4 separately requires renderer and asset pipeline approval. No duplicate app dependency or new AI SDK.

## 10 · Security, privacy and operating requirements

- Server validates all untrusted requests and output boundaries; no service keys, elevated credentials or PII in Vite-exposed variables, browser bundles, source maps, telemetry or repo.
- Protect public intake using rate limits, request size limits, controlled origins and applicable CSRF protections, bot mitigation appropriate to the approved runtime, idempotent writes and abuse monitoring. Reject oversize, executable, untrusted or mismatched files; private quarantined processing and controlled downloads when uploads are commissioned.
- Authenticate and authorize office/recovery access before private data access. If durable storage uses Supabase, enforce RLS and storage policies for all applicable operations with versioned SQL migrations and direct policy proof. No privileged browser access.
- Validate published-content schema; sanitize untrusted rich content. Allow only permitted redirect hosts; no embedded app session, arbitrary external redirects or unapproved trackers.
- Configure security headers including appropriate CSP, framing policy and transport protection at actual hosting layer; test against renderer/asset requirements and integration redirects.
- Data minimization, owner-approved retention/deletion and privacy disclosure; explicit consent for public imagery and optional marketing. Strip or redact identifying metadata before publishing. No legal or regulatory compliance guarantee based on this spec.
- Record inquiry acceptance and delivery status, redacted correlation identifier, error category, retry/reconciliation state, health and revocation completion. No general logs of inquiry body, address, source photos, token or signed attachment URL.
- Provide an approved recovery channel with clear operator responsibility, alerts for failed delivery, controlled replay, retention and backup/restore evidence. Do not store private operational records in the public website repository.
- Do not add public AI or tracking services without approval. If analytics approved, use minimal public page/service/conversion events, exclude form contents and respect consent requirements. Never invent marketing or performance metrics.

## 11 · Performance, SEO and test strategy

### 11.1 · Performance budgets (proposed acceptance targets)

These are targets, not observed metrics. Measure and record build hash, device/browser, connection profile, cold/warm cache, sample count and test date. If a target fails, diagnose and remedy or obtain Chris's explicit exception; do not hide failed measurements.

| Area | Target / method |
| --- | --- |
| Public content | Largest Contentful Paint ≤ 2.5 s, Cumulative Layout Shift ≤ 0.1, Interaction to Next Paint ≤ 200 ms at p75 of representative real-user measurements once sufficient data exists. Use prelaunch lab data as proxy, not field proof. |
| Initial public route | Propose ≤ 200 KiB gzip initial JavaScript excluding deferred 3D and ≤ 500 KiB of initial critical image/font transfers; measure and refine in Phase 1 with actual content. Amendment (Chris, 16 December 2026): homepage only may use up to 560 KiB including the responsive completed-house opening still (largest candidate counted); the rest of the initial media allowance remains 500 KiB, and JavaScript and lazy 3D budgets are unchanged. |
| 3D activation | Lazy-load off the critical path, explicit useful loading/graphics-off experience. Propose ≤ 3 MiB compressed model/texture transfer for initial mobile scene; set final per-asset and renderer budgets after real asset/profile review. |
| Motion | Target smooth responsive interaction; on physical supported iPhone track actual frame-time distribution during layer changes and scrolling (60 Hz reference: approximately 16.7 ms median and ≤ 33.3 ms p95 target). Record device refresh rate and trace; no promise every device is 60 fps. |
| Idle | No persistent rendering loop while settled, hidden or offscreen; prove with profiler and resource disposal across route switches. |
| Mobile network/failure | Website copy, nav, services and estimate stay usable with model download interrupted, graphics disabled, context lost, touch scrolling or slow network. |

Optimize first-paint assets, responsive image dimensions/srcsets, appropriate codecs, cache strategy, fonts and stable reserved layout. Avoid making the hero text wait for canvas hydration. Test asset transfer and main-thread load before optimizing blindly.

### 11.2 · Discovery

Unique titles, descriptions, canonical URLs, social share image, indexable public text, sitemap of confirmed public routes, appropriate robots settings, production not-found status, no private paths indexed. Structured data only from verified company identity, service details and business information. No invented ratings or review markup. Confirm search rendering and actual response HTML, canonical origin and routing on the deployed platform. Preview environments are non-indexed; no accidental public customer submissions to previews. Actual domain, canonical host and business information require approval.

### 11.3 · Test matrix

| Area | Evidence |
| --- | --- |
| Code quality | Repository-approved lint, strict TypeScript, unit, integration, E2E and optimized production build commands, with exit codes |
| Functional | Real nav, direct routes, valid/invalid slugs, estimate validation/durable receipt, duplicate submissions, delivery ack/retry and reconciliation, portal enable/disable, publication/revocation |
| Accessibility | Automated scans plus keyboard traversal, screen-reader content/order, live/error announcements, focus, zoom, contrast, reduced motion |
| Rendering | Layer selection, geometry mapping, interrupt/reset, graphics-off mode, unsupported/context loss, revisit/disposal, no scroll trapping |
| Browser | Actual desktop Chrome/Edge/Firefox and Safari where available, mobile Android Chrome, Playwright WebKit if approved, physical iPhone Safari separately; record verified versions and sizes |
| Responsive | Small handheld, standard phone, landscape, tablet, desktop/wide, keyboard/touch, safe areas and no overflow or overlapping essential controls |
| Security and resilience | Cross-boundary access denial, malformed/oversize inputs, script injection, unauthorized/revoked destinations, rate-limit behavior, no secret/PII in bundles/logs, no private image publication |
| Production independent operation | App disabled/unavailable, website persists, authorized office receives genuine inquiry, optional adapter enabled/disabled without changing base navigation |
| Operations | Alert and authorized retry/reconciliation, consent takedown, restoration test, deterministic build and deployment rollback/forward fix |

Real integration code can be tested in isolated authorized environments; production has no mock responses or fake transactions. Never run destructive tests against active client records or send unsolicited messages. Live provider proof must be separately authorized. No physical Safari result may be claimed from responsive emulation.

## 12 · Build sequence and dependency diagram

Each phase begins planned. An owner-approved start changes it to in progress. Only evidence and Chris's sign-off mark it accepted. Dependencies are real; if one is missing, report the blocker instead of inventing a production feature. Phase numbers order development, not permission to expose incomplete features publicly.

```mermaid
flowchart TD
    A["0 · Blueprint acceptance"] --> B["1 · Foundation and quality gates"]
    B --> C["2 · Design system / layout / accessible navigation"]
    C --> D["3 · Verified services / company / editorial homepage"]
    D --> E["4 · Anatomy of a Build"]
    E --> F["5 · In the Making / consented portfolio"]
    F --> G["6 · Independent estimate intake"]
    G --> H["7 · Optional Contractor OS integration"]
    H --> I["8 · Hardening / SEO / launch readiness"]
    I --> J["9 · Authorized commissioning / handoff"]
    K["Contractor OS Phase 2: actual intake contract"] -.-> H
    L["Contractor OS Phase 6: verified portal"] -.-> H
    M["Contractor OS Phase 12: approved publication contract"] -.-> H
```

### Phase 0 · Master blueprint — documentation only

**Scope:** establish vision, locked boundaries, page/experience specification, security, integration constraints, dependency map, phase ownership and acceptance gates. Compare against prior design concepts and approved app blueprint. Record uncertainties.

**Acceptance:** Chris reviews and accepts this blueprint or requests revisions. No app code, packages, Git initialization, deploy or fabricated app contract. Phase 0 is not implementation acceptance.

### Phase 1 · Foundation and quality gates

**Scope:** confirm real folder/repo instructions; obtain approval for package manager, runtime/version matrix, React/Vite/TypeScript, route and prerender strategy, lint/typecheck/test tools and deployment boundary. Establish strict toolchain, scripts, deterministic lockfile, clean startup/build, configuration schema, README, root CLAUDE.md instructions and minimal valid shell. Establish asset register, actual build baseline and security review checklist.

**Acceptance:** approved dependencies only; reproducible install, lint, typecheck, relevant tests and production build pass; app can start with no private app integration configuration; route/status behavior proven in chosen runtime. Record baseline sizes and commands. No visible starter template published.

### Phase 2 · Design system, layout and navigation

**Scope:** semantic tokens, typography/licensing, grid, responsive shell, approved eagle treatment, header/footer, menus, core components, accessible interactions, not-found behavior, content architecture. Resolve palette/contrast and actual mobile layouts.

**Acceptance:** desktop/mobile visual review compared to approved concept references; coherent reading order; keyboard menus, focus, reduced motion, no horizontal overflow, real navigation only. Design assets licensed/approved. Verify physical iPhone or flag unverified. No generic contractor template or inert feature controls.

### Phase 3 · Verified public content and editorial home

**Scope:** actual confirmed identity, service taxonomy, route-level service content, about/how-we-work, first/home narrative, primary CTA routes, privacy and contact content as approved. Use real evidence or an honest public-content presentation where project imagery has not been authorized. Do not ship fake project card or production placeholder.

**Acceptance:** all published facts have approved source; real links/direct loads, useful headings, contact options verified; useful public site without 3D; route metadata/structured information reflects actual facts. Incomplete conversion functionality remains unreleased until Phase 6.

### Phase 4 · Anatomy of a Build

**Scope:** approve renderer/package and asset pipeline decisions; design/build plausible architectural specimen, scene state machine, selectable layers, DOM copy, service mapping, responsive camera, controls, graphic alternative, loading/error, resource lifecycle and performance tuning.

**Acceptance:** real interactive geometry not a video; input updates correct layer/copy/service links; interrupt/reset work; mobile scroll remains native; keyboard/reduced-motion/failure states work; profiler confirms resource disposal and idle behavior; actual iPhone and bundle/asset performance results with any exception recorded. Graphics-off route provides equivalent public information.

### Phase 5 · In the Making and portfolio

**Scope:** authorized editorial photography, real case study routes, public media projection and provenance, filters if warranted, before/after controls for real matched pairs, revocation/unpublish procedure. Website-owned published content can operate independent of Contractor OS. Establish controlled publication interface for later adapter without exposing private records.

**Acceptance:** every published project/media has explicit release authority, accurate captions and provenance; no private data; truthful empty state if appropriate; comparison is keyboard/touch usable; actual removal/purge behavior verified in controlled environment. No app publication claimed until Phase 7.

**Photographic exhibition extension (preferred build sequence, v1.0.21):** P0 round-two intake and homepage basement, P1 public-safe catalog and release validation, P2 real exhibition routes and native category navigation, P3 intentional filmstrip, P4 homepage preview, P5 verified transformations where real pairs/releases exist, P6 hardening. See the gallery supplement for exact proposed paths, data/route contracts, mobile interaction and acceptance gates. P0 accepted; P1 implemented; P2 accepted by Chris on 16 December 2026; P3 built, its look superseded by the 3D exhibition wall (Section 1 accepted 17 December 2026; Sections 2-3 acceptance requested). Stop between each P section. Phase 6 independent intake remains separate.

### Phase 6 · Independent inquiry intake

**Scope:** approve real website-operated durable storage, server runtime, validated schema, retention/consent, allowed attachment policy, idempotency, rate limits, receipt, recoverable delivery and real office ownership path. If Supabase is used, approved table-by-table schema, migrations and policy tests before integration. Build production intake without licensed app dependency.

**Acceptance:** validated request durably accepted exactly once per operation, verified office receipt via authorized commissioned route, duplicate/invalid/oversize/retry paths correct, no fake success, private attachments protected and recoverable failure visible. Website works with app wholly absent. No provider messages sent without required authorization. A missing approval/credential or independent receiving path blocks completion.

### Phase 7 · Optional Contractor OS integration

**Scope:** read actual app interfaces and blueprint: Phase 2 CRM intake, Phase 6 portal entry and Phase 12 consent-approved publication; map installed versions. Approve versioned contract and installation/origin/credential config. Implement isolated delivery/content adapters and safe navigation only for real commissioned capabilities. No app repository mutations. Prove disabled and failure modes.

**Acceptance:** authorized real integration route receives one CRM lead per website operation; acknowledge only verified app receipt; delivery retry/reconciliation tested; portal correctly resolves to that installation and app handles identity; public portfolio includes only released projection, revocation verified; unplug/revoke app and independently use website intake/public routes. If any app phase or contract is unavailable, that capability remains blocked or explicitly deferred by Chris; independent site can proceed only with that explicit scope decision.

### Phase 8 · Hardening, SEO, and launch readiness

**Scope:** full release audit: SEO/prerender/direct response status, asset compression, performance on actual target devices, accessibility, form and cross-boundary security, license independence, observability, consent and recovery, deployment configuration, secrets scan, full regression. Resolve verified business facts and actual production domain/canonical origin; document discrepancies.

**Acceptance:** complete verification matrix with actual command outputs, browser/device evidence, performance traces, approved content/licensing, no open release-blocking defects, reviewable operational runbook and release readiness checklist. No claiming live deployment.

### Phase 9 · Authorized commissioning and handoff

**Scope:** only when Chris authorizes, configure approved production website/runtime, domain, environment, production intake receiving path and optional app installation. Confirm private env separation, DNS/HTTPS, routing, privacy/consent, alerts, independent operation, rollback/forward fix and authorized live smoke tests. Chris performs Git/release operations unless explicitly authorized otherwise.

**Acceptance:** record deployment identity, canonical URL, release hash, configuration/contract versions, physical device smoke evidence, actual intake and optional app acknowledgment (authorized), credential ownership/rotation and backup/recovery procedure. Confirm integration can be revoked without disabling site. No claim of production release if authorization or live proof is absent.

## 13 · Phase completion protocol

At start: read this file and repository instructions, actual affected files/versions, approved dependencies and current phase prerequisites. Stop on conflicting instruction, missing technical contract or data approval.

At end, provide this report:

- Phase and status (planned / in progress / blocked / acceptance requested / accepted by Chris).
- Exact full paths of created, changed and deleted files; purpose of each.
- Relevant behavior implemented, preserved behavior and read-back evidence.
- Exact validation commands, exit codes/results, failures and root cause fixes; device and provider environment evidence.
- Blueprint gate-by-gate status, explicit unverified conditions and approved deviations.
- Out-of-scope findings, new dependency/provider/schema changes requested, and any residual risk.
- No Git operations or deployment unless specifically authorized. Stop for Chris; do not start another phase.

For Phase 0 no executable project exists, so lint/typecheck/test/build are not applicable; verify document exists, read-back, structure, scope agreement, phase dependencies and no unintended files. Do not represent document validation as application validation.

## 14 · Decision register and commissioning questions

| ID | Decision / evidence needed | Owner | Due |
| --- | --- | --- | --- |
| D01 | Accepted: master blueprint and final creative combination, 11 December 2026 | Chris | Phase 0 complete |
| D02 | Approved selection and architecture: Node 24 LTS, npm, React/Vite/strict TypeScript, React Router prerendering, ESLint, Vitest, Playwright, independent Vercel deployment and server functions for intake. Exact compatible versions, reproducible install and routing validation remain blocked pending supported runtime and registry access. | Chris / implementation | Phase 1 |
| D03 | Exact approved eagle/logo, font licenses, artwork rights, brand treatments | Chris / client | Phase 2 |
| D04 | Company legal/marketing name, service list, actual service area, phone/email, identity facts, approved copy and any credentials/disclosures | Chris / client | Phase 3 |
| D05 | Renderer/geometry pipeline and actual architectural model scope, performance budget and asset licenses | Chris | Phase 4 |
| D06 | Actual project photos, stories, compare pairs, publication consent, provenance and withdrawal/release procedures | Chris / client | Phase 5 |
| D06a | Osborn in the Making photographic exhibition concept approved; P0 intake and homepage selection authorized. Chris approved P1 standalone gallery publication scope and the /work + /work/gallery/<service> contract. P1 catalog built; Chris authorized P2 activation on 16 December 2026; never bypass case-study release requirements. | Chris | P2 |
| D07 | Independent intake backend/store/delivery, designated office recipient, security/retention, privacy notice, contact expectations and permitted attachment policy | Chris / client | Phase 6 |
| D08 | Verified app repository/installation, actual versioned API/auth/idempotency contracts and portal origin; public publication/revocation contract; availability and licensing policy | Chris | Phase 7 |
| D09 | Domain, canonical host, analytics/consent choice, monitoring/alert recipient, SEO and release exception review | Chris / client | Phase 8 |
| D10 | Production deployment authorization, credentials, live smoke authorization, rollback/recovery ownership | Chris | Phase 9 |

Do not fill gaps with fabricated Osborn company facts. A missing fact blocks the specific published claim; a missing integration contract blocks that integration. Resolve routine implementation choices within an approved phase; new dependencies, architecture, scope, credentials, licensing or irreversible release decisions require Chris.

## 15 · Build status

| Phase | Status | Evidence |
| --- | --- | --- |
| 0 · Master blueprint | Accepted by Chris (2026-12-11) | This document; no app implementation |
| 1 · Foundation | Accepted by Chris (2026-12-11) — all gates passed incl. Vercel (osborn-site-sigma.vercel.app) and physical iPhone Safari | Exact toolchain resolved (Node 24.24.0, npm 11.21.3, React 19.3.1, React Router 8.5.4, Vite 8.4.2, TypeScript 6.0.3); lint, typecheck, unit, build-output and Playwright (Chris, Windows) pass. See docs/PHASE-01-FOUNDATION.md. |
| 2 · Design system | Accepted by Chris (2026-12-14); visual, Vercel and physical iPhone checks passed (Chris, 16 December 2026) | Osborn Grey tokens and materials, self-hosted fonts, logo recolours, site shell, phone menu (review build); fresh code review: 12 findings, all fixed; unit 72/72, build-output 9/9, Playwright 73 passed / 9 skipped (Chris, Windows, 2026-12-14). See docs/PHASE-02-DESIGN-SYSTEM.md. |
| 3 · Public content | Accepted by Chris (2026-12-15) — Playwright green, physical iPhone Safari passed (Call opens the dialler) | John Osborn's confirmed facts (`app/content/company.ts`, docs/CONTENT-SOURCES.md); editorial home, Services, About, Privacy, Accessibility; phone Call link; home JSON-LD; every page noindex until Phase 8. See docs/PHASE-03-PUBLIC-CONTENT.md. |
| 4 · Anatomy of a Build | Accepted by Chris (2026-12-16) — Playwright green after review fixes; Vercel and physical iPhone Safari passed ("works perfectly on both desktop and mobile") | Live three.js house (0.187.0) built from the ground up as the visitor scrolls, stage buttons, systems cutaway, dusk finish; lazy 3D chunk 138.37 KiB gzip (budget 250); stills and blueprint drawing fallbacks; four services added (17); fresh code review: 13 findings, all fixed; unit 185/185, build-output 17/17. Recorded exception: iPhone smoothness judged by eye. See docs/PHASE-04-ANATOMY-OF-A-BUILD.md. |
| 5 · Portfolio | Accepted by Chris (2026-12-16) — Playwright green after review fixes; Vercel and physical iPhone Safari passed ("it all passes") | "Image coming soon" image slots (the only placeholder; John's portrait on About); project list with build-time checks and private release IDs; /work, a page per project, before/after slider and home chapter, published only once a real project exists; review page /review/work; fresh code review: 17 findings, all fixed; unit 242/242, build-output 19/19. See docs/PHASE-05-IN-THE-MAKING.md. |
| 2-5 visual refinement | All four sections accepted by Chris (16 December 2026) | Built, Not Decorated concept and four implemented sections; see docs/superpowers/specs/2026-12-16-built-not-decorated-design.md and docs/superpowers/plans/2026-12-16-built-not-decorated.md. Section 4 local gates pass (unit 298/298, build-output 21/21, full Chromium/WebKit 242 passed/16 existing environment-specific skips, zero failures); see docs/BUILT-NOT-DECORATED-SECTION-04.md and earlier handoffs. The three image slots have since been filled by separately authorized photos. Physical iPhone, live Vercel and formal review checks passed (Chris, 16 December 2026); existing phase acceptances preserved. |
| Opening color amendment | Accepted by Chris (16 December 2026); physical iPhone and live Vercel passed | Chris approved isolated full-dusk model render and 560 KiB homepage initial-media budget. 299 unit, 21 build-output, 90 browser passes/4 existing skips, no failures. 526.94 KiB worst-case initial media. See docs/BUILT-NOT-DECORATED-OPENING-COLOR.md. No live 3D, deployment, or intake change. |
| Anatomy reading amendment | Accepted by Chris (16 December 2026); physical iPhone and live Vercel passed | Seven expanded chapters, content-sized desktop chapters and bottom-pinned narrow stage. 302 unit, 21 build-output, 102 browser passes/4 existing skips; see docs/ANATOMY-READING-REFINEMENT.md. No alteration to model geometry, lighting, assets, portfolio releases, independent intake or deployment. Physical iPhone and live Vercel passed (Chris, 16 December 2026). |
| Homepage photo amendment | Accepted by Chris (16 December 2026); physical iPhone and live Vercel passed | Two approved homepage-only responsive photographs; basement waiting. Local gates pass (306 unit, 22 build-output, 46 targeted Chromium/WebKit browser tests). Existing project release checks, renderer, Phase 6 and deployment unchanged. Physical iPhone and live Vercel passed (Chris, 16 December 2026). See docs/HOMEPAGE-EXHIBIT-PHOTOS.md. |
| Photographic exhibition P0 | Accepted and committed by Chris (16 December 2026) | Second archive verified; 115 distinct private originals from 119 entries; three genuine homepage exhibits, approved 300 KiB deferred allowance. Local gates passed: 306 unit, 22 build-output, 46 targeted browser tests. Physical iPhone and live Vercel passed (Chris, 16 December 2026). Approved exhibition concept and proposed P1-P6 contract: docs/OSBORN-IN-THE-MAKING-GALLERY.md. Gallery routes remain unpublished. See docs/ROUND-TWO-PHOTO-INTAKE.md. |
| Photographic exhibition P1 | Implemented; carried into P2 by Chris's go-ahead (16 December 2026) | 13 genuine photos / 39 WebP derivatives, staged outside public/. Build-only exact SHA-256 release and metadata/dimension/byte checks; reserved gallery slug, no project records or links. Local gates: 318 unit, 23 build-output and 18 targeted browser cases (desktop Chromium and mobile WebKit, clean rerun with local server); physical iPhone and live Vercel passed (Chris, 16 December 2026). See docs/EXHIBITION-P1-CATALOG.md. The staging folder was replaced by activation in P2. |
| Photographic exhibition P2 | Accepted by Chris (16 December 2026) — Playwright clean; desktop and mobile review passed, including the live Vercel deployment | Committed gallery (commit c8d76e7): /work and /work/gallery/kitchens, bathrooms and basements prerendered; 39 derivatives in public/work/gallery/, checked by config/check-exhibition-photos.ts. Section 1 gate fixes (lint, route test, surface tokens in PhotoExhibition): npm run verify passes, 321 unit and 25 build-output (1 conditional skip, no portfolio-free case). Section 3: P2 gate review; aria-current page/true; 44px back link; Anatomy-style current marker (no inverted text pairing) and muted-on-recess contrast test; gallery copy moved to app/content/work.ts; duplicate service line removed on category pages; withdrawal steps name the description and route slugs; tests/e2e/exhibition.spec.ts replaces the P1-only spec. Independent code review: 0 critical, 0 important, 7 minor, all fixed. Chris's first run of the new spec found the no-JS test failing on Chromium only (scripts blocked as "csp" were counted as failed requests); tests/e2e/fixtures.ts now ignores just that expected refusal when a test turns scripts off. Chris then reported Playwright clean and accepted P2 after reviewing desktop and mobile on the live Vercel deployment. |
| Photographic exhibition P3 (filmstrip) | Built; Chris's browser runs green (16 December 2026); look superseded by the 3D wall (17 December 2026) | Interactive viewer: Previous/Next, `?photo=` with replace, decode-then-swap, Try again; independent review findings all fixed. Chris rejected the plain look and asked for award-level 3D, layers and motion; the viewer stays as the no-3D baseline. See docs/superpowers/specs/2026-12-16-p3-interactive-filmstrip-design.md. |
| 3D exhibition wall | Section 1 accepted by Chris (17 December 2026); Sections 2-3 acceptance requested | All of John's photos: 102 in four collections (Kitchens 43, Bathrooms 33, Basements 25, Other work 1; 8 repeats left out; the two brick ranch exteriors removed as not Osborn's work), one re-runnable export, collections not tied to services. The three.js wall on /work and /work/gallery/<collection> (frame shader in palette tokens, streamed textures, draw on demand, keyboard list and caption card, Wall/Filmstrip), the viewer as fallback. Independent review: 0 critical, 7 important, 13 minor, all fixed with tests. Local gates: npm run verify (351 unit, 25 build-output + 1 conditional skip); Claude's desktop Chromium e2e full suite 157 passed, 3 phone-only skips, 0 failed (wall spec 19). Chris's full Playwright suite (incl. mobile WebKit), desktop/phone look and Vercel outstanding. See docs/superpowers/specs/2026-12-17-exhibition-wall-design.md and docs/superpowers/plans/2026-12-17-exhibition-wall.md. |
| The Detail Room Services, Section 1 | Implemented; authorized proceeding to Section 2 (17 December 2026) | Granite editorial opening; five real division links; all 17 verified service sections and existing fragment destinations intact; native no-script schedule. Local gates: 356 unit, 26 build-output + 1 existing conditional skip, 159 targeted Chromium/WebKit passed + 1 existing keyboard skip. Services initial JS 120.83 KiB gzip, media 491.76 KiB; no initial renderer. Physical iPhone, Vercel and Chris review outstanding. See docs/DETAIL-ROOM-SECTION-01.md, docs/superpowers/specs/2026-12-17-detail-room-design.md and docs/superpowers/plans/2026-12-17-detail-room.md. Section 2A authorized; interactive integration not authorized. |
| The Detail Room Services, Section 2A | Visual direction accepted; Section 2B authorized (17 December 2026) | Three original isometric assemblies and callouts for bathrooms, kitchens and basements. Local review build /review/detail-room only, visible-part validation, responsive layout and accessible static text. Local gates: 360 unit, 26 build-output + 1 existing conditional skip, 10 review browser passes, 101 production schedule/routing passes + 1 existing keyboard skip; production review URL returns 404. Physical iPhone/formal review outstanding. No public specimen route or production geometry; no new media, WebGL renderer, dependencies, service facts or intake changes. Section 2B authorized; Section 3 awaits approval. See docs/DETAIL-ROOM-SECTION-02A.md. |
| The Detail Room Services, Section 2B | Authorized proceeding to Section 3 (17 December 2026) | All 17 original models in review-only catalog with 68 anchored callouts, including sloped roofs and cutaways; all canonical service fragments intact. Requested homepage and Services introductions rewritten with Carlisle, PA, and the surrounding areas, without staffing details; exact verified radius and intake unchanged. Local gates: 362 unit, 26 build-output + 1 existing conditional skip, 10 review browser passes, 133 targeted production browser passes + 1 existing keyboard skip. Production review URL returns 404. Physical iPhone, formal accessibility, full Playwright and Vercel checks outstanding. No public specimen integration in 2B, new dependencies, asset or deployment. See docs/DETAIL-ROOM-SECTION-02B.md. |
| The Detail Room Services, Section 3 | Implemented; acceptance requested (17 December 2026) | Public /services uses native fragment selection, 17 original models with one mounted board, 68 explanations in static HTML, desktop active-division rail and mobile inline panel. CSS :target fixes WebKit anchor timing; Router history and no-script reading proven. Local gates: 366 unit, 26 build-output + 1 existing conditional skip, 185 targeted production browser passes + 1 existing keyboard skip, 10 review browser passes. Services 133.01 KiB initial JS gzip, 491.76 KiB media, 151,983 bytes raw HTML with one board; no initial 3D renderer. Production review URL 404. No new dependencies/media, service claims, other routes, deployment or Phase 6 changes. Physical iPhone/formal review, full Playwright and Vercel outstanding. Section 4 paused by Chris on 18 December 2026. See docs/DETAIL-ROOM-SECTION-03.md. |
| Gallery full-photo correction | Implemented; acceptance requested (18 December 2026) | Visible Close photograph and Escape in an in-page modal for the wall and filmstrip, preserving selection, focus, and native fallback; see docs/GALLERY-FULL-PHOTO-CORRECTION.md. Section 4 remains paused. No deployment. |
| Gallery hover regression correction | Implemented; acceptance requested (18 December 2026) | Actual render settlement signal; corrected hover test waits for settlement and targets a real photo. Original pixel equality retained and nearby change required in Wall and Filmstrip. Local gates: 366 unit, 26 build-output passed and 1 existing conditional skip, 93 gallery browser passes and 29 existing device-specific skips (zero failures). See docs/GALLERY-HOVER-CORRECTION.md. Section 4 remains paused. |
| 6 - Website intake | Authorized (Chris, 16 December 2026); independent workstream | Approved Phase 6 design and plan in docs/superpowers. No intake acceptance claimed by the visual refinement. |
| 7 · Contractor OS integration | Planned | None |
| 8 · Hardening | Launch part built; acceptance requested (21 December 2026) | Pages opened to search, canonical links, sitemap.xml, robots.txt, `.vercel.app` kept out of search. Local gates: npm run verify (369 unit, 28 build-output + 1 existing conditional skip). Security headers, social share image, formal accessibility and performance checks outstanding. See docs/PHASE-08-LAUNCH.md. |
| 9 · Commissioning | Planned | None |

## 16 · Amendment history

| Date | Revision | Decision |
| --- | --- | --- |
| 2026-12-11 | v1.0 proposed | Establishes merged concept, public React/Vite website, separate Contractor OS license boundary, proposed production architecture, ten gated phases and decisions for Chris's review. |
| 2026-12-11 | v1.0 accepted; D02 selection approved | Chris accepted Phase 0 and authorized Phase 1, approved foundation package selection and separate Vercel architecture. Record exact runtime/network blockers and resume Phase 1 when verified installation is possible. |
| 2026-12-11 | v1.0.1 housekeeping | Repository instructions moved from AGENTS.md to CLAUDE.md (build continues with Claude); workspace path corrected to OSBORN-RENOVATIONS-SITE. No scope change. |
| 2026-12-11 | v1.0.2 Phase 1 implementation | Blockers resolved (Node 24.24.0 via nvm-windows; registry reachable). TypeScript pinned to 6.0.3 for typescript-eslint compatibility. Home shows the company name only; all pages noindexed until Phase 3; Firefox coverage moved to Phase 8 (Chris). No scope change. |
| 2026-12-11 | v1.0.3 Phase 1 accepted | Chris accepted Phase 1 after the Vercel check (osborn-site-sigma.vercel.app) and physical iPhone Safari passed, and authorized Phase 2. |
| 2026-12-13 | v1.0.4 No intro | Chris cancelled the proposed eagle introduction: no intro or loading preview before the site; the no-waiting rule stands. |
| 2026-12-14 | v1.0.5 Phase 2 palette | §06.1 palette replaced by the Osborn Grey palette Chris approved on 11 December 2026 (adds granite and pewter; new values). Phase 2 implemented; acceptance pending. |
| 2026-12-14 | v1.0.6 Phase 2 accepted | Chris accepted Phase 2 (design system, layout and navigation). Phase 3 awaits his go-ahead. |
| 2026-12-15 | v1.0.7 Phase 3 content decisions | Chris authorized Phase 3 with John Osborn's answers (D04 resolved for Phase 3). Every page stays noindex until the real domain is live in Phase 8 (replaces opening home in Phase 3). No analytics. One Services page now; individual service pages in Phase 5 with John's photos. John gave standing approval to Chris's wording, so there is no separate approval gate. Phone Call link in the header on phones. |
| 2026-12-15 | v1.0.8 Phase 3 accepted | Chris accepted Phase 3 (verified public content and editorial home) after a green Playwright run and his physical iPhone check. Phase 4 awaits his go-ahead. |
| 2026-12-16 | v1.0.9 Phase 4 implemented | Chris authorized Phase 4 on 15 December 2026: a new house built from the ground up in full colour, scrolling builds it with stage buttons (option C), systems through a cutaway; renderer three.js 0.187.0 approved (§05.3: no model files; lazy chunk ≤ 250 KiB gzip). §05.1 amended for Phase 4 (stages by scroll and buttons, no separate reset, all systems together, states stills/loading/live). New homes, Plumbing, Electrical, and Heating and air added as services. §11.1 exception: physical iPhone smoothness judged by eye, no frame-time numbers; desktop Chromium frame time recorded each e2e run and judged only on a hardware GPU. Acceptance requested. |
| 2026-12-16 | v1.0.10 Phase 4 accepted | Chris accepted Phase 4 (Anatomy of a Build) after a green Playwright run, the Vercel check and his physical iPhone check (smoothness by eye). Phase 5 awaits his go-ahead. |
| 2026-12-16 | v1.0.11 Phase 5 implemented | Chris authorized Phase 5 on 16 December 2026: "Image coming soon" in an image slot is the only placeholder allowed, now and in future (text never); no invented projects; the portfolio is built now and publishes with the first real project. Release and consent kept as private IDs read only by the build; the build refuses unpublishable project data or photos. Fresh code review: 17 findings, all fixed. Acceptance requested. |
| 2026-12-16 | v1.0.12 Phase 5 accepted | Chris accepted Phase 5 (In the Making and portfolio) after a green Playwright run, the Vercel check and his physical iPhone check. Phase 6 awaits his go-ahead. |
| 2026-12-16 | v1.0.13 Built, Not Decorated | Chris approved the design concept and authorized Section 1 (3D-to-service-explorer transition). Preserve the accepted Anatomy, verified service facts, portfolio consent gates and Phase 6 intake. All other visual sections require individual acceptance. |
| 2026-12-16 | v1.0.14 Built, Not Decorated Section 2 | Chris authorized Section 2 (editorial lead-service exhibits) after Section 1, and explicitly approved building it with the three existing-style "Image coming soon" slots. Only explicitly selected, released project gallery photos may fill them. No new claims, renderer, packages or intake changes. Acceptance requested; later sections not authorized. |
| 2026-12-16 | v1.0.15 Built, Not Decorated Section 3 | Chris authorized Section 3 after Section 2. Connected five verified process stages and the graphite owner/contact closing; preserved verified copy, real routes, released-photo gates and existing 3D/intake. Local gates pass; acceptance requested. Section 4 not authorized. |
| 2026-12-16 | v1.0.16 Built, Not Decorated Section 4 | Chris accepted Section 3 and authorized Section 4: model-derived disclosed static architectural opening, real Anatomy link and cross-route graphite contact closings. Existing 3D, business copy, photo release policy, 17 verified services and independent intake unchanged. Local gates pass; Section 4 acceptance requested. Physical iPhone and Vercel refinement checks not reported; no deployment authorized. |
| 2026-12-16 | v1.0.17 Built, Not Decorated accepted | Chris accepted Section 4, closing the four-section visual refinement. Existing local verification recorded; physical iPhone Safari, Vercel refinement preview, formal accessibility review and released photography outstanding. No new phase, intake acceptance or deployment authorized. Documentation only. |
| 2026-12-16 | v1.0.18 Opening color amendment | Chris approved replacing only the grey opening specimen with the actual completed Anatomy model in full dusk color, isolated without landscaping, lit windows and porch light. Homepage media limit 560 KiB including the largest image variant; original 500 KiB base and JS/3D limits unchanged. Local gates passed: 299 unit, 21 build-output, 90 browser passes/4 existing skips; actual conservative initial media 526.94 KiB. See docs/BUILT-NOT-DECORATED-OPENING-COLOR.md. No live renderer change or deployment authorized. Acceptance requested. |
| 2026-12-16 | v1.0.19 Anatomy reading amendment | Chris authorized richer homepage Anatomy copy, removal of full-viewport chapter spacing, and reading above a bottom-pinned mobile model. Measured reading-pane progress and stage jumps; compact label layout and separate controls at small widths. See docs/ANATOMY-READING-REFINEMENT.md. No new services, assets, packages, renderer changes or deployment authorized. Acceptance requested. |
| 2026-12-16 | v1.0.20 Homepage photography amendment | Chris confirmed the supplied images were cleared by their owner for public and private use and authorized the kitchen and bathroom homepage exhibits. Separate release-checked derivatives, truthful captions, privacy review, lazy loading, unchanged initial-media budgets and project release gates. Basement awaiting reviewed image. No new dependencies or deployment authorized. |
| 2026-12-16 | v1.0.21 Photographic exhibition P0 | Chris approved the Osborn in the Making photographic exhibition direction, the locally supplied round-two archive, basement selection and 300 KiB deferred exhibit budget. Three homepage exhibits now use actual authorized derivatives. Canonical detailed design and proposed implementation gates in docs/OSBORN-IN-THE-MAKING-GALLERY.md; P1 begins only with Chris approval of gallery-specific scope/routing. No case-study publication, new dependency, intake, 3D, initial-budget or deployment change. |
| 2026-12-16 | v1.0.22 Photographic exhibition P1 | Chris accepted P0 and approved standalone photo scope and /work with /work/gallery/<service> collections, separating case studies. 13 curated photos with staged exact responsive assets and fail-closed checks. No gallery route or image exposed in production until separately authorized P2. Existing performance budgets, homepage, 3D, intake and dependencies unchanged. |
| 2026-12-16 | v1.0.23 Amendments accepted; gallery P2 authorized | Chris accepted the opening color still, the Anatomy reading amendment and the homepage photography. He authorized P2 and directed building on the committed gallery (commit c8d76e7) rather than rolling back to P1 staging. Section 1 fixed the failing gates without changing the page's appearance. No deployment authorized. |
| 2026-12-16 | v1.0.24 Gallery P2 review | Section 3 checked the committed gallery against the P2 gates, replaced the P1-only browser spec with real P2 route, photo, no-JS, 404 and request checks, and fixed all seven independent review findings (the selected collection link now uses the existing Anatomy current marker). P2 acceptance requested. No deployment authorized. |
| 2026-12-16 | v1.0.25 Gallery P2 accepted | Chris accepted P2 after a clean Playwright run (with the no-JS fixture fix) and his desktop and mobile review of the gallery, including the live Vercel deployment. P3 (interactive filmstrip) is next. |
| 2026-12-16 | v1.0.26 All checks passed | Chris confirmed that every check to date has passed, including physical iPhone Safari, the live Vercel deployment and the review checks previously recorded as outstanding for Phase 2, the Built, Not Decorated refinement, its three amendments and gallery P0-P2. The project is in a green state. Records updated; no code change. |
| 2026-12-16 | v1.0.27 Gallery P3 filmstrip | The interactive viewer (Previous/Next, `?photo=`, decode-then-swap, Try again) was built and reviewed, every finding fixed, and Chris's browser runs went green. He then rejected the plain look as not current award-level design. |
| 2026-12-17 | v1.0.28 3D exhibition wall, Section 1 | Chris approved the wall direction from the prototype (framed photos on graphite), asked for all of John's photos, a fourth collection (Other work), no per-photo privacy review (John's handover is the permission) and photos shown at true size when the original is small. Collections are no longer tied to services. 102 photos; 8 repeats left out; the two brick ranch exteriors removed as not Osborn's work. Gallery page weight counts fonts, textures and the featured photo; thumbnails load lazily. Accepted by Chris. |
| 2026-12-17 | v1.0.29 3D exhibition wall, Sections 2-3 | The three.js wall, its fallback rules, keyboard path and e2e; three.js may also load through app/gallery/load.ts (never in a first download). Built while Chris was away; independent review findings fixed. Acceptance requested; no deployment authorized. |
| 2026-12-17 | v1.0.30 The Detail Room, Section 1 | Chris approved the Services specification-book concept and authorized starting it. New opening and five divisions on the existing Services route, preserving 17 verified services and fragment destinations. Local gates pass; acceptance requested (docs/DETAIL-ROOM-SECTION-01.md). Existing imagery, 3D, intake, package and release contracts unchanged. Subsequent sections require separate authorization. |
| 2026-12-17 | v1.0.31 The Detail Room, Section 2A | Chris said go following Section 1, authorizing the next specimen section without confirming external checks. Three original dimensionless Transform specimens in an isolated review build. Correctly anchored callouts; no project-photo claims, public route, package or existing WebGL renderer change. Stop for visual approval before remaining fourteen; no public integration or deployment authorized. |
| 2026-12-17 | v1.0.32 The Detail Room, Section 2B and introductory copy | Chris approved direction and authorized remaining 14 specimens and requested new home/Services opening copy, oriented to Carlisle, PA, and the surrounding areas without staffing arrangements. 17 service-specific review-only illustrations, 68 anchored callouts; new public wording and Services metadata have no new company claims or service-area boundary change. Local gates passed, acceptance requested. Section 3 requires separate authorization; no deployment. |
| 2026-12-17 | v1.0.33 The Detail Room, Section 3 | Chris authorized continuing after Section 2B. Existing Services route integrates all 17 original specimens via native fragments, one rendered board at any time, 68 static explanations, desktop rail and mobile inline layout. No additional routes, facts, dependencies, media or renderer; initial budgets pass. CSS native target before scroll fixes WebKit navigation. Local gates passed and acceptance requested; full Playwright, physical iPhone, formal review and Vercel outstanding. Section 4 requires separate authorization; no release. |
| 2026-12-18 | v1.0.34 Gallery full-photo correction | Chris paused Detail Room Section 4 to fix the inability to exit a full photograph. Native dialog for normal clicks, with explicit close and Escape; unchanged native fallback, existing released largest derivative and selection. No asset, dependency or release change. Acceptance requested. |
| 2026-12-18 | v1.0.35 Gallery hover regression correction | Chris authorized resolving the separate Filmstrip hover finding. Fixed sampling of an unfinished mode transition and the missed Wall hover by exposing actual render settlement and aiming at a real photo. No change to transition, assets, packages or deployment. Section 4 remains paused. |
| 2026-12-21 | v1.0.36 Launch: open to search | Chris directed that johnosbornrenovations.com go live today. www.johnosbornrenovations.com is the canonical host (D09). Every page except the 404 opened to search with a canonical link; sitemap and robots.txt generated at build; Vercel addresses kept out of search. The Phase 6 form stays unpublished. No package, asset, wording or intake change. |
| 2026-12-24 | v1.0.37 Color eagle and photo round three | Chris supplied the client's color eagle to replace the one-color version in the wordmarks, favicon and home-screen icon (lettering unchanged), and a third set of photos: 35 added to the gallery, now 137 (Kitchens 50, Bathrooms 53, Basements 25, Other work 9). Five older rooms held until Chris confirms whether they are before photos. No route, package, layout or intake change. |
| 2026-12-24 | v1.0.38 Portrait, homepage kitchen, blueprint color | At Chris's request: John's portrait on About with a plain gray backdrop in place of his living room; the homepage kitchen exhibit replaced with photo G06; the two drawings in the home page's service explorer shown as blue blueprint sheets with pale lines (two new tokens, limited to those drawings). No package, route or wording change beyond the photo captions. |
| 2026-12-24 | v1.0.39 Promise color and Area line | At Chris's request: John's promise at the foot of the home page in new-lumber yellow (one token, that quote only), and the contact block's Area line as "Carlisle, PA and surrounding areas". The verified service radius, structured data and 3D house are unchanged. |
| 2026-12-24 | v1.0.40 Sawdust behind the Anatomy chapters | At Chris's request, from his Canva picture: a sawdust layer behind each of the seven homepage chapters, each clipped to its own chapter. Two lazy decorative pictures (180 KiB cap together, separate from the unchanged first-visit budgets). No wording, model, stage or route change. |
| 2026-12-24 | v1.0.41 New-lumber color extended | At Chris's request: the home page headline, the borders of the Anatomy chapters' service links, and the page links in the header, phone menu and footer use the new-lumber color of John's promise. Color only; no wording, layout or route change. |
| 2026-12-24 | v1.0.42 A color for every trade | At Chris's request, chosen from three mockups: each of the five service divisions on the Services page has its own color on its plate, heading band, service names and drawing. Color and heading bands only; no wording, service, anchor or route change. |
| 2026-12-25 | v1.0.43 Home in the header | At Chris's request: "Home" is the first item in the header and phone menu, because not every visitor knows the logo leads home. The logo link and the footer are unchanged. |

**End of canonical blueprint. No implementation beyond the authorized phase.**

