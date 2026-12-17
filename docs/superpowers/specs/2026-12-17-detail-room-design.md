# The Detail Room — Services design

**Direction accepted by Chris, 17 December 2026; implementation start authorized 17 December 2026.** This supplement records the recovered approved concept and the implementation decisions for the first section. The full earlier chat brief was not available; subsequent sections require Chris's separate go-ahead.

The Services route is an architectural specification book, distinct from the homepage's live house and the gallery's photography wall. Its opening reads “Every part. Every trade. Built with purpose.” on Osborn Grey materials. A five-division index leads into a service schedule; ultimately the selected service reveals a specific architectural specimen, plain-language callouts and the existing verified description. Nothing begins moving without a visitor action. The mobile presentation expands the selected service inline, not a tiny desktop canvas.

## Service divisions

The source of names, scope and existing fragment identifiers remains `app/content/services.ts`. The following presentation groups cover the complete catalog, without manufacturing services or modifying URLs:

| Division | Existing service slugs |
| --- | --- |
| Transform | bathrooms, kitchens, basements |
| Build | new-homes, additions |
| Protect | roofing, siding, windows-and-doors, decks-and-porches |
| Power & Connect | plumbing, electrical, heating-and-air |
| Finish & Restore | flooring, drywall-and-painting, carpentry-and-trim, repairs-and-service-calls, storm-damage-repairs |

The three lead services retain John's existing order. Grouping is editorial, not a claim of a new trade offering. Keep `/services#<existing-slug>` as the stable public destination; divisions have additional native `#division-<id>` anchors. All verified descriptions are available in the prerendered HTML with scripts off; the phone/email contact remains real. No new service-detail routes in this section.

## Visual and interaction boundaries

- Granite opening with a large editorial statement and five navigable, stacked material plates; their service counts come from the catalog. Paper/concrete schedule below, graphite contact closing. No new photography, invented Osborn project, brand colours, or media transfer for the opening.
- Later service specimens should explain the selected subject (e.g. cabinetry assembly, bathroom fixtures, basement layers, roofing layers, plumbing/electrical/HVAC, flooring and joinery), clearly labelled as illustrations, not actual Osborn jobs or construction instructions. Their service-specific geometry/callouts and selection behavior are separate approval sections, not represented by empty specimen slots now.
- No new package, WebGL, autoplay, scroll hijacking, or hover-only operation. Enhanced selection must preserve the native document and direct-link behavior, including browser back/forward, keyboard, reduced motion and no-script access. On mobile the reading and illustration are inline. Preserve the existing 500 KiB general media and 200 KiB gzip initial JS budgets.
- Any real photography used later must come from the correctly authorized collection or project release, not generated work or a homepage-only release. Existing homepage, Anatomy, exhibition, project releases, navigation and independent intake stay separate.

## Section 1 acceptance

All 17 verified services appear exactly once under their correct divisions; all old anchors and the five new anchors work directly, by navigation and without JS. One h1, clear division and service heading levels, minimum 44 px index targets, visible focus, responsive 320/390/768/1280 widths, unchanged metadata and contact; full repository local gates, targeted Chromium/WebKit, separate physical iPhone and Vercel review by Chris. No new dependency, asset or deployment.

## Section 2A direction review (17 December 2026)

Chris authorized starting the specimens after the Section 1 handoff. The first approval slice is the three actual lead services, not seventeen empty model slots. Use original dimensionless isometric box geometry: bathroom shower, vanity, tub and tile floor; kitchen cabinets, backsplash, worktop, fixtures and staggered flooring; basement cutaway with exposed framing, insulation, finished wall/trim and floor. No photos, generative project imagery, drawings with construction dimensions, new package, canvas, WebGL, or animation. Every visible leader terminates at the actual visible assembly face; a pure projection rejects a missing, repeated, invalid or concealed callout (translucent glazing is permitted). The numbered schematic and matching text list render in HTML without scripting, and every board states "Illustration, not an Osborn project · Schematic, not to scale". Graphite material/shading from the Osborn Grey palette only; text still inherits established surface tokens. Desktop pairs the board and explanations; narrow phones stack the board above the explanations. Actual service summaries remain unchanged.

The completed specimens are only in the local review build at /review/detail-room, never in production or public navigation; the production output gate checks route, title and geometry exclusion. Chris reviews the style before Section 2B; the public schedule remains Section 1, with all existing fragments, and no Section 3 selection is implemented.

## Section 2B - Complete catalog and introduction refinement (17 December 2026)

Chris approved the visual direction and authorized the other fourteen specimens. Build, Protect, Power & Connect and Finish & Restore each have original service-specific dimensionless cutaways with four part-specific callouts per service. Sloped boxes extend the existing deterministic projection to roof planes; all 17 are resolved against the canonical divisions and every anchor remains subject to visibility checks. The review page presents the complete catalog in division order with native navigation and static reading, without a renderer, new package or media asset. The all-specimen review HTML is deliberately local-only; Section 3 must preserve the existing initial-download budgets rather than sending every rendered face tree. Production selection and interaction await separate approval.

Chris separately requested new opening paragraphs on both home and Services, using Carlisle, PA, and the surrounding areas, and removing staffing details from the introductions. This is public wording, not a change to the verified radius or intake; the Services meta description uses the same area phrase. All service scopes, existing anatomy/gallery assets and public routes remain intact.

## Section 3 - Public interactive specification book (17 December 2026)

Chris authorized continuing after the Section 2B handoff; this does not confirm external device or release gates. The existing /services route now uses the canonical catalog, retaining the granite opening, five native division destinations, seventeen native service fragments, all original descriptions and graphite real contact block. Empty or unrelated fragments default to the first verified service; a division fragment opens its first service. The actual URL hash owns selection, with browser history and React Router navigation handled together. Concrete/paper sections keep their material system; the selected service has a visible border and pin, and exposes its current/expanded status to assistive technology. The selected panel starts beside its own row in the active division's service schedule on desktop, so a direct link to a later service opens with the board in the viewport, and immediately below its article on phones. One board is mounted, no timers, animation queue, graphics engine or per-selection network fetch. Native CSS :target changes panel visibility/layout before the browser scrolls, resolving WebKit's old-layout jump; a stale target from Router pushState defers to actual hash-derived attributes.

The initial response includes the lead bathroom's complete drawing and every service summary plus all 68 explanatory callouts as static HTML. The other drawings are projected only on selection from the compact Services-route module; they are not a set of initial rendered face trees. With scripts off, native fragment selection shows the corresponding full reading alternative, while the default bathroom drawing is available without script. Other graphics require scripts; no text or real contact path is lost. Older browsers lacking :has still receive every explanation in document order without scripts. Review /review/detail-room continues to prerender all boards in isolation and returns 404 in production. The production build gate requires exactly one face tree, all 17 reading alternatives, no other public HTML containing a specimen and the unchanged 200 KiB JS gzip / 500 KiB media ceilings. Measured production Services initial JS 133.01 KiB gzip and media 491.76 KiB; public HTML 151,983 bytes raw / 22,967 gzip. No new media, packages, service claims, public detail routes or changes to homepage, gallery or independent intake. Section 4 requires separate authorization.
