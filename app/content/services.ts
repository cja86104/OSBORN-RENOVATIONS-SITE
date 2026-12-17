import { COMPANY, PUBLIC_SERVICE_AREA } from "./company.ts";

/**
 * John's services (questionnaire, 15 December 2026), all offered and shown, done by Osborn's crew
 * and subcontractors. Bathrooms, kitchens and basements lead (John's choice). Summaries describe
 * the work only: no prices, timelines or guarantees.
 */
export interface Service {
  readonly slug: string;
  readonly name: string;
  /** One of the three services John wants new customers to know about first. */
  readonly lead: boolean;
  readonly summary: string;
}

export const SERVICES: readonly Service[] = [
  {
    slug: "bathrooms",
    name: "Bathroom remodels",
    lead: true,
    summary: "Full bathroom remodels and updates: layout, tile, showers and tubs, vanities, fixtures, lighting and ventilation.",
  },
  {
    slug: "kitchens",
    name: "Kitchen remodels",
    lead: true,
    summary: "Kitchens rebuilt or refreshed: layout, cabinets, countertops, backsplashes, flooring, lighting and fixtures.",
  },
  {
    slug: "basements",
    name: "Basement finishing",
    lead: true,
    summary: "Unfinished basements turned into living space: framing, insulation, drywall, flooring, lighting and trim.",
  },
  {
    slug: "new-homes",
    name: "New home construction",
    lead: false,
    summary: "New houses built from the ground up: foundation, framing, roof, systems and finishes.",
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    lead: false,
    summary: "Water lines, drains, fixtures and water heaters for new homes, additions and remodels.",
  },
  {
    slug: "electrical",
    name: "Electrical",
    lead: false,
    summary: "Wiring, panels, outlets, switches and lighting for new homes, additions and remodels.",
  },
  {
    slug: "heating-and-air",
    name: "Heating and air",
    lead: false,
    summary: "Furnaces, air conditioning and ductwork for new homes, additions and remodels.",
  },
  {
    slug: "additions",
    name: "Home additions",
    lead: false,
    summary: "Room additions built to match your home, from the foundation and framing to the finished interior.",
  },
  { slug: "roofing", name: "Roofing", lead: false, summary: "Roof replacements and repairs." },
  {
    slug: "flooring",
    name: "Flooring",
    lead: false,
    summary: "New flooring for any room, including the preparation underneath.",
  },
  {
    slug: "decks-and-porches",
    name: "Decks and porches",
    lead: false,
    summary: "New decks and porches built, and existing ones repaired or rebuilt.",
  },
  {
    slug: "siding",
    name: "Siding",
    lead: false,
    summary: "Siding replaced or repaired to protect and refresh the outside of your home.",
  },
  {
    slug: "windows-and-doors",
    name: "Windows and doors",
    lead: false,
    summary: "Windows and doors replaced and installed, inside and out.",
  },
  {
    slug: "drywall-and-painting",
    name: "Drywall and painting",
    lead: false,
    summary: "Drywall hung, patched and finished, and painting to complete the room.",
  },
  {
    slug: "carpentry-and-trim",
    name: "Carpentry and trim",
    lead: false,
    summary: "Finish carpentry and trim: baseboards, door and window casing, crown molding and built-ins.",
  },
  {
    slug: "repairs-and-service-calls",
    name: "Small repairs and service calls",
    lead: false,
    summary: "Small jobs and repairs around the house. No job is too small to call about.",
  },
  {
    slug: "storm-damage-repairs",
    name: "Insurance or storm-damage repairs",
    lead: false,
    summary: "Repairs after storm damage, including work covered by an insurance claim.",
  },
];

export interface ServicesPageCopy {
  readonly heading: string;
  readonly description: string;
  readonly intro: string;
  readonly contactHeading: string;
}

export const SERVICES_PAGE: ServicesPageCopy = {
  heading: "Every part.\nEvery trade.\nBuilt with purpose.",
  description: `Bathroom, kitchen and basement remodels, additions, roofing, flooring and more from ${COMPANY.name}, serving homes and businesses in ${PUBLIC_SERVICE_AREA}.`,
  intro: `Serving homeowners and businesses in ${PUBLIC_SERVICE_AREA}, ${COMPANY.name} takes on everything from smaller repairs to complete renovations, additions and new construction. We help you plan your project, select materials and fixtures, and handle permits and inspections along the way.`,
  contactHeading: "Ask about your project",
};
