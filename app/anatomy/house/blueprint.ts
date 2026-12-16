import { HOUSE, absoluteOpenings, onWall, type Vec3 } from "./dimensions.ts";

export type Segment = readonly [Vec3, Vec3];

/** Rafter run and rise past the walls, for the roof outline. */
const EAVE_LOW = HOUSE.ridge - HOUSE.roofRun * Math.tan(HOUSE.roofSlope);
const OVERHANG_X = 6.4;
const PORCH_DEPTH = 2.0;
const PORCH_HALF = 1.9;

/**
 * The finished house as chalk lines: footprint, walls, gables, roof, every window and door, and
 * the porch. Drawn before anything is built ("the plan"), and over the open front in the cutaway.
 */
export function blueprintLines(): readonly Segment[] {
  const { x0, x1, z0, z1, sill, eave, ridge, roofRun, wallThickness } = HOUSE;
  const lines: Segment[] = [];
  const add = (a: Vec3, b: Vec3): void => {
    lines.push([a, b]);
  };
  const rect = (y: number): void => {
    add([x0, y, z0], [x1, y, z0]);
    add([x1, y, z0], [x1, y, z1]);
    add([x1, y, z1], [x0, y, z1]);
    add([x0, y, z1], [x0, y, z0]);
  };
  rect(0.02);
  rect(sill);
  rect(eave);
  const corners: readonly (readonly [number, number])[] = [[x0, z0], [x0, z1], [x1, z0], [x1, z1]];
  for (const [x, z] of corners) {
    add([x, sill, z], [x, eave, z]);
  }
  for (const x of [x0, x1]) {
    add([x, eave, z0], [x, ridge, 0]);
    add([x, ridge, 0], [x, eave, z1]);
  }
  for (const side of [1, -1]) {
    add([-OVERHANG_X, EAVE_LOW, side * roofRun], [OVERHANG_X, EAVE_LOW, side * roofRun]);
    for (const x of [-OVERHANG_X, OVERHANG_X]) {
      add([x, EAVE_LOW, side * roofRun], [x, ridge + 0.1, 0]);
    }
  }
  add([-OVERHANG_X, ridge + 0.1, 0], [OVERHANG_X, ridge + 0.1, 0]);
  for (const o of absoluteOpenings()) {
    const face = wallThickness / 2 + 0.03;
    const p = (a: number, y: number): Vec3 => onWall(o.wall, a, y, face);
    add(p(o.a0, o.y0), p(o.a1, o.y0));
    add(p(o.a1, o.y0), p(o.a1, o.y1));
    add(p(o.a1, o.y1), p(o.a0, o.y1));
    add(p(o.a0, o.y1), p(o.a0, o.y0));
  }
  for (const x of [-PORCH_HALF, PORCH_HALF]) {
    add([x, 0.02, z1], [x, 0.02, z1 + PORCH_DEPTH]);
    add([x, 0.7, z1 + 1.7], [x, 2.95, z1 + 1.7]);
    add([x, 3.0, z1 + PORCH_DEPTH], [x, 3.5, z1]);
  }
  add([-PORCH_HALF, 0.02, z1 + PORCH_DEPTH], [PORCH_HALF, 0.02, z1 + PORCH_DEPTH]);
  add([-PORCH_HALF, 3.0, z1 + PORCH_DEPTH], [PORCH_HALF, 3.0, z1 + PORCH_DEPTH]);
  return lines;
}
