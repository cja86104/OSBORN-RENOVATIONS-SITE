import type { MaterialKey } from "../palette.ts";
import type { Vec3 } from "./dimensions.ts";

/** 0 Foundation, 1 Framing, 2 Roof and walls, 3 Systems, 4 Finishes, 5 Complete. */
export type Stage = 0 | 1 | 2 | 3 | 4 | 5;
export type PieceKind = "box" | "cyl" | "cone" | "ball";

/** One part of the house: a unit shape scaled to `size`, rotated (XYZ Euler) and placed at `position`. */
export interface Piece {
  readonly stage: Stage;
  readonly material: MaterialKey;
  readonly kind: PieceKind;
  readonly position: Vec3;
  readonly size: Vec3;
  readonly rotation: Vec3;
  /** Front walls, front roof slope and porch: they open up for the cutaway. */
  readonly front: boolean;
  /** Plumbing, electrical and heating: shown in the cutaway, covered by the finishes. */
  readonly system: boolean;
  /** When the piece arrives within its stage, 0–1. */
  readonly order: number;
  /** How far its shade may vary from the material colour, so repeated parts don't look printed. */
  readonly jitter: number;
}

export interface PieceOptions {
  readonly rotation?: Vec3;
  readonly front?: boolean;
  /** Arrival within the stage, 0–0.9; by default pieces rise in order of height. */
  readonly order?: number;
  readonly jitter?: number;
}

/** A piece before its stage's build order is worked out. */
export interface DraftPiece extends Omit<Piece, "order"> {
  readonly order: number | null;
}

export interface Builder {
  readonly stage: Stage;
  readonly random: () => number;
  add(material: MaterialKey, kind: PieceKind, position: Vec3, size: Vec3, options?: PieceOptions): void;
  box(material: MaterialKey, x: number, y: number, z: number, w: number, h: number, d: number, options?: PieceOptions): void;
  readonly drafts: DraftPiece[];
}

const DEFAULT_JITTER = 0.05;
/** Roof and walls: anything past this z is on the front and opens up for the cutaway. */
const FRONT_Z = 3.6;

/** Deterministic Park–Miller generator, so the house is the same on every visit. */
export function createRandom(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) {
    state += 2147483646;
  }
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

export function createBuilder(stage: Stage, random: () => number): Builder {
  const drafts: DraftPiece[] = [];
  const add = (material: MaterialKey, kind: PieceKind, position: Vec3, size: Vec3, options: PieceOptions = {}): void => {
    drafts.push({
      stage,
      material,
      kind,
      position,
      size,
      rotation: options.rotation ?? [0, 0, 0],
      front: options.front ?? (stage === 2 && position[2] > FRONT_Z),
      system: stage === 3,
      order: options.order ?? null,
      jitter: options.jitter ?? DEFAULT_JITTER,
    });
  };
  return {
    stage,
    random,
    drafts,
    add,
    box: (material, x, y, z, w, h, d, options) => {
      add(material, "box", [x, y, z], [w, h, d], options);
    },
  };
}

/** Evenly spaced values from `from` to `to` (inclusive, within floating-point tolerance). */
export function steps(from: number, to: number, step: number): number[] {
  const count = Math.floor((to - from) / step + 1e-6) + 1;
  return Array.from({ length: Math.max(0, count) }, (_, i) => from + i * step);
}

/**
 * Euler rotation (XYZ) that turns a unit cylinder's +Y axis to run from `a` to `b`. Pipes and
 * wires run in a plane of the house, so the direction must have no x or no z component.
 */
export function alongSegment(a: Vec3, b: Vec3): { readonly position: Vec3; readonly length: number; readonly rotation: Vec3 } {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const length = Math.hypot(dx, dy, dz);
  const position: Vec3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  if (Math.abs(dx) < 1e-9) {
    return { position, length, rotation: [Math.atan2(dz, dy), 0, 0] };
  }
  if (Math.abs(dz) < 1e-9) {
    return { position, length, rotation: [0, 0, -Math.atan2(dx, dy)] };
  }
  throw new Error(`A run must lie in a plane of the house: (${a.join(", ")}) to (${b.join(", ")}).`);
}
