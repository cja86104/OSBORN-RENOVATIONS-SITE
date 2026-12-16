import { HOUSE, type PlacedOpening, WALLS, type Wall, absoluteOpenings } from "./dimensions.ts";
import { wallPiece } from "./framing.ts";
import { type Builder, steps } from "./pieces.ts";

const T = HOUSE.wallThickness;
const ROW = 0.2;
const RISE = HOUSE.roofRun * Math.tan(HOUSE.roofSlope);
const RAFTER = Math.hypot(HOUSE.roofRun, RISE);
const EAVE_LOW = HOUSE.ridge - RISE;

/** Lap siding row by row, cut around the openings; `halfWidthAt` shapes the gable triangles. */
function sidingRows(b: Builder, w: Wall, y0: number, y1: number, openings: readonly PlacedOpening[], halfWidthAt?: (y: number) => number): void {
  const face = w.c + w.out * (T / 2 + 0.02);
  const tilt = 0.07 * w.out;
  const rotation: readonly [number, number, number] = w.axis === "x" ? [tilt, 0, 0] : [0, 0, -tilt];
  steps(y0, y1 - 0.02 - ROW / 2, ROW).forEach((y, row) => {
    let spans: (readonly [number, number])[] =
      halfWidthAt === undefined ? [[w.a0 - 0.02, w.a1 + 0.02]] : [[-halfWidthAt(y + ROW / 2), halfWidthAt(y + ROW / 2)]];
    for (const o of openings) {
      if (o.y0 < y + ROW && o.y1 > y) {
        spans = spans
          .flatMap(([s0, s1]): (readonly [number, number])[] => [[s0, Math.min(s1, o.a0 - 0.09)], [Math.max(s0, o.a1 + 0.09), s1]])
          .filter(([s0, s1]) => s1 - s0 > 0.05);
      }
    }
    for (const [s0, s1] of spans) {
      let a = s0;
      while (a < s1 - 0.02) {
        const end = Math.min(s1, a + (a === s0 ? 1.6 + (row % 3) * 1.2 : 3.6));
        wallPiece(b, "siding", w, (a + end) / 2, y + ROW / 2 + 0.005, face, end - a - 0.008, 0.21, 0.025, { rotation, jitter: 0.07 });
        a = end;
      }
    }
  });
}

/** Glass and black frame (or the red door), white casing, head and sill. */
function windowUnit(b: Builder, o: PlacedOpening): void {
  const w = o.wall;
  const face = w.c + w.out * (T / 2 + 0.035);
  const cy = (o.y0 + o.y1) / 2;
  const ch = o.y1 - o.y0;
  if (o.door) {
    wallPiece(b, "door", w, o.a, cy, w.c + w.out * 0.04, o.width - 0.04, ch - 0.02, 0.05);
  } else {
    wallPiece(b, "glass", w, o.a, cy, w.c + w.out * 0.02, o.width - 0.08, ch - 0.08, 0.02, { jitter: 0 });
    wallPiece(b, "frame", w, o.a, cy, face, 0.045, ch - 0.06, 0.05);
    wallPiece(b, "frame", w, o.a, cy, face, o.width - 0.06, 0.045, 0.05);
  }
  for (const side of [-1, 1]) {
    wallPiece(b, "trim", w, o.a + side * (o.width / 2 + 0.05), cy, face, 0.1, ch + 0.2, 0.04);
  }
  wallPiece(b, "trim", w, o.a, o.y1 + 0.07, face + w.out * 0.01, o.width + 0.3, 0.14, 0.06);
  if (!o.door) {
    wallPiece(b, "trim", w, o.a, o.y0 - 0.05, face + w.out * 0.02, o.width + 0.26, 0.06, 0.08);
  }
}

/** Roof deck, then shingles row by row from the eave, and the fascia. `side` +1 is the front slope. */
function roofSlope(b: Builder, side: 1 | -1): void {
  const normalY = Math.cos(HOUSE.roofSlope);
  const normalZ = side * Math.sin(HOUSE.roofSlope);
  const at = (u: number, lift: number): readonly [number, number] => [
    EAVE_LOW + RISE * u + normalY * lift,
    side * HOUSE.roofRun * (1 - u) + normalZ * lift,
  ];
  const rotation: readonly [number, number, number] = [side * HOUSE.roofSlope, 0, 0];
  const front = side > 0;
  for (const u of [0, 0.25, 0.5, 0.75]) {
    const [y, z] = at(u + 0.125, 0.115);
    b.box("roofdeck", 0, y, z, 12.8, 0.02, RAFTER * 0.25 - 0.01, { rotation, front, jitter: 0.05 });
  }
  steps(0, RAFTER - 0.11, 0.24).forEach((s, row) => {
    const [y, z] = at((s + 0.15) / RAFTER, 0.15);
    for (const x of steps(-6.4 + (row % 2) * 0.5, 6.39, 1.0)) {
      const x0 = Math.max(-6.4, x);
      const x1 = Math.min(6.4, x + 1.0);
      b.box("roof", (x0 + x1) / 2, y, z, x1 - x0 - 0.012, 0.028, 0.3, { rotation, front, jitter: 0.12 });
    }
  });
  b.box("trim", 0, EAVE_LOW - 0.06, side * (HOUSE.roofRun + 0.02), 12.8, 0.22, 0.04, { front });
}

/** Stage 2: siding, windows and doors, trim, roof, porch. The front closes in last for the cutaway. */
export function envelope(b: Builder): void {
  const { x0, x1, z0, z1, sill, floor1, eave, ridge, roofRun, roofSlope: slope } = HOUSE;
  for (const w of WALLS) {
    const openings = absoluteOpenings(w);
    sidingRows(b, w, sill, eave, openings);
    for (const o of openings) {
      windowUnit(b, o);
    }
  }
  for (const w of WALLS.filter((wall) => wall.axis === "z")) {
    sidingRows(b, w, eave, ridge - 0.2, [], (y) => 4 * (1 - (y - eave) / (ridge - eave)));
  }
  for (const x of [x0, x1]) {
    for (const z of [z0, z1]) {
      b.box("trim", x + (x < 0 ? -0.04 : 0.04), (sill + eave) / 2, z + (z < 0 ? -0.04 : 0.04), 0.12, eave - sill, 0.12);
    }
  }
  roofSlope(b, 1);
  roofSlope(b, -1);
  b.box("roof", 0, ridge + 0.2, 0, 12.85, 0.08, 0.5, { front: false });
  for (const x of [x0 - 0.4, x1 + 0.4]) {
    for (const side of [1, -1]) {
      b.box("trim", x, ridge - RISE / 2 + 0.12, (side * roofRun) / 2, 0.05, 0.2, RAFTER, { rotation: [side * slope, 0, 0], front: false });
    }
  }
  for (const x of [-1.5, 1.5]) {
    b.box("trim", x, (floor1 + 2.95) / 2, z1 + 1.55, 0.16, 2.95 - floor1 + 0.3, 0.16, { front: true });
  }
  b.box("concrete", 0, 0.45, z1 + 0.85, 3.6, 0.5, 1.7, { front: true });
  b.box("roof", 0, 3.05, z1 + 0.9, 3.8, 0.08, 2.0, { rotation: [0.25, 0, 0], front: true, jitter: 0.08 });
  b.box("trim", 0, 2.88, z1 + 1.62, 3.4, 0.18, 0.12, { front: true });
}
