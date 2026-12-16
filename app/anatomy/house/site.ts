import { HOUSE } from "./dimensions.ts";
import { type Builder, steps } from "./pieces.ts";

/** Stage 5: shrubs and flowers, the walkway, driveway and front step, trees, porch lights. */
export function site(b: Builder): void {
  const { z1, floor1 } = HOUSE;
  for (const x of steps(-5.2, 5.2, 1.05)) {
    if (Math.abs(x) < 1.9) {
      continue;
    }
    const s = 0.7 + b.random() * 0.35;
    const material = b.random() > 0.72 ? "bloom" : "shrub";
    b.add(material, "ball", [x, s * 0.35, z1 + 0.55], [s * 1.1, s * 0.8, s], { rotation: [0, b.random() * 3, 0], jitter: 0.15 });
  }
  for (const z of steps(z1 + 1.8, 12.99, 0.62)) {
    for (const x of [-0.33, 0.33]) {
      b.box("paver", x, 0.02, z, 0.6, 0.04, 0.6, { jitter: 0.1 });
    }
  }
  b.box("asphalt", -9.2, 0.015, 4.5, 3.4, 0.03, 13, { jitter: 0 });
  b.box("concrete", 0, 0.2, z1 + 1.9, 1.6, 0.2, 0.5);
  const trees: readonly { readonly x: number; readonly z: number; readonly autumn: boolean }[] = [
    { x: -10.5, z: -2.5, autumn: false },
    { x: 9.6, z: 2.8, autumn: true },
    { x: 10.4, z: -3.8, autumn: false },
  ];
  for (const tree of trees) {
    b.add("bark", "cyl", [tree.x, 1.1, tree.z], [0.35, 2.2, 0.35]);
    if (tree.autumn) {
      b.add("autumn", "ball", [tree.x, 3.6, tree.z], [3.4, 3.2, 3.4], { jitter: 0.12 });
    } else {
      for (const i of [0, 1, 2]) {
        const width = 2.8 - i * 0.7;
        b.add("leaf", "cone", [tree.x, 2.3 + i * 1.1, tree.z], [width, 2.0, width], { rotation: [0, i, 0], jitter: 0.1 });
      }
    }
  }
  for (const x of [-0.75, 0.75]) {
    b.box("lamp", x, floor1 + 1.9, z1 + 0.08, 0.14, 0.24, 0.1);
  }
}
