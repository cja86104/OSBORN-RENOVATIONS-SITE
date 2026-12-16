import { OPENINGS, WALLS, type Wall } from "../../anatomy/house/dimensions.ts";

export type PlanPoint = readonly [number, number];
interface PlanLine {
  readonly start: PlanPoint;
  readonly end: PlanPoint;
}
interface PlanOpening extends PlanLine {
  readonly door: boolean;
}

/** Orthographic projection of the same external walls and openings used by the 3D house. */
export function planGeometry(floor: 0 | 1): { readonly walls: readonly PlanLine[]; readonly openings: readonly PlanOpening[] } {
  const walls: PlanLine[] = [];
  const openings: PlanOpening[] = [];
  const point = (wall: Wall, a: number): PlanPoint => wall.axis === "x" ? [a, wall.c] : [wall.c, a];
  for (const wall of WALLS) {
    let last = wall.a0;
    for (const opening of [...OPENINGS[wall.name][floor]].sort((a, b) => a.a - b.a)) {
      const start = opening.a - opening.width / 2;
      const end = opening.a + opening.width / 2;
      if (start > last) {
        walls.push({ start: point(wall, last), end: point(wall, start) });
      }
      openings.push({ start: point(wall, start), end: point(wall, end), door: opening.door });
      last = end;
    }
    if (last < wall.a1) {
      walls.push({ start: point(wall, last), end: point(wall, wall.a1) });
    }
  }
  return { walls, openings };
}
