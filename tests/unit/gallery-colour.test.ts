import { describe, expect, it } from "vitest";
import { tokenColour } from "../../app/gallery/colour.ts";

describe("gallery frame colours", () => {
  it("keep a design token's exact value: the frame shader outputs them as they are", () => {
    const graphite = tokenColour(" #242526 ");
    expect(graphite.r).toBeCloseTo(0x24 / 255, 6);
    expect(graphite.g).toBeCloseTo(0x25 / 255, 6);
    expect(graphite.b).toBeCloseTo(0x26 / 255, 6);
    expect(tokenColour("#b4b6b2").r).toBeCloseTo(0xb4 / 255, 6);
  });
});
