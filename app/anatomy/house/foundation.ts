import { HOUSE } from "./dimensions.ts";
import { type Builder, steps } from "./pieces.ts";

const WALL = 0.25;
const POUR = 2;

/** Stage 0: survey stakes, footings, gravel, the rebar grid, then walls poured section by section. */
export function foundation(b: Builder): void {
  const { x0, x1, z0, z1 } = HOUSE;
  const stakes: readonly (readonly [number, number])[] = [
    [x0 - 0.8, z0 - 0.8],
    [x0 - 0.8, z1 + 0.8],
    [x1 + 0.8, z0 - 0.8],
    [x1 + 0.8, z1 + 0.8],
  ];
  for (const [x, z] of stakes) {
    b.box("timber", x, 0.35, z, 0.06, 0.7, 0.06, { order: 0 });
    b.box("flag", x, 0.62, z, 0.08, 0.1, 0.08, { order: 0.02 });
  }
  const footings: readonly (readonly [number, number, number, number])[] = [
    [0, z1 - 0.15, 12.6, 0.6],
    [0, z0 + 0.15, 12.6, 0.6],
    [x0 + 0.15, 0, 0.6, 8],
    [x1 - 0.15, 0, 0.6, 8],
  ];
  for (const [x, z, w, d] of footings) {
    b.box("concrete", x, 0.02, z, w, 0.1, d, { order: 0 });
  }
  b.box("gravel", 0, 0.05, 0, 11.4, 0.06, 7.4, { order: 0.05, jitter: 0 });
  for (const x of steps(-5.4, 5.4, 0.6)) {
    b.add("rebar", "cyl", [x, 0.12, 0], [0.025, 7.2, 0.025], { rotation: [Math.PI / 2, 0, 0], order: 0.12 + (x + 6) / 60 });
  }
  for (const z of steps(-3.4, 3.4, 0.6)) {
    b.add("rebar", "cyl", [0, 0.13, z], [0.025, 11.2, 0.025], { rotation: [0, 0, Math.PI / 2], order: 0.2 + (z + 4) / 60 });
  }
  // The walls go round the perimeter in 2 m pours, with rebar standing out of each.
  const perimeter = 2 * (x1 - x0 + (z1 - z0));
  let travelled = 0;
  const run = (startX: number, startZ: number, dx: number, dz: number, length: number): void => {
    for (const s of steps(0, length - POUR, POUR)) {
      const l = Math.min(POUR, length - s);
      const cx = startX + dx * (s + l / 2);
      const cz = startZ + dz * (s + l / 2);
      const order = 0.3 + 0.45 * ((travelled + s) / perimeter);
      if (dx !== 0) {
        b.box("concrete", cx, 0.35, cz, l - 0.01, 0.6, WALL, { order });
      } else {
        b.box("concrete", cx, 0.35, cz, WALL, 0.6, l - 0.01, { order });
      }
      for (const r of steps(0.3, l - 0.01, 0.6)) {
        b.add("rebar", "cyl", [startX + dx * (s + r), 0.8, startZ + dz * (s + r)], [0.03, 0.34, 0.03], { order: order + 0.12 });
      }
    }
    travelled += length;
  };
  run(x0, z1 - WALL / 2, 1, 0, x1 - x0);
  run(x1 - WALL / 2, z1, 0, -1, z1 - z0);
  run(x1, z0 + WALL / 2, -1, 0, x1 - x0);
  run(x0 + WALL / 2, z0, 0, 1, z1 - z0);
}
