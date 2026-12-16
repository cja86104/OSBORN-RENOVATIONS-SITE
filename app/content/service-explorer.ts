import { SERVICES, type Service } from "./services.ts";

export type ServiceAreaId = "kitchen" | "bathroom" | "basement" | "exterior" | "structure" | "systems";

interface ServiceArea {
  readonly id: ServiceAreaId;
  readonly label: string;
  readonly view: string;
  readonly services: readonly [string, ...string[]];
}

/** Service groupings are navigational, not additional claims about the company or its work. */
export const SERVICE_AREAS: readonly ServiceArea[] = [
  { id: "kitchen", label: "Kitchen", view: "Ground floor · Kitchen", services: ["kitchens", "flooring", "carpentry-and-trim"] },
  { id: "bathroom", label: "Bathroom", view: "Upper floor · Bathroom", services: ["bathrooms"] },
  { id: "basement", label: "Basement", view: "Foundation footprint", services: ["basements", "drywall-and-painting"] },
  { id: "exterior", label: "Exterior", view: "Exterior envelope", services: ["roofing", "siding", "windows-and-doors", "decks-and-porches", "storm-damage-repairs"] },
  { id: "structure", label: "Structure", view: "Floor structure", services: ["new-homes", "additions", "repairs-and-service-calls"] },
  { id: "systems", label: "Systems", view: "Systems overview", services: ["plumbing", "electrical", "heating-and-air"] },
];

export function servicesFor(area: ServiceArea): readonly [Service, ...Service[]] {
  const find = (slug: string): Service => {
    const service = SERVICES.find((candidate) => candidate.slug === slug);
    if (service === undefined) {
      throw new Error(`Service explorer references an unpublished service: ${slug}`);
    }
    return service;
  };
  const [first, ...rest] = area.services;
  return [find(first), ...rest.map(find)];
}
