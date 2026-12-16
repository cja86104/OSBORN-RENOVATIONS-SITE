/**
 * The house in the Anatomy of a Build, in metres: a two-storey house 12 × 8 with a gable roof
 * along x, front facing +z, ground at y = 0. Taken from the approved prototype
 * (docs/design/2026-12-15-phase-04-prototype/).
 */
export type Vec3 = readonly [number, number, number];

export interface Opening {
  /** Centre along the wall. */
  readonly a: number;
  readonly width: number;
  /** Bottom, measured from the floor of its storey. */
  readonly sill: number;
  readonly height: number;
  readonly door: boolean;
}

export type WallName = "front" | "back" | "left" | "right";

export interface Wall {
  readonly name: WallName;
  /** "x": the wall runs along x at a fixed z; "z": along z at a fixed x. */
  readonly axis: "x" | "z";
  /** The wall's centre line, on the fixed axis. */
  readonly c: number;
  readonly a0: number;
  readonly a1: number;
  /** +1 or -1: which way is outside, on the fixed axis. */
  readonly out: 1 | -1;
}

const WALL_T = 0.14;
const RIDGE = 8.79;
const EAVE = 6.19;

export interface HouseDimensions {
  readonly x0: number;
  readonly x1: number;
  readonly z0: number;
  readonly z1: number;
  readonly sill: number;
  readonly floor1: number;
  readonly floor2: number;
  readonly eave: number;
  readonly ridge: number;
  readonly wallThickness: number;
  readonly roofRun: number;
  readonly roofSlope: number;
}

export const HOUSE: HouseDimensions = {
  x0: -6,
  x1: 6,
  z0: -4,
  z1: 4,
  /** Top of the foundation walls. */
  sill: 0.65,
  /** Top of the first and second floor decks. */
  floor1: 0.92,
  floor2: 3.69,
  eave: EAVE,
  ridge: RIDGE,
  wallThickness: WALL_T,
  /** Rafter run from the ridge to the eave edge, past the wall by 0.3 m. */
  roofRun: 4.3,
  roofSlope: Math.atan2(RIDGE - EAVE, 4),
};

export const WALLS: readonly Wall[] = [
  { name: "front", axis: "x", c: HOUSE.z1 - WALL_T / 2, a0: HOUSE.x0, a1: HOUSE.x1, out: 1 },
  { name: "back", axis: "x", c: HOUSE.z0 + WALL_T / 2, a0: HOUSE.x0, a1: HOUSE.x1, out: -1 },
  { name: "left", axis: "z", c: HOUSE.x0 + WALL_T / 2, a0: HOUSE.z0, a1: HOUSE.z1, out: -1 },
  { name: "right", axis: "z", c: HOUSE.x1 - WALL_T / 2, a0: HOUSE.z0, a1: HOUSE.z1, out: 1 },
];

const pane = (a: number, width: number, sill: number, height: number): Opening => ({ a, width, sill, height, door: false });

/** Openings per wall: [first floor, second floor]. */
export const OPENINGS: Readonly<Record<WallName, readonly [readonly Opening[], readonly Opening[]]>> = {
  front: [
    [{ a: 0, width: 1.0, sill: 0, height: 2.1, door: true }, pane(-3.4, 1.5, 0.85, 1.45), pane(3.4, 1.5, 0.85, 1.45)],
    [pane(-3.4, 1.3, 0.85, 1.35), pane(0, 0.9, 0.85, 1.35), pane(3.4, 1.3, 0.85, 1.35)],
  ],
  back: [
    [pane(-3.4, 1.5, 0.85, 1.45), pane(3.2, 2.2, 1.05, 1.2)],
    [pane(-3.4, 1.3, 0.85, 1.35), pane(4.2, 0.8, 1.3, 0.9)],
  ],
  left: [[pane(0.6, 1.3, 0.85, 1.45)], [pane(0, 1.1, 0.85, 1.35)]],
  right: [[pane(0.6, 1.3, 0.85, 1.45)], [pane(0, 1.1, 0.85, 1.35)]],
};

/** An opening placed on its wall, with absolute along-wall and height bounds. */
export interface PlacedOpening extends Opening {
  readonly wall: Wall;
  readonly a0: number;
  readonly a1: number;
  readonly y0: number;
  readonly y1: number;
}

/** Every window and door, placed on its wall. */
export function absoluteOpenings(wall?: Wall): readonly PlacedOpening[] {
  const walls = wall === undefined ? WALLS : [wall];
  return walls.flatMap((w) =>
    OPENINGS[w.name].flatMap((storey, floor) =>
      storey.map((o) => {
        const y0 = (floor === 0 ? HOUSE.floor1 : HOUSE.floor2) + o.sill;
        return { ...o, wall: w, a0: o.a - o.width / 2, a1: o.a + o.width / 2, y0, y1: y0 + o.height };
      }),
    ),
  );
}

/** A point on a wall's face, `offset` metres outside its centre line. */
export function onWall(w: Wall, along: number, y: number, offset: number): Vec3 {
  const fixed = w.c + w.out * offset;
  return w.axis === "x" ? [along, y, fixed] : [fixed, y, along];
}
