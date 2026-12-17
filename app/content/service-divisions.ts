import { SERVICES, type Service } from "./services.ts";

export interface ServiceDivisionDefinition {
  readonly id: string;
  readonly name: string;
  readonly slugs: readonly string[];
}

export interface ServiceDivision {
  readonly id: string;
  readonly name: string;
  readonly services: readonly Service[];
}

/** Editorial groups, deliberately separate from the verified service catalog and its stable slugs. */
const DIVISIONS: readonly ServiceDivisionDefinition[] = [
  { id: "transform", name: "Transform", slugs: ["bathrooms", "kitchens", "basements"] },
  { id: "build", name: "Build", slugs: ["new-homes", "additions"] },
  { id: "protect", name: "Protect", slugs: ["roofing", "siding", "windows-and-doors", "decks-and-porches"] },
  { id: "power-and-connect", name: "Power & Connect", slugs: ["plumbing", "electrical", "heating-and-air"] },
  { id: "finish-and-restore", name: "Finish & Restore", slugs: ["flooring", "drywall-and-painting", "carpentry-and-trim", "repairs-and-service-calls", "storm-damage-repairs"] },
];

/** Fail the prerender on an inconsistent schedule rather than silently dropping a service. */
export function resolveServiceDivisions(definitions: readonly ServiceDivisionDefinition[], services: readonly Service[]): readonly ServiceDivision[] {
  const bySlug = new Map(services.map((service) => [service.slug, service]));
  if (bySlug.size !== services.length) throw new Error("The service catalog has a duplicate slug");
  const assigned = new Set<string>();
  const divisionIds = new Set<string>();
  const result = definitions.map(({ id, name, slugs }) => {
    if (!/^[a-z]+(?:-[a-z]+)*$/.test(id) || divisionIds.has(id) || bySlug.has(`division-${id}`)) {
      throw new Error(`Invalid, duplicate or conflicting service division: ${id}`);
    }
    if (name.trim() === "" || slugs.length === 0) throw new Error(`Empty service division: ${id}`);
    divisionIds.add(id);
    const entries = slugs.map((slug) => {
      const service = bySlug.get(slug);
      if (service === undefined) throw new Error(`Unknown service in division ${id}: ${slug}`);
      if (assigned.has(slug)) throw new Error(`Service assigned more than once: ${slug}`);
      assigned.add(slug);
      return service;
    });
    return { id, name, services: entries };
  });
  const missing = services.filter((service) => !assigned.has(service.slug));
  if (missing.length > 0) throw new Error(`Services missing a division: ${missing.map((service) => service.slug).join(", ")}`);
  return result;
}

export const SERVICE_DIVISIONS = resolveServiceDivisions(DIVISIONS, SERVICES);
