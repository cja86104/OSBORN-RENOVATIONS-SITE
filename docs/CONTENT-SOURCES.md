# Content sources and approvals

Every fact on the public site is recorded here with its source. The site shows a fact only if it is in `app/content/company.ts` (and the page copy files in `app/content/`) and John Osborn confirmed it. Wording: John has given standing approval to every change Chris Allen makes (15 December 2026), so Chris approves the wording as the builder; facts still come only from John. John's raw questionnaire answers are kept outside this repository because they include a private mailing address; the repository is public.

**Sources**
- **Q:** John Osborn's website questionnaire, returned 15 December 2026.
- **P:** John Osborn's answers given in person to Chris Allen, 15 December 2026 (John present; he approved his answers the same day).
- **C:** Confirmed by Chris Allen from John, 15 December 2026, answering the Phase 3 code review.
- **E:** Chris Allen confirmed the mailbox as the address John uses for customers and estimate requests, 16 December 2026.

## Facts

| Fact | Value on the site | Source | Notes |
| --- | --- | --- | --- |
| Name customers see | Osborn Renovations | Q 1.2 | |
| Legal name | Osborn Renovations LLC | Q 1.1 | |
| Owner line | John Osborn, Owner | Q 1.3, P | |
| PA Home Improvement Contractor registration | PA080439 | Q 1.4, P | State registration (Pennsylvania does not license general contractors); required on all advertising. The site never says "licensed". |
| Insured | Yes; may be stated | Q 1.5 | Shown as "Insured", with no amounts or "fully". |
| In business since | 2006; may be published | Q 1.8, P | |
| Home page headline | TEAMWORK MAKES THE DREAM WORK. | Q 1.10 | Replaces Chris's provisional "WE BUILD WHAT'S NEXT." |
| Phone | 717-701-5458; customers may call or text | Q 2.1, 2.2 | |
| Web email | john@johnosbornrenovations.com | Q 2.3, 9.8, P, E | Shown on the site (`email.verified`); estimate requests are emailed here from Phase 6. |
| Location shown | Carlisle, PA (city and state only) | Q 2.4 | Mailing address supplied (Q 2.5) but private: not published, not stored here. |
| Hours | 8 a.m.–5 p.m., Monday to Sunday | Q 2.6, P | |
| Service area | Within 30 miles of Carlisle | Q 2.9 | The Area line in the contact block reads "Carlisle, PA and surrounding areas" (Chris, 24 December 2026) |
| Not served | Downtown Harrisburg (Harrisburg otherwise served) | Q 2.10, P | Not stated on pages; for the Phase 6 estimate form. |
| Clients | Homes and commercial | Q 2.11 | |
| Response promise | We'll get back to you within 2 days. | Q 2.8, 7.6, P | |
| Services | Kitchen remodels, bathroom remodels, home additions, roofing, flooring, basement finishing, decks and porches, siding, windows and doors, drywall and painting, carpentry and trim, small repairs and service calls, insurance or storm-damage repairs | Q 3, C | All offered and shown; work done by Osborn's crew and subcontractors. An unnamed "other" service is left off (P). C: John does all the work named in each service's description on the Services page (`app/content/services.ts`), e.g. lighting and ventilation in bathrooms; cabinets, countertops and backsplashes in kitchens; framing and insulation in basements; additions from the foundation up; crown molding and built-ins; preparation under new flooring; windows and doors inside and out. |
| Lead services | Bathrooms, kitchens, basements | Q 3.1 | |
| Full builds and systems trades | New home construction; Plumbing; Electrical; Heating and air | C | John builds complete new houses from the ground up and does every aspect of a build (Chris from John, 15 December 2026). Added to the Services page after the lead three. |
| Job size | All sizes | Q 3.3 | |
| Permits and inspections | Handled for the customer | Q 3.4 | |
| Design help | Helps choose materials, fixtures and designs; works with architects or designers, or provides drawings | Q 3.5, 3.6 | |
| Process | Owner sets up the home visit; visit free; estimate free, within 3–5 days, with options to choose from; deposits and payments discussed per job; no financing; office and crew are the contacts during work; updates by call, text and the Osborn app; drop cloths and plastic, home left as clean as possible; final walkthrough, punch list and sign-off | Q 5.1–5.10, P | |
| Warranty | Our workmanship is guaranteed, typically for one year; your contract states the exact terms. | Q 5.11, P | Wording approved by John. |
| Promise | I show up. I will return your call, I will follow up. If it's not right, we make it right. | Q 4.2, 4.4 | John's own words. |
| Background | Construction work from high school; 8 years in the U.S. Air Force as a jet mechanic; accounting; his own shoe business; worked alongside better tradesmen, then made the company his own | Q 4.1, 4.9, C | Written for the About page; wording approved by Chris (John's standing approval). C: John founded Osborn Renovations in 2006; "what you have, you work for, and hard work matters in the trade" and "learning from the ones better than him" are John's own words. "Air Force veteran" follows from his eight years' service. |
| Photo of John | To be supplied by John | Q 4.8 | Published only after an asset-register entry. |
| Privacy and accessibility contact | John Osborn | Q 10.1, 10.2 | |
| BBB | Listed with the BBB; accreditation not confirmed | Q 1.7, P | Not mentioned on the site until Chris supplies the public profile link; then a plain link only. |

## Wording approval

John Osborn gave standing approval to every change Chris Allen makes (15 December 2026). Chris approves the wording of each page when he accepts the build task that adds it. The headline and the promise are John's own words.

## Anatomy reading refinement (16 December 2026)

The expanded stage descriptions and detail lists in `app/content/anatomy.ts` describe the existing illustrative model (foundation, framing, envelope, systems, finishes and complete geometry in `app/anatomy/house/`) and the already verified service descriptions in `app/content/services.ts`. Specific company statements about design/drawings, permits and inspections, additions, full builds, and final walkthrough/punch list/sign-off come from the corresponding Q/C/P entries above. The copy does not prescribe construction specifications, supply a project-specific guarantee or identify the illustrated house as real Osborn work. Wording acceptance is requested from Chris with this refinement.

## Homepage and Services introduction refinement (17 December 2026)

Chris explicitly requested the public phrasing “Carlisle, PA, and the surrounding areas” rather than the precise 30-mile radius, and removing staffing arrangements from both opening paragraphs. The new copy uses only the above confirmed facts: founding year, locality, job sizes and existing services, planning/materials/fixtures help, permits and inspections. The Services metadata uses the same area phrase; the verified radius, intake rules, structured data and other page wording remain unchanged. The wording does not add new company claims.
