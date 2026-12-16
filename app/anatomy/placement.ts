import { Euler, Matrix4, Quaternion, Vector3 } from "three";
import type { Piece } from "./house/pieces.ts";

/** How far above its place a piece starts its drop. */
const DROP = 1.8;
/** A piece starts at this share of its size and grows into place. */
const START_SCALE = 0.35;

const position = new Vector3();
const scale = new Vector3();
const rotation = new Quaternion();
const euler = new Euler();

/**
 * A piece's instance matrix when it has arrived `amount` of the way (0–1). Not arrived: zero scale.
 * Reduced motion: no drop and no growth; it appears in place as soon as it starts.
 */
export function pieceMatrix(piece: Piece, amount: number, reducedMotion: boolean, target = new Matrix4()): Matrix4 {
  if (amount <= 0) {
    return target.makeScale(0, 0, 0);
  }
  const arrived = reducedMotion ? 1 : amount;
  const grow = START_SCALE + (1 - START_SCALE) * arrived;
  position.set(piece.position[0], piece.position[1] + (1 - arrived) * DROP, piece.position[2]);
  scale.set(piece.size[0] * grow, piece.size[1] * grow, piece.size[2] * grow);
  rotation.setFromEuler(euler.set(piece.rotation[0], piece.rotation[1], piece.rotation[2]));
  return target.compose(position, rotation, scale);
}
