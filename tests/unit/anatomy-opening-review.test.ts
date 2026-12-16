import { InstancedMesh, Mesh, MeshStandardMaterial, PointLight } from "three";
import { describe, expect, it } from "vitest";
import { buildHouse } from "../../app/anatomy/house/index.ts";
import { createOpeningScene } from "../../app/anatomy/review-opening.ts";

describe("house-only opening capture", () => {
  it("retains the completed model and its porch lights, while hiding the landscape and stakes", () => {
    const anatomy = createOpeningScene(1.2);
    try {
      expect(anatomy.groups.flatMap(({ pieces }) => pieces)).toHaveLength(buildHouse().length);
      const site = anatomy.groups.filter(({ pieces }) => pieces[0]?.stage === 5);
      expect(site.filter(({ mesh }) => mesh.visible).map(({ pieces }) => pieces[0]?.material).sort()).toEqual(["concrete", "lamp"]);
      for (const { mesh, pieces } of anatomy.groups) {
        if (pieces[0]?.stage === 0 && (pieces[0].material === "flag" || pieces[0].material === "timber")) expect(mesh.visible).toBe(false);
      }
      const windows = anatomy.groups.filter(({ pieces }) => pieces[0]?.material === "glass");
      expect(windows.length).toBeGreaterThan(0);
      for (const { mesh } of windows) {
        expect(mesh.visible).toBe(true);
        if (!(mesh.material instanceof MeshStandardMaterial)) throw new Error("Expected glass material.");
        expect(mesh.material.emissiveIntensity).toBeGreaterThan(0);
      }
      const porch = site.find(({ pieces }) => pieces[0]?.material === "lamp");
      if (!(porch?.mesh.material instanceof MeshStandardMaterial)) throw new Error("Missing porch lamp material.");
      expect(porch.mesh.material.emissiveIntensity).toBeGreaterThan(0);
      expect(anatomy.scene.children.filter((object) => object instanceof PointLight && object.intensity > 0)).toHaveLength(5);
      expect(anatomy.scene.children.filter((object) => object instanceof Mesh && !(object instanceof InstancedMesh) && object.visible)).toHaveLength(0);
    } finally { anatomy.dispose(); }
  });
});
