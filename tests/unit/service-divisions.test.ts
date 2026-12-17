import { describe, expect, it } from "vitest";
import { resolveServiceDivisions, SERVICE_DIVISIONS, type ServiceDivisionDefinition } from "../../app/content/service-divisions.ts";
import { SERVICES } from "../../app/content/services.ts";

const example: readonly ServiceDivisionDefinition[] = [{ id: "transform", name: "Transform", slugs: ["bathrooms"] }];

describe("the Detail Room service divisions", () => {
  it("pins the five approved groupings and John's lead order, with the exact existing service objects", () => {
    expect(SERVICE_DIVISIONS.map(({ id, name, services }) => [id, name, services.map(({ slug }) => slug)])).toEqual([
      ["transform", "Transform", ["bathrooms", "kitchens", "basements"]],
      ["build", "Build", ["new-homes", "additions"]],
      ["protect", "Protect", ["roofing", "siding", "windows-and-doors", "decks-and-porches"]],
      ["power-and-connect", "Power & Connect", ["plumbing", "electrical", "heating-and-air"]],
      ["finish-and-restore", "Finish & Restore", ["flooring", "drywall-and-painting", "carpentry-and-trim", "repairs-and-service-calls", "storm-damage-repairs"]],
    ]);
    const grouped = SERVICE_DIVISIONS.flatMap((division) => division.services);
    expect(grouped).toHaveLength(17);
    for (const service of SERVICES) expect(grouped.filter((entry) => entry === service)).toHaveLength(1);
  });

  it("fails on missing or unknown service slugs", () => {
    expect(() => resolveServiceDivisions(example, SERVICES)).toThrow("Services missing a division");
    expect(() => resolveServiceDivisions([{ id: "transform", name: "Transform", slugs: ["not-a-service"] }], SERVICES)).toThrow("Unknown service");
  });

  it("fails on duplicate service assignments or duplicate service catalog entries", () => {
    expect(() => resolveServiceDivisions([...example, { id: "other", name: "Other", slugs: ["bathrooms"] }], SERVICES)).toThrow("Service assigned more than once");
    expect(() => resolveServiceDivisions(example, [...SERVICES, ...SERVICES])).toThrow("duplicate slug");
  });

  it("fails on empty, duplicate, malformed or existing-fragment-conflicting divisions", () => {
    expect(() => resolveServiceDivisions([{ id: "empty", name: "Empty", slugs: [] }], SERVICES)).toThrow("Empty service division");
    expect(() => resolveServiceDivisions([...example, ...example], SERVICES)).toThrow("conflicting service division");
    expect(() => resolveServiceDivisions([{ id: "Invalid ID", name: "Invalid", slugs: ["bathrooms"] }], SERVICES)).toThrow("conflicting service division");
    const conflicting = SERVICES.map((service) => service.slug === "bathrooms" ? { ...service, slug: "division-transform" } : service);
    expect(() => resolveServiceDivisions(example, conflicting)).toThrow("conflicting service division");
  });
});
