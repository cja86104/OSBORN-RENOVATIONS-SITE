import { SERVICE_DIVISIONS } from "../content/service-divisions.ts";

export interface DetailSelection {
  readonly divisionId: string;
  readonly serviceSlug: string;
}

/** Existing fragments are the selection contract. A division opens its first verified service. */
export function resolveDetailSelection(fragment: string): DetailSelection {
  const id = fragment.startsWith("#") ? fragment.slice(1) : fragment;
  for (const division of SERVICE_DIVISIONS) {
    const first = division.services[0];
    if (!first) throw new Error("Empty service division: " + division.id);
    if (id === "division-" + division.id) return { divisionId: division.id, serviceSlug: first.slug };
    const service = division.services.find((entry) => entry.slug === id);
    if (service) return { divisionId: division.id, serviceSlug: service.slug };
  }
  const division = SERVICE_DIVISIONS[0];
  const service = division?.services[0];
  if (!division || !service) throw new Error("The Detail Room has no default service");
  return { divisionId: division.id, serviceSlug: service.slug };
}
