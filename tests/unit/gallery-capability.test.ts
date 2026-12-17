import { describe, expect, it } from "vitest";
import { type WallEnvironment, wallCapable } from "../../app/gallery/capability.ts";

const capable: WallEnvironment = { webgl2: true, reducedMotion: false, wide: true, cores: 8, memory: 8 };

describe("gallery wall capability", () => {
  it("runs the wall on a capable desktop, including when the browser hides its memory", () => {
    expect(wallCapable(capable)).toBe(true);
    expect(wallCapable({ ...capable, memory: undefined })).toBe(true);
    expect(wallCapable({ ...capable, cores: 4, memory: 4 })).toBe(true);
  });

  it("falls back to the viewer when any one condition fails", () => {
    expect(wallCapable({ ...capable, webgl2: false })).toBe(false);
    expect(wallCapable({ ...capable, reducedMotion: true })).toBe(false);
    expect(wallCapable({ ...capable, wide: false })).toBe(false);
    expect(wallCapable({ ...capable, cores: 2 })).toBe(false);
    expect(wallCapable({ ...capable, memory: 2 })).toBe(false);
  });
});
