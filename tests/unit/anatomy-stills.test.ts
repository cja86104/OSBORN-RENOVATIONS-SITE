import { describe, expect, it } from "vitest";
import { STILL_PROGRESS, canUse3D, stillBeat, stillFor } from "../../app/anatomy/stills.ts";
import { BEATS } from "../../app/content/anatomy.ts";

describe("when the stage uses 3D", () => {
  it("only with WebGL, without Save-Data, and unless the visitor chose stills", () => {
    expect(canUse3D({ webgl: true, saveData: false, userChoseStills: false })).toBe(true);
    expect(canUse3D({ webgl: false, saveData: false, userChoseStills: false })).toBe(false);
    expect(canUse3D({ webgl: true, saveData: true, userChoseStills: false })).toBe(false);
    expect(canUse3D({ webgl: true, saveData: false, userChoseStills: true })).toBe(false);
  });
});

describe("the still pictures", () => {
  it("has one per beat in two sizes", () => {
    for (const beat of BEATS) {
      expect(stillFor(beat.id, false)).toEqual({ src: `/anatomy/${beat.id}-720.webp`, width: 720, height: 600 });
      expect(stillFor(beat.id, true)).toEqual({ src: `/anatomy/${beat.id}-1440.webp`, width: 1440, height: 1200 });
    }
  });

  it("shows the plan before the build starts, then the stage being built", () => {
    expect(stillBeat(0)).toBe("plan");
    expect(stillBeat(0.3)).toBe("foundation");
    expect(stillBeat(3.62)).toBe("systems");
    expect(stillBeat(6)).toBe("complete");
  });

  it("is rendered where a stage button lands, each stage finished; Complete at dusk", () => {
    expect(STILL_PROGRESS).toEqual({ plan: 0, foundation: 0.62, framing: 1.62, envelope: 2.62, systems: 3.62, finishes: 4.62, complete: 6 });
  });
});
