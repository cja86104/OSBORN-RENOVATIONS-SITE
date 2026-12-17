import { SERVICE_DIVISIONS, type ServiceDivision } from "../content/service-divisions.ts";
import { type Service } from "../content/services.ts";
import { type Specimen } from "./geometry.ts";
import { TRANSFORM_SPECIMENS } from "./transform-specimens.ts";
import { BUILD_SPECIMENS } from "./build-specimens.ts";
import { PROTECT_SPECIMENS } from "./protect-specimens.ts";
import { SYSTEMS_SPECIMENS } from "./systems-specimens.ts";
import { FINISH_SPECIMENS } from "./finish-specimens.ts";

interface SpecimenEntry {
  readonly service: Service;
  readonly specimen: Specimen;
}

interface SpecimenDivision {
  readonly id: string;
  readonly name: string;
  readonly entries: readonly SpecimenEntry[];
}

/** Enforce one unique, complete specimen per canonical service; reject extras and omissions. */
export function resolveSpecimenDivisions(divisions: readonly ServiceDivision[], specimens: readonly Specimen[]): readonly SpecimenDivision[] {
  const remaining = new Map<string, Specimen>();
  for (const specimen of specimens) {
    if (remaining.has(specimen.slug)) throw new Error("Duplicate specimen: " + specimen.slug);
    remaining.set(specimen.slug, specimen);
  }
  const groups = divisions.map((division) => ({
    id: division.id,
    name: division.name,
    entries: division.services.map((service) => {
      const specimen = remaining.get(service.slug);
      if (!specimen) throw new Error("Missing specimen: " + service.slug);
      remaining.delete(service.slug);
      return { service, specimen };
    }),
  }));
  if (remaining.size > 0) throw new Error("Unknown specimens: " + [...remaining.keys()].join(", "));
  return groups;
}

export const SPECIMEN_DIVISIONS = resolveSpecimenDivisions(SERVICE_DIVISIONS, [
  ...TRANSFORM_SPECIMENS,
  ...BUILD_SPECIMENS,
  ...PROTECT_SPECIMENS,
  ...SYSTEMS_SPECIMENS,
  ...FINISH_SPECIMENS,
]);

export const DETAIL_ROOM_SPECIMENS = SPECIMEN_DIVISIONS.flatMap((division) => division.entries.map((entry) => entry.specimen));
