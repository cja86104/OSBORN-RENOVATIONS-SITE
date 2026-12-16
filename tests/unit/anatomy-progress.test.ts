import { describe, expect, it } from "vitest";
import { STAGE_COUNT, anchorRatio, progressFromChapters, scrollTargetForStage, stageIndex } from "../../app/anatomy/progress.ts";

const H = 800;
/** Six chapters stacked one after another, the first starting `start` px from the top of the page. */
function topsAt(scrollY: number, start = 1000): number[] {
  return Array.from({ length: STAGE_COUNT }, (_, i) => start + i * H - scrollY);
}
const HEIGHTS = Array.from({ length: STAGE_COUNT }, () => H);

describe("build progress from the chapters' positions", () => {
  it("is 0 before the first chapter reaches the anchor line", () => {
    expect(progressFromChapters([900, 1700], [H, H], 500)).toBe(0);
  });

  it("counts a chapter that has fully passed the anchor as one whole stage", () => {
    expect(progressFromChapters([-300, 500], [H, H], 500)).toBe(1);
  });

  it("moves through a chapter in proportion", () => {
    expect(progressFromChapters([100, 900], [H, H], 500)).toBe(0.5);
  });

  it("is 6 once every chapter has passed", () => {
    expect(progressFromChapters(topsAt(10000), HEIGHTS, 500)).toBe(6);
  });

  it("follows the scroll back down as well as up", () => {
    const anchor = 500;
    const down = progressFromChapters(topsAt(2600), HEIGHTS, anchor);
    const up = progressFromChapters(topsAt(1400), HEIGHTS, anchor);
    expect(down).toBeGreaterThan(up);
  });
});

describe("stage index", () => {
  it("is the whole stage, never past Complete", () => {
    expect(stageIndex(6)).toBe(5);
    expect(stageIndex(-1)).toBe(0);
    expect(stageIndex(3.99)).toBe(3);
    expect(stageIndex(0)).toBe(0);
  });
});

describe("anchor line", () => {
  it("sits at the bottom of the screen on phones, where the chapters scroll up under the stage", () => {
    expect(anchorRatio(390, 16)).toBe(1);
    expect(anchorRatio(1280, 16)).toBe(0.62);
    expect(anchorRatio(1000, 20)).toBe(1);
  });
});

describe("stage buttons", () => {
  it("scroll so the chosen stage is well under way", () => {
    const anchor = 500;
    for (let index = 0; index < STAGE_COUNT; index++) {
      const before = 300;
      const tops = topsAt(before);
      const target = scrollTargetForStage(index, tops[index] ?? 0, H, anchor, before);
      const progress = progressFromChapters(topsAt(target), HEIGHTS, anchor);
      expect(progress).toBeCloseTo(index + (index === STAGE_COUNT - 1 ? 0.97 : 0.62), 5);
    }
  });

  it("on phones, land with the chapter's heading just below the stage and the stage at least half built", () => {
    const viewport = 844;
    const anchor = viewport; // phones: anchor ratio 1
    const headingLine = viewport * 0.58 + 8;
    const height = viewport * 0.72;
    const heights = Array.from({ length: STAGE_COUNT }, () => height);
    const tops = (scrollY: number): number[] => Array.from({ length: STAGE_COUNT }, (_, i) => 1500 + i * height - scrollY);
    for (let index = 0; index < STAGE_COUNT; index++) {
      const before = 200;
      const target = scrollTargetForStage(index, tops(before)[index] ?? 0, height, anchor, before, headingLine);
      expect(tops(target)[index]).toBeCloseTo(headingLine, 5);
      expect(progressFromChapters(tops(target), heights, anchor)).toBeGreaterThanOrEqual(index + 0.5);
    }
  });
});
