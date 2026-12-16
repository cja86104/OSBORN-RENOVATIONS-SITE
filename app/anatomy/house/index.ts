import { envelope } from "./envelope.ts";
import { framing } from "./framing.ts";
import { foundation } from "./foundation.ts";
import { finishes } from "./finishes.ts";
import { type Builder, type DraftPiece, type Piece, type Stage, createBuilder, createRandom } from "./pieces.ts";
import { site } from "./site.ts";
import { systems } from "./systems.ts";

const STAGES: readonly (readonly [Stage, (b: Builder) => void])[] = [
  [0, foundation],
  [1, framing],
  [2, envelope],
  [3, systems],
  [4, finishes],
  [5, site],
];

/** How much of a stage's time goes to rising in height order; the rest is a little shuffle. */
const BY_HEIGHT = 0.78;
const SHUFFLE = 0.1;

/**
 * The whole house, every piece with its stage and its arrival order within the stage. The same
 * for the same seed, so every visitor sees the same house.
 */
export function buildHouse(seed = 7): readonly Piece[] {
  const random = createRandom(seed);
  const pieces: Piece[] = [];
  for (const [stage, build] of STAGES) {
    const builder = createBuilder(stage, random);
    build(builder);
    const heights = builder.drafts.map((draft) => draft.position[1]);
    const low = Math.min(...heights);
    const span = Math.max(0.001, Math.max(...heights) - low);
    for (const draft of builder.drafts) {
      pieces.push(withOrder(draft, draft.order ?? BY_HEIGHT * ((draft.position[1] - low) / span) + SHUFFLE * random()));
    }
  }
  return pieces;
}

function withOrder(draft: DraftPiece, order: number): Piece {
  return { ...draft, order };
}

export type { Piece, PieceKind, Stage } from "./pieces.ts";
