import type { Vec3 } from "./house/dimensions.ts";
import type { Piece } from "./house/pieces.ts";

/**
 * Everything that changes over the build, as pure functions of progress (0–6: stage s builds from
 * s to s + 1). Breakpoints come from the approved prototype; each stage now finishes building by
 * halfway through its chapter, so a stage button always lands on a finished stage.
 */

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/** Smoothstep from 0 at `from` to 1 at `to`. */
export function smooth(from: number, to: number, value: number): number {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

const easeOut = (t: number): number => 1 - (1 - t) ** 3;

/** The share of a chapter a stage takes to build. */
const BUILD_SPAN = 0.5;
/** How long one piece takes to arrive, as a share of its stage's build. */
const ARRIVAL = 0.2;
/** Stretches the build so the last pieces (order up to 0.88) still land by BUILD_SPAN. */
const STRETCH = 1.12;

/** How far a piece has arrived: 0 not yet, 1 in place. */
export function pieceAmount(progress: number, piece: Pick<Piece, "stage" | "order">): number {
  const local = clamp01(progress - piece.stage) / BUILD_SPAN;
  return easeOut(clamp01((local * STRETCH - piece.order) / ARRIVAL));
}

/** The front walls, front roof slope and porch open up for Systems and Finishes. */
export function cutaway(p: number): number {
  return smooth(3.0, 3.3, p) * (1 - smooth(4.92, 5.3, p));
}

export function dusk(p: number): number {
  return smooth(5.25, 6.0, p);
}

/** The systems fade as the drywall covers them. */
export function systemsOpacity(p: number): number {
  return 1 - smooth(4.25, 4.75, p);
}

/** While the systems are on show, the timber goes grey so their colours stand out. */
export function systemsFocus(p: number): number {
  return smooth(3.05, 3.4, p) * (1 - smooth(4.0, 4.4, p));
}

export function labelOpacity(p: number): number {
  return smooth(3.45, 3.75, p) * (1 - smooth(4.15, 4.4, p));
}

/** The plan is drawn from the start, fades as the walls close and returns over the open front. */
export function blueprintOpacity(p: number): number {
  return 0.62 * (1 - smooth(2.35, 2.95, p)) + 0.5 * cutaway(p);
}

export function stringLineOpacity(p: number): number {
  return 0.9 * smooth(0, 0.12, p) * (1 - smooth(1.0, 1.4, p));
}

export function lawnOpacity(p: number): number {
  return smooth(5.0, 5.5, p);
}

/** Camera keys at each stage start and the end: azimuth°, elevation°, distance, target height. */
const KEYS: readonly (readonly [number, number, number, number])[] = [
  [34, 30, 30, 2.6],
  [26, 22, 29, 3.4],
  [44, 17, 30, 4.4],
  [22, 13, 29, 3.7],
  [12, 14, 28, 3.5],
  [28, 11, 32, 4.0],
  [34, 8, 35, 3.8],
];

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const radians = (degrees: number): number => (degrees * Math.PI) / 180;

/** Where the camera stands and looks at this progress, backed off on tall, narrow screens. */
export function cameraAt(p: number, aspect: number): { readonly position: Vec3; readonly target: Vec3 } {
  const index = Math.min(KEYS.length - 2, Math.floor(clamp01(p / 6) * 6));
  const from = KEYS[index];
  const to = KEYS[index + 1];
  if (from === undefined || to === undefined) {
    throw new Error(`No camera key for progress ${String(p)}.`);
  }
  const t = smooth(0, 1, p - index);
  const [azimuth, elevation, distance, height] = from.map((value, n) => lerp(value, to[n] ?? value, t));
  const fit = (aspect < 1.1 ? (1.1 / aspect) ** 0.8 : 1) * (aspect < 0.8 ? 0.92 : 1);
  const d = (distance ?? 0) * fit;
  const az = radians(azimuth ?? 0);
  const el = radians(elevation ?? 0);
  const y = height ?? 0;
  return {
    position: [Math.sin(az) * Math.cos(el) * d, y + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d],
    target: [0, y, 0],
  };
}
