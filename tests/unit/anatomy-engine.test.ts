import { describe, expect, it } from "vitest";
import { easeStep, shouldRender } from "../../app/anatomy/frame-policy.ts";

describe("when the 3D draws a frame", () => {
  it("draws only while something is changing, on screen, in a visible tab", () => {
    expect(shouldRender({ changing: true, visible: true, pageHidden: false })).toBe(true);
    expect(shouldRender({ changing: false, visible: true, pageHidden: false })).toBe(false);
    expect(shouldRender({ changing: true, visible: false, pageHidden: false })).toBe(false);
    expect(shouldRender({ changing: true, visible: true, pageHidden: true })).toBe(false);
  });
});

describe("how far the build moves towards the scroll position each frame", () => {
  it("depends on time, not frame rate: slow and fast devices take the same time to catch up", () => {
    const after = (frames: number, dt: number): number => {
      let current = 0;
      for (let i = 0; i < frames; i++) {
        current += (1 - current) * easeStep(dt, false);
      }
      return current;
    };
    // Half a second at 60 fps and at 10 fps.
    expect(after(30, 1000 / 60)).toBeCloseTo(after(5, 100), 3);
    expect(after(30, 1000 / 60)).toBeGreaterThan(0.9);
  });

  it("jumps straight there with reduced motion", () => {
    expect(easeStep(16, true)).toBe(1);
  });

  it("never overshoots after a long pause", () => {
    expect(easeStep(10000, false)).toBeLessThanOrEqual(1);
  });
});
