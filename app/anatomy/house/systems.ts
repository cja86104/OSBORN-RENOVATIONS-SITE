import type { MaterialKey } from "../palette.ts";
import { HOUSE, type Vec3 } from "./dimensions.ts";
import { type Builder, alongSegment } from "./pieces.ts";

/** Stage 3: furnace, water heater and panel; ductwork; hot and cold water; drains; wiring and boxes. */
export function systems(b: Builder): void {
  const { x0, x1, sill, floor1, floor2, ridge } = HOUSE;
  const run = (material: MaterialKey, a: Vec3, end: Vec3, radius: number): void => {
    const { position, length, rotation } = alongSegment(a, end);
    b.add(material, "cyl", position, [radius * 2, length, radius * 2], { rotation });
  };
  b.box("furnace", -4.9, floor1 + 0.75, -3.25, 0.65, 1.5, 0.75);
  b.add("heater", "cyl", [-3.95, floor1 + 0.72, -3.35], [0.55, 1.45, 0.55]);
  b.box("panel", x0 + 0.2, 2.1, -1.8, 0.1, 0.85, 0.55);

  b.box("duct", -4.9, (floor1 + 1.5 + 3.05) / 2, -3.1, 0.42, 3.05 - floor1 - 1.5, 0.42);
  b.box("duct", -0.2, 3.12, -2.0, 9.6, 0.3, 0.5);
  for (const x of [-3, 0, 3]) {
    b.add("duct", "cyl", [x, 3.12, 0.6], [0.2, 5.0, 0.2], { rotation: [Math.PI / 2, 0, 0] });
  }
  for (const x of [-2.2, 2.2]) {
    b.add("duct", "cyl", [x, (3.12 + floor2) / 2 + 0.1, -2.0], [0.18, floor2 - 3.12, 0.18]);
  }

  const z = -3.72;
  const water: readonly (readonly [MaterialKey, Vec3, Vec3])[] = [
    ["pexBlue", [-3.95, 1.25, z], [3.3, 1.25, z]],
    ["pexRed", [-3.75, 1.4, z], [3.3, 1.4, z]],
    ["pexBlue", [3.3, 1.25, z], [3.3, 1.75, z]],
    ["pexRed", [3.45, 1.4, z], [3.45, 1.75, z]],
    ["pexBlue", [3.3, 1.25, z], [4.35, 1.25, z]],
    ["pexRed", [3.45, 1.4, z], [4.5, 1.4, z]],
    ["pexBlue", [4.35, 1.25, z], [4.35, 4.25, z]],
    ["pexRed", [4.5, 1.4, z], [4.5, 4.4, z]],
    ["pexBlue", [4.35, 4.25, z], [5.6, 4.25, z]],
    ["pexRed", [4.5, 4.4, z], [5.6, 4.4, z]],
    ["pexBlue", [4.35, 4.25, z], [3.3, 4.25, z]],
    ["pexRed", [4.5, 4.4, z], [3.45, 4.4, z]],
  ];
  for (const [material, a, end] of water) {
    run(material, a, end, 0.06);
  }
  run("pvc", [5.0, sill, -3.62], [5.0, ridge - 0.6, -3.62], 0.055);
  run("pvc", [5.0, ridge - 0.6, -3.62], [5.0, ridge + 0.25, -2.0], 0.055);
  run("pvc", [3.4, 1.0, -3.62], [5.0, 0.9, -3.62], 0.04);
  run("pvc", [3.6, 3.95, -3.62], [5.0, 3.85, -3.62], 0.04);

  const side = x0 + 0.2;
  run("wireO", [side, 2.5, -1.8], [side, 2.5, 3.75], 0.042);
  run("wireO", [side, 2.5, -1.8], [side, floor2 + 0.4, -1.8], 0.042);
  run("wireO", [side, floor2 + 0.4, -1.8], [side, floor2 + 0.4, 3.75], 0.042);
  for (const y of [floor1 + 0.45, floor2 + 0.45]) {
    run("wireY", [side, y, 3.75], [-0.75, y, 3.75], 0.04);
    run("wireY", [0.75, y, 3.75], [x1 - 0.2, y, 3.75], 0.04);
    run("wireY", [side, y, 3.75], [side, y, -3.6], 0.04);
    run("wireY", [x1 - 0.2, y, 3.75], [x1 - 0.2, y, -3.6], 0.04);
    for (const x of [-4.8, -2.4, 2.4, 4.8]) {
      b.box("ebox", x, y - 0.12, 3.72, 0.1, 0.16, 0.08);
    }
    for (const zz of [-2.4, 0, 2.4]) {
      b.box("ebox", x0 + 0.22, y - 0.12, zz, 0.08, 0.16, 0.1);
      b.box("ebox", x1 - 0.22, y - 0.12, zz, 0.08, 0.16, 0.1);
    }
    b.box("ebox", 0.75, y + 0.75, 3.72, 0.1, 0.16, 0.08);
  }
  for (const x of [-3.4, 0.2, 3.6]) {
    b.box("ebox", x, floor2 - 0.3, 0.8, 0.16, 0.06, 0.16);
    run("wireY", [x, floor2 - 0.3, 0.8], [x, floor2 - 0.3, 3.75], 0.04);
  }
}

/** Where the model's three labels point (Plumbing, Electrical, Heating and air). */
export const SYSTEM_LABEL_ANCHORS: readonly { readonly id: "plumbing" | "electrical" | "air"; readonly position: Vec3 }[] = [
  { id: "plumbing", position: [4.4, 2.6, -3.7] },
  { id: "electrical", position: [HOUSE.x0 + 0.2, 2.6, 0.9] },
  { id: "air", position: [-1.0, 3.12, -2.0] },
];
