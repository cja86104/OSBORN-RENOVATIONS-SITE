import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { HOUSE, OPENINGS, WALLS } from "../../app/anatomy/house/dimensions.ts";
import { planGeometry } from "../../app/components/services/plan-geometry.ts";
import { ServiceExplorer } from "../../app/components/services/ServiceExplorer.tsx";
import { SERVICE_AREAS } from "../../app/content/service-explorer.ts";
import { SERVICES } from "../../app/content/services.ts";

function render(): string {
  const Stub = createRoutesStub([{ path: "/", Component: ServiceExplorer }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("service explorer", () => {
  it("covers all confirmed services exactly once", () => {
    expect(SERVICE_AREAS.map((area) => area.id)).toEqual(["kitchen", "bathroom", "basement", "exterior", "structure", "systems"]);
    expect(SERVICE_AREAS.flatMap((area) => area.services).slice().sort()).toEqual(SERVICES.map((service) => service.slug).sort());
  });

  it("prerenders all six native selections, drawings and real service destinations", () => {
    const html = render();
    expect(html.match(/type="radio"/g)).toHaveLength(6);
    for (const area of SERVICE_AREAS) {
      expect(html).toContain(`id="service-area-${area.id}"`);
      expect(html).toContain(`for="service-area-${area.id}"`);
      expect(html).toContain(`id="service-details-${area.id}"`);
      expect(html).toContain(`data-plan="${area.id}"`);
    }
    for (const service of SERVICES) {
      expect(html).toContain(`href="/services#${service.slug}"`);
    }
    expect(html).toContain("Illustration, not an Osborn project");
    expect(html).toContain("Foundation footprint");
    expect(html).not.toContain("<canvas");
  });
});

describe("geometry from the existing model", () => {
  it("keeps each storey's doors and windows aligned with its actual openings", () => {
    for (const floor of [0, 1]) {
      const plan = planGeometry(floor === 0 ? 0 : 1);
      const expected = WALLS.flatMap((wall) => OPENINGS[wall.name][floor === 0 ? 0 : 1]);
      expect(plan.openings).toHaveLength(expected.length);
      expect(plan.openings.filter((opening) => opening.door)).toHaveLength(expected.filter((opening) => opening.door).length);
      for (const line of [...plan.walls, ...plan.openings]) {
        for (const [x, z] of [line.start, line.end]) {
          expect(x).toBeGreaterThanOrEqual(HOUSE.x0);
          expect(x).toBeLessThanOrEqual(HOUSE.x1);
          expect(z).toBeGreaterThanOrEqual(HOUSE.z0);
          expect(z).toBeLessThanOrEqual(HOUSE.z1);
        }
      }
    }
  });
});
