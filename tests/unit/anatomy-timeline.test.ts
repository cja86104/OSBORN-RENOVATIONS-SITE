import { describe, expect, it } from "vitest";
import { buildHouse } from "../../app/anatomy/house/index.ts";
import {
  blueprintOpacity,
  cameraAt,
  cutaway,
  dusk,
  labelOpacity,
  lawnOpacity,
  pieceAmount,
  stringLineOpacity,
  systemsFocus,
  systemsOpacity,
} from "../../app/anatomy/timeline.ts";

const house = buildHouse();

describe("each piece's arrival", () => {
  it("has not started at the start of its stage", () => {
    for (const piece of house) {
      expect(pieceAmount(piece.stage, piece)).toBe(0);
    }
  });

  it("is in place by halfway through its stage's chapter, so a stage button always lands on a finished stage", () => {
    for (const piece of house) {
      expect(pieceAmount(piece.stage + 0.5, piece)).toBe(1);
      expect(pieceAmount(6, piece)).toBe(1);
    }
  });

  it("only ever moves forward as the visitor scrolls on", () => {
    for (const piece of house.filter((_, i) => i % 50 === 0)) {
      let previous = 0;
      for (let progress = 0; progress <= 6; progress += 0.01) {
        const amount = pieceAmount(progress, piece);
        expect(amount).toBeGreaterThanOrEqual(previous);
        previous = amount;
      }
    }
  });
});

describe("the timeline", () => {
  it("opens the front for the systems and closes it as the house completes", () => {
    expect(cutaway(2.9)).toBe(0);
    expect(cutaway(3.2)).toBeGreaterThan(0);
    expect(cutaway(3.2)).toBeLessThan(1);
    expect(cutaway(4)).toBe(1);
    expect(cutaway(5.4)).toBe(0);
  });

  it("brings dusk at the end only", () => {
    expect(dusk(5.2)).toBe(0);
    expect(dusk(5.6)).toBeGreaterThan(0);
    expect(dusk(6)).toBe(1);
  });

  it("shows the systems until the finishes cover them, and greys the frame while they are on show", () => {
    expect(systemsOpacity(4.2)).toBe(1);
    expect(systemsOpacity(4.8)).toBe(0);
    expect(systemsFocus(3)).toBe(0);
    expect(systemsFocus(3.7)).toBe(1);
    expect(systemsFocus(4.5)).toBe(0);
  });

  it("labels the systems only while they are on show, fully by the time they are built", () => {
    expect(labelOpacity(3.25)).toBe(0);
    expect(labelOpacity(3.5)).toBe(1);
    expect(labelOpacity(3.62)).toBe(1);
    expect(labelOpacity(4.5)).toBe(0);
  });

  it("draws the blueprint first, fades it as the walls close and brings it back over the open front", () => {
    expect(blueprintOpacity(0)).toBeCloseTo(0.62, 5);
    expect(blueprintOpacity(3)).toBe(0);
    expect(blueprintOpacity(4)).toBeCloseTo(0.5, 5);
    expect(blueprintOpacity(6)).toBe(0);
  });

  it("puts up the string lines with the stakes and takes them down once framing starts", () => {
    expect(stringLineOpacity(0)).toBe(0);
    expect(stringLineOpacity(0.5)).toBeGreaterThan(0);
    expect(stringLineOpacity(1.5)).toBe(0);
  });

  it("grows the lawn only at the end", () => {
    expect(lawnOpacity(4.9)).toBe(0);
    expect(lawnOpacity(5.6)).toBe(1);
  });
});

describe("the camera", () => {
  const distance = (p: number, aspect: number): number => {
    const { position, target } = cameraAt(p, aspect);
    return Math.hypot(position[0] - target[0], position[1] - target[1], position[2] - target[2]);
  };

  it("stands farther back on tall, narrow screens so the whole house fits", () => {
    for (const p of [0, 2.5, 3.7, 6]) {
      expect(distance(p, 0.6)).toBeGreaterThan(distance(p, 1.6));
    }
  });

  it("follows the approved camera keys at each stage start", () => {
    const { position, target } = cameraAt(0, 1.6);
    expect(target).toEqual([0, 2.6, 0]);
    expect(distance(0, 1.6)).toBeCloseTo(30, 5);
    expect(position[1]).toBeGreaterThan(target[1]);
  });
});
