import { InstancedMesh, Matrix4, type Material, type BufferGeometry, type Texture, type Object3D } from "three";
import { describe, expect, it } from "vitest";
import { buildHouse } from "../../app/anatomy/house/index.ts";
import { pieceMatrix } from "../../app/anatomy/placement.ts";
import { createAnatomyScene } from "../../app/anatomy/scene.ts";

const house = buildHouse();
const OPTIONS = { reducedMotion: false, aspect: 1.6 };

function matrices(groups: ReturnType<typeof createAnatomyScene>["groups"]): number[] {
  const m = new Matrix4();
  return groups.flatMap((group) => group.pieces.flatMap((_, i) => {
    group.mesh.getMatrixAt(i, m);
    return m.elements.map((value) => Math.round(value * 1e6) / 1e6);
  }));
}

describe("the 3D scene", () => {
  it("draws every piece of the house in instanced meshes", () => {
    const anatomy = createAnatomyScene(house);
    expect(anatomy.groups.reduce((sum, group) => sum + group.pieces.length, 0)).toBe(house.length);
    expect(anatomy.groups.length).toBeLessThan(80);
    for (const group of anatomy.groups) {
      expect(group.mesh).toBeInstanceOf(InstancedMesh);
      expect(group.mesh.count).toBe(group.pieces.length);
    }
    anatomy.dispose();
  });

  it("shows nothing built before Foundation starts", () => {
    const anatomy = createAnatomyScene(house);
    anatomy.applyProgress(0, OPTIONS);
    const m = new Matrix4();
    for (const group of anatomy.groups) {
      group.pieces.forEach((_, i) => {
        group.mesh.getMatrixAt(i, m);
        expect(m.determinant()).toBe(0);
      });
    }
    anatomy.dispose();
  });

  it("puts every piece exactly in place once the house is complete", () => {
    const anatomy = createAnatomyScene(house);
    anatomy.applyProgress(6, OPTIONS);
    const m = new Matrix4();
    for (const group of anatomy.groups) {
      group.pieces.forEach((piece, i) => {
        group.mesh.getMatrixAt(i, m);
        const expected = pieceMatrix(piece, 1, false);
        m.elements.forEach((value, k) => {
          expect(value).toBeCloseTo(expected.elements[k] ?? Number.NaN, 6);
        });
      });
    }
    anatomy.dispose();
  });

  it("lands on the same model however the visitor got there (a fling or a stage jump)", () => {
    const jumped = createAnatomyScene(house);
    for (const p of [0, 5, 2.3]) {
      jumped.applyProgress(p, OPTIONS);
    }
    const direct = createAnatomyScene(house);
    direct.applyProgress(2.3, OPTIONS);
    expect(matrices(jumped.groups)).toEqual(matrices(direct.groups));
    jumped.dispose();
    direct.dispose();
  });

  it("with reduced motion, places arriving pieces straight in their final spot", () => {
    for (const piece of house.filter((_, i) => i % 97 === 0)) {
      const moving = pieceMatrix(piece, 0.4, true);
      const final = pieceMatrix(piece, 1, true);
      expect(moving.elements).toEqual(final.elements);
      expect(pieceMatrix(piece, 0, true).determinant()).toBe(0);
    }
  });

  it("without reduced motion, drops arriving pieces into place from above", () => {
    const piece = house[0];
    if (piece === undefined) {
      throw new Error("empty house");
    }
    const halfway = new Matrix4().copy(pieceMatrix(piece, 0.5, false));
    const final = pieceMatrix(piece, 1, false);
    expect(halfway.elements[13]).toBeGreaterThan(final.elements[13]);
  });

  it("releases every geometry, material and texture it created", () => {
    const anatomy = createAnatomyScene(house);
    const geometries = new Set<BufferGeometry>();
    const materials = new Set<Material>();
    const textures = new Set<Texture>();
    anatomy.scene.traverse((object: Object3D) => {
      if ("geometry" in object && isGeometry(object.geometry)) {
        geometries.add(object.geometry);
      }
      if ("material" in object) {
        for (const material of [object.material].flat()) {
          if (isMaterial(material)) {
            materials.add(material);
            for (const value of Object.values(material)) {
              if (isTexture(value)) {
                textures.add(value);
              }
            }
          }
        }
      }
    });
    expect(geometries.size).toBeGreaterThan(3);
    expect(materials.size).toBeGreaterThan(20);
    expect(textures.size).toBeGreaterThan(0);
    const disposed = new Set<object>();
    for (const resource of [...geometries, ...materials, ...textures]) {
      resource.addEventListener("dispose", () => disposed.add(resource));
    }
    anatomy.dispose();
    expect(disposed.size).toBe(geometries.size + materials.size + textures.size);
  });
});

function isGeometry(value: unknown): value is BufferGeometry {
  return typeof value === "object" && value !== null && "isBufferGeometry" in value;
}
function isMaterial(value: unknown): value is Material {
  return typeof value === "object" && value !== null && "isMaterial" in value;
}
function isTexture(value: unknown): value is Texture {
  return typeof value === "object" && value !== null && "isTexture" in value;
}
