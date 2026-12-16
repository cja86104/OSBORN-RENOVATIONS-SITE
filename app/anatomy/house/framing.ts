import { HOUSE, OPENINGS, type Opening, WALLS, type Wall } from "./dimensions.ts";
import { type Builder, type PieceOptions, steps } from "./pieces.ts";

/** A straight run of wall: along x at a fixed z, or along z at a fixed x. */
export type WallLine = Pick<Wall, "axis" | "c" | "a0" | "a1">;

const T = HOUSE.wallThickness;
const STUD = 0.045;
const SPACING = 0.6;

/** A box on a wall line: `along` the wall, `y` up, `across` on the fixed axis; `length` runs along the wall. */
export function wallPiece(
  b: Builder,
  material: Parameters<Builder["box"]>[0],
  w: Pick<Wall, "axis">,
  along: number,
  y: number,
  across: number,
  length: number,
  height: number,
  thickness: number,
  options?: PieceOptions,
): void {
  if (w.axis === "x") {
    b.box(material, along, y, across, length, height, thickness, options);
  } else {
    b.box(material, across, y, along, thickness, height, length, options);
  }
}

/** Plates, studs every 0.6 m, and for each opening king studs, a header, a sill and cripples. */
export function frameWall(b: Builder, w: WallLine, y0: number, y1: number, openings: readonly Opening[]): void {
  const timber = (along: number, y: number, length: number, height: number): void => {
    wallPiece(b, "timber", w, along, y, w.c, length, height, T);
  };
  const middle = (w.a0 + w.a1) / 2;
  const span = w.a1 - w.a0;
  timber(middle, y0 + STUD / 2, span, STUD);
  timber(middle, y1 - STUD / 2, span, STUD);
  timber(middle, y1 - STUD * 1.5, span, STUD);
  const studHeight = y1 - y0 - STUD * 3;
  const studY = y0 + STUD + studHeight / 2;
  const inOpening = (a: number): boolean => openings.some((o) => a > o.a - o.width / 2 - 0.06 && a < o.a + o.width / 2 + 0.06);
  for (const a of steps(w.a0 + 0.03, w.a1 - 0.02, SPACING)) {
    if (!inOpening(a)) {
      timber(a, studY, STUD, studHeight);
    }
  }
  timber(w.a1 - 0.03, studY, STUD, studHeight);
  for (const o of openings) {
    const top = y0 + o.sill + o.height;
    for (const side of [-1, 1]) {
      timber(o.a + side * (o.width / 2 + 0.03), studY, STUD, studHeight);
    }
    timber(o.a, top + 0.1, o.width + 0.1, 0.2);
    const above = y1 - STUD * 2 - (top + 0.2);
    if (above > 0.05) {
      for (const a of steps(o.a - o.width / 2 + 0.2, o.a + o.width / 2 - 0.01, 0.4)) {
        timber(a, top + 0.2 + above / 2, STUD, above);
      }
    }
    if (!o.door) {
      timber(o.a, y0 + o.sill - STUD / 2, o.width, STUD);
      const below = o.sill - STUD * 2;
      for (const a of steps(o.a - o.width / 2 + 0.2, o.a + o.width / 2 - 0.01, 0.4)) {
        timber(a, y0 + STUD + below / 2, STUD, below);
      }
    }
  }
}

function floorSystem(b: Builder, deckTop: number): void {
  const { x0, x1, z0, z1 } = HOUSE;
  const joistY = deckTop - 0.02 - 0.125;
  for (const x of steps(x0 + 0.2, x1 - 0.15, 0.4)) {
    b.box("timber", x, joistY, 0, STUD, 0.25, 7.8);
  }
  b.box("timber", 0, joistY, z1 - 0.03, 12, 0.25, STUD);
  b.box("timber", 0, joistY, z0 + 0.03, 12, 0.25, STUD);
  for (const x of steps(x0 + 1.2, x1 - 1.2, 2.4)) {
    for (const z of steps(z0 + 0.8, z1 - 0.8, 1.6)) {
      b.box("osb", x, deckTop - 0.01, z, 2.38, 0.02, 1.58, { jitter: 0.08 });
    }
  }
}

/** Stage 1: sills, both floors, all walls with their openings, partitions, ceiling joists and the roof frame. */
export function framing(b: Builder): void {
  const { x0, x1, z0, z1, sill, floor1, floor2, eave, ridge, roofRun, roofSlope } = HOUSE;
  const sills: readonly (readonly [number, number, number, number])[] = [
    [0, z1 - 0.07, 12, T],
    [0, z0 + 0.07, 12, T],
    [x0 + 0.07, 0, T, 8],
    [x1 - 0.07, 0, T, 8],
  ];
  for (const [x, z, w, d] of sills) {
    b.box("treated", x, sill - 0.025, z, w, 0.05, d);
  }
  floorSystem(b, floor1);
  for (const w of WALLS) {
    frameWall(b, w, floor1, floor2 - 0.27, OPENINGS[w.name][0]);
  }
  floorSystem(b, floor2);
  for (const w of WALLS) {
    frameWall(b, w, floor2, eave, OPENINGS[w.name][1]);
  }
  const door = (a: number): Opening => ({ a, width: 0.9, sill: 0, height: 2.05, door: true });
  frameWall(b, { axis: "x", c: -0.6, a0: x0 + T, a1: -1.2 }, floor1, floor2 - 0.27, []);
  frameWall(b, { axis: "z", c: 0, a0: z0 + T, a1: z1 - T }, floor2, eave, [door(1.6)]);
  frameWall(b, { axis: "x", c: -1.2, a0: 2.6, a1: x1 - T }, floor2, eave, [{ ...door(4.0), width: 0.8 }]);
  frameWall(b, { axis: "z", c: 2.6, a0: z0 + T, a1: -1.2 }, floor2, eave, []);
  for (const x of steps(x0 + 0.03, x1, SPACING)) {
    b.box("timber", x, eave + 0.1, 0, STUD, 0.2, 8.0);
  }
  const rise = roofRun * Math.tan(roofSlope);
  const rafter = Math.hypot(roofRun, rise);
  for (const x of steps(x0 - 0.27, x1 + 0.3, SPACING)) {
    b.box("timber", x, ridge - rise / 2, roofRun / 2, STUD, 0.2, rafter, { rotation: [roofSlope, 0, 0] });
    b.box("timber", x, ridge - rise / 2, -roofRun / 2, STUD, 0.2, rafter, { rotation: [-roofSlope, 0, 0] });
  }
  b.box("timber", 0, ridge, 0, 12.6, 0.3, 0.05);
  for (const x of [x0 + 0.07, x1 - 0.07]) {
    for (const z of steps(-3.6, 3.6, 0.4)) {
      const h = (ridge - eave) * (1 - Math.abs(z) / 4);
      if (h > 0.15) {
        b.box("timber", x, eave + h / 2, z, T, h, STUD);
      }
    }
  }
}
