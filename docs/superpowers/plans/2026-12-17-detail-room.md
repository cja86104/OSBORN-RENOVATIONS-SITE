# The Detail Room — implementation plan

Authority: `OSBORN-WEBSITE-BLUEPRINT.md` and `docs/superpowers/specs/2026-12-17-detail-room-design.md`. Chris authorized beginning the Services redesign on 17 December 2026. This sequence is the implementation breakdown of the recovered concept, not a claim that the earlier complete brief was retrieved verbatim. Stop after every named section.

## Section 1 — Opening and service schedule (authorized)

1. Pin the opening, semantic hierarchy and existing fragment IDs in tests. Add the explicit five-division map and validate complete, unique coverage of the actual services; reject unknown, omitted or repeated slugs.
2. Replace the flat service presentation with the granite editorial opening and functional material index, then a responsive grouped schedule. Preserve the original titles, summaries, contact, public route and metadata. No inert specimen controls or waiting slots.
3. Regenerate CSS declarations, review source/readback, run `npm run verify` and impacted browser tests (`detail-room`, `routing`, `service-explorer`, `service-exhibits`, gallery-to-service links). Inspect the viewport layout at desktop and phone sizes. Record actual results and stop for Chris.

## Section 2 - Service-specific architectural specimens (authorized to begin, 17 December 2026)

Develop the visual vocabulary and distinctive, accurate specimen/callout content for each approved service, using the canonical grouping and verified scopes. Review the visual direction before expanding to all 17. Illustrations are not project photos or build specifications. Do not ship unimplemented entries or placeholders.

**Section 2A - Transform direction review:** Chris said "go" following the Section 1 handoff, permitting this next section; this does not confirm external Section 1 acceptance gates. Author three complete specimens for the lead services (bathrooms, kitchens, basements), use a reusable deterministic projection and an isolated local-only review route. Validate geometry and visible anchors, mobile layout, no-script reading, and production exclusion. Stop for Chris to approve the visual language.

**Section 2B - Remaining specimens (authorized 17 December 2026 after Chris approved the direction):** Author the remaining fourteen unique service assemblies using the approved direction; verify complete 17-service coverage and review each model/callout. No public integration until Section 3 is authorized. Chris also requested fresh homepage and Services opening copy, describing Carlisle, PA, and the surrounding areas without staffing details. Keep the exact verified radius, intake, structured data, and all unrelated copy/layout intact; align the Services metadata with the new public wording. See docs/DETAIL-ROOM-SECTION-02B.md.

## Section 3 — Interactive specification book (proposed; not authorized yet)

Connect the specimen, service list, division navigation and verified details to one selection; ensure native direct links and back/forward resolve the correct service. Desktop uses a composed specification panel, mobile expands inline. Deliberate interruptible motion only; keyboard and no-script equivalence. Do not alter existing homepage/gallery architecture.

## Section 4 — Release review (proposed; not authorized yet)

Check all services and their links, illustrations, facts, accessibility, no-script, responsive and performance constraints. Run full local gates and browser regression; Chris reviews physical iPhone Safari and Vercel. No Git mutations or deployment by the builder.
