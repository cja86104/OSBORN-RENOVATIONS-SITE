import { BEATS, type BeatId } from "../content/anatomy.ts";
import { stageIndex } from "./progress.ts";

/**
 * Still pictures of the 3D house, one per beat, rendered from the real scene by
 * `npm run stills` (scripts/render-anatomy-stills.ts) into public/anatomy/. They are shown when
 * 3D is unavailable or declined, and stage stills are added to the page by script only. The
 * separately exported house-only opening still is the sole prerendered Anatomy image.
 */

export interface Still {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

const SMALL = { width: 720, height: 600 };
const LARGE = { width: 1440, height: 1200 };

export function stillFor(beat: BeatId, wide: boolean): Still {
  const size = wide ? LARGE : SMALL;
  return { src: `/anatomy/${beat}-${String(size.width)}.webp`, ...size };
}

/** Where each still is taken: where a stage button lands (the stage complete), Complete at full dusk. */
export const STILL_PROGRESS: Readonly<Record<BeatId, number>> = {
  plan: 0,
  foundation: 0.62,
  framing: 1.62,
  envelope: 2.62,
  systems: 3.62,
  finishes: 4.62,
  complete: 6,
};

/** Below this progress nothing is built yet, so the still is the plan. */
const PLAN_UNTIL = 0.05;

/** The beat whose still matches this progress. */
export function stillBeat(progress: number): BeatId {
  if (progress < PLAN_UNTIL) {
    return "plan";
  }
  return BEATS[stageIndex(progress) + 1]?.id ?? "complete";
}

/** 3D only with WebGL, without Save-Data, and unless the visitor chose stills. */
export function canUse3D(env: { readonly webgl: boolean; readonly saveData: boolean; readonly userChoseStills: boolean }): boolean {
  return env.webgl && !env.saveData && !env.userChoseStills;
}
