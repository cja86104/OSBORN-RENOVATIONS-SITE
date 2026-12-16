import type { MaterialKey } from "../palette.ts";
import { HOUSE, type WallName, WALLS, absoluteOpenings } from "./dimensions.ts";
import { wallPiece } from "./framing.ts";
import { type Builder, steps } from "./pieces.ts";

const T = HOUSE.wallThickness;

/** Oak planks in staggered rows; `skip` leaves out an area (the bathroom gets tile). */
function planks(b: Builder, y: number, x0: number, x1: number, z0: number, z1: number, skip?: (a: number, end: number, z: number) => boolean): void {
  steps(z0, z1 - 0.071, 0.145).forEach((z, row) => {
    let x = x0 - ((row * 0.71) % 1.4);
    while (x < x1) {
      const length = 1.2 + ((((row * 7 + Math.floor(x * 3)) % 5) + 5) % 5) * 0.3;
      const a = Math.max(x, x0);
      const end = Math.min(x + length, x1);
      if (end - a > 0.08 && !(skip?.(a, end, z) ?? false)) {
        b.box("oak", (a + end) / 2, y, z + 0.07, end - a - 0.006, 0.02, 0.14, { jitter: 0.12 });
      }
      x += length;
    }
  });
}

/** Drywall sheets 1.2 m wide on the inside of an outside wall, cut around its windows. */
function drywall(b: Builder, name: WallName, upstairs: boolean, material: MaterialKey): void {
  const w = WALLS.find((wall) => wall.name === name);
  if (w === undefined) {
    return;
  }
  const y0 = upstairs ? HOUSE.floor2 : HOUSE.floor1;
  const y1 = upstairs ? HOUSE.eave - 0.05 : HOUSE.floor2 - 0.3;
  const face = w.c - w.out * (T / 2 + 0.008);
  const openings = absoluteOpenings(w).filter((o) => o.y0 >= y0 - 0.01 && o.y1 <= y1 + 0.5);
  for (const a of steps(w.a0 + 0.15, w.a1 - 0.17, 1.2)) {
    const end = Math.min(a + 1.2, w.a1 - 0.15);
    let spans: (readonly [number, number])[] = [[y0, y1]];
    for (const o of openings) {
      if (o.a0 < end && o.a1 > a) {
        spans = spans
          .flatMap(([s0, s1]): (readonly [number, number])[] => [[s0, Math.min(s1, o.y0)], [Math.max(s0, o.y1), s1]])
          .filter(([s0, s1]) => s1 - s0 > 0.05);
      }
    }
    for (const [s0, s1] of spans) {
      const partial = openings.find((o) => o.a0 < end && o.a1 > a && !(o.a0 <= a && o.a1 >= end));
      if (partial !== undefined && s0 < partial.y1 && s1 > partial.y0) {
        continue;
      }
      wallPiece(b, material, w, (a + end) / 2, (s0 + s1) / 2, face, end - a - 0.006, s1 - s0, 0.016, { jitter: 0.02 });
    }
  }
}

/** Stage 4: floors and tile, drywall and paint, kitchen, living room, stairs, bedroom and bath. */
export function finishes(b: Builder): void {
  const { x0, x1, z0, z1, floor1: f1, floor2: f2, eave } = HOUSE;
  planks(b, f1 + 0.01, x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15);
  planks(b, f2 + 0.01, x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, (_a, end, z) => end > 2.6 && z < -1.2);
  for (const x of steps(2.75, x1 - 0.16, 0.3)) {
    for (const z of steps(z0 + 0.3, -1.26, 0.3)) {
      b.box("tile", x, f2 + 0.015, z, 0.29, 0.02, 0.29, { jitter: 0.04 });
    }
  }
  drywall(b, "back", false, "sage");
  drywall(b, "back", true, "drywall");
  const sides: readonly WallName[] = ["left", "right"];
  for (const name of sides) {
    drywall(b, name, false, "drywall");
    drywall(b, name, true, "drywall");
  }
  b.box("drywall", -3.6, (f1 + f2 - 0.3) / 2, -0.6, 4.6, f2 - 0.3 - f1, 0.17);
  b.box("drywall", 0, (f2 + eave) / 2, -2.4, 0.17, eave - f2, 3.0);
  b.box("teal", 0.09, (f2 + eave) / 2, 2.4, 0.01, eave - f2 - 0.1, 2.9);
  b.box("drywall", 4.45, (f2 + eave) / 2, -1.2, 2.7, eave - f2, 0.17);

  // Kitchen: navy cabinets, quartz tops, island with a waterfall end, pendants, fridge.
  for (const x of steps(2.3, 5.4, 0.6)) {
    b.box("cab", x, f1 + 0.44, -3.5, 0.58, 0.88, 0.6, { jitter: 0.03 });
  }
  b.box("quartz", 4.0, f1 + 0.9, -3.48, 3.6, 0.04, 0.66);
  for (const x of [5.05, 5.45]) {
    b.box("cab", x, f1 + 1.75, -3.6, 0.38, 0.75, 0.35);
  }
  b.box("steelApp", 1.6, f1 + 0.95, -3.45, 0.85, 1.9, 0.72);
  b.box("cab", 3.6, f1 + 0.44, -1.6, 2.4, 0.88, 0.9);
  b.box("quartz", 3.6, f1 + 0.9, -1.6, 2.7, 0.05, 1.1);
  b.box("quartz", 4.95, f1 + 0.45, -1.6, 0.05, 0.9, 1.1);
  for (const x of [2.8, 3.6, 4.4]) {
    b.box("lamp", x, f2 - 0.95, -1.6, 0.18, 0.2, 0.18);
    b.box("frame", x, f2 - 0.6, -1.6, 0.01, 0.55, 0.01);
  }

  // Living room.
  b.box("rug", -3.4, f1 + 0.025, 1.2, 3.6, 0.01, 2.6, { jitter: 0 });
  b.box("sofa", -3.4, f1 + 0.25, 2.55, 2.6, 0.45, 0.9);
  b.box("sofa", -3.4, f1 + 0.6, 2.92, 2.6, 0.5, 0.2);
  b.box("sofa", -4.8, f1 + 0.4, 2.55, 0.22, 0.6, 0.9);
  b.box("sofa", -2.0, f1 + 0.4, 2.55, 0.22, 0.6, 0.9);
  b.box("walnut", -3.4, f1 + 0.22, 1.1, 1.3, 0.06, 0.7);
  b.box("walnut", -3.4, f1 + 0.1, 1.1, 1.1, 0.18, 0.5);

  // Stairs: 14 oak treads with white risers.
  for (const i of steps(0, 13, 1)) {
    const x = -0.9 + i * 0.25;
    const y = f1 + (i + 1) * ((f2 - f1) / 14);
    b.box("oak", x, y - 0.02, 0.35, 0.28, 0.04, 1.0);
    b.box("trim", x - 0.13, y - 0.12, 0.35, 0.02, 0.18, 1.0);
  }

  // Bedroom and bath upstairs.
  b.box("walnut", -3.0, f2 + 0.2, -2.7, 1.8, 0.35, 2.15);
  b.box("porcelain", -3.0, f2 + 0.45, -2.72, 1.7, 0.2, 2.05);
  b.box("teal", -3.0, f2 + 0.57, -2.3, 1.74, 0.06, 1.35);
  for (const x of [-3.4, -2.6]) {
    b.box("porcelain", x, f2 + 0.62, -3.5, 0.6, 0.14, 0.35);
  }
  b.box("porcelain", 5.0, f2 + 0.28, -3.4, 1.6, 0.55, 0.75);
  b.box("walnut", 3.4, f2 + 0.42, -3.6, 1.0, 0.84, 0.5);
  b.box("quartz", 3.4, f2 + 0.86, -3.6, 1.04, 0.04, 0.54);
  b.box("steelApp", 3.4, f2 + 1.55, z0 + T + 0.03, 0.8, 0.9, 0.02);
}
