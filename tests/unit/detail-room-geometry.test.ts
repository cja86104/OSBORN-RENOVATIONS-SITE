import { describe, expect, it } from "vitest";
import { box, slopedBox, projectSpecimen, type Specimen } from "../../app/detail-room/geometry.ts";
import { TRANSFORM_SPECIMENS } from "../../app/detail-room/transform-specimens.ts";
import { SERVICES } from "../../app/content/services.ts";
import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";
import { DETAIL_ROOM_SPECIMENS, SPECIMEN_DIVISIONS, resolveSpecimenDivisions } from "../../app/detail-room/catalog.ts";

describe("Detail Room schematic geometry", () => {
  it("covers exactly the three lead services in their verified order", () => {
    expect(TRANSFORM_SPECIMENS.map((item) => item.slug)).toEqual(SERVICES.filter((service) => service.lead).map((service) => service.slug));
  });

  it("resolves all 17 once in canonical division order and rejects missing or extra specimens", () => {
    expect(SPECIMEN_DIVISIONS.map((group) => group.id)).toEqual(SERVICE_DIVISIONS.map((group) => group.id));
    expect(DETAIL_ROOM_SPECIMENS.map((specimen) => specimen.slug)).toEqual(SERVICE_DIVISIONS.flatMap((group) => group.services.map((service) => service.slug)));
    expect(DETAIL_ROOM_SPECIMENS).toHaveLength(SERVICES.length);
    const first = DETAIL_ROOM_SPECIMENS[0];
    if (!first) throw new Error("Specimen catalog empty");
    expect(() => resolveSpecimenDivisions(SERVICE_DIVISIONS, DETAIL_ROOM_SPECIMENS.slice(1))).toThrow(/Missing specimen/);
    expect(() => resolveSpecimenDivisions(SERVICE_DIVISIONS, [...DETAIL_ROOM_SPECIMENS, first])).toThrow(/Duplicate specimen/);
    expect(() => resolveSpecimenDivisions(SERVICE_DIVISIONS, [...DETAIL_ROOM_SPECIMENS, { ...first, slug: "unknown" }])).toThrow(/Unknown specimens/);
  });

  it("projects the sloping roof plane and rejects collapsed or invisible surfaces", () => {
    const part = slopedBox("roof", 0, 0, 0, 4, 3, 0.2, 1.8, 1.8, "metal");
    const specimen: Specimen = {
      slug: "roof-test", parts: [part],
      callouts: [{ partId: "roof", face: "top", offset: [2, -2], title: "Roof", description: "Test roof plane" }],
    };
    const projected = projectSpecimen(specimen);
    expect(projected.faces).toHaveLength(3);
    const flat = projectSpecimen({ ...specimen, parts: [box("roof", 0, 0, 0, 4, 3, 0.2, "metal")] });
    expect(projected.faces).not.toEqual(flat.faces);
    expect(() => projectSpecimen({ ...specimen, parts: [{ ...part, rises: { bottom: 1, top: 0 } }] })).toThrow(/Invalid specimen slope/);
    expect(() => projectSpecimen({ ...specimen, parts: [{ ...part, rises: { bottom: 4, top: 4 } }] })).toThrow(/Invalid specimen slope/);
  });

  it("projects every distinct assembly and anchored callout inside the board", () => {
    const sets = new Set<string>();
    for (const specimen of DETAIL_ROOM_SPECIMENS) {
      const projected = projectSpecimen(specimen);
      expect(specimen.parts.length).toBeGreaterThan(20);
      expect(projected.faces.length).toBe(specimen.parts.length * 3);
      expect(projected.markers.length).toBe(4);
      expect(specimen.callouts.length).toBe(4);
      sets.add(JSON.stringify(specimen.parts));
      for (const face of projected.faces) {
        expect(face.left).toBeGreaterThanOrEqual(0);
        expect(face.top).toBeGreaterThanOrEqual(0);
        expect(face.width).toBeGreaterThan(0);
        expect(face.height).toBeGreaterThan(0);
        expect(face.left + face.width).toBeLessThanOrEqual(100);
        expect(face.top + face.height).toBeLessThanOrEqual(100);
        expect(face.clipPath).not.toMatch(/NaN|Infinity/);
      }
      for (const marker of projected.markers) {
        expect(marker.x).toBeGreaterThan(3);
        expect(marker.x).toBeLessThan(97);
        expect(marker.y).toBeGreaterThan(3);
        expect(marker.y).toBeLessThan(97);
        expect(marker.length).toBeGreaterThan(0);
      }
    }
    expect(sets.size).toBe(SERVICES.length);
  });

  it("rejects a callout covered by a later opaque face but allows glazing", () => {
    const part = box("target", 0, 0, 0, 2, 2, 2, "wall");
    const coveringPart = { ...part, id: "cover" };
    const specimen: Specimen = {
      slug: "visibility-test",
      parts: [part, coveringPart],
      callouts: [{ partId: "target", face: "front", offset: [2, 2], title: "Target", description: "Test geometry" }],
    };
    expect(() => projectSpecimen(specimen)).toThrow(/Concealed specimen callout/);
    expect(() => projectSpecimen({ ...specimen, parts: [part, { ...coveringPart, finish: "glass" }] })).not.toThrow();
  });

  it("fails on invalid, duplicate and unanchored model data", () => {
    const valid = TRANSFORM_SPECIMENS[0];
    if (!valid) throw new Error("Lead specimen missing");
    const part = valid.parts[0];
    const callout = valid.callouts[0];
    if (!part || !callout) throw new Error("Specimen incomplete");
    const invalid: Specimen[] = [
      { ...valid, parts: [{ ...part, size: [0, 1, 1] }] },
      { ...valid, parts: [...valid.parts, part] },
      { ...valid, callouts: [{ ...callout, partId: "unknown" }] },
      { ...valid, callouts: [] },
      { ...valid, callouts: [...valid.callouts, callout] },
    ];
    for (const specimen of invalid) expect(() => projectSpecimen(specimen)).toThrow();
  });
});
