import { describe, expect, it } from "vitest";
import { STAGE_COUNT, readingWindow, progressFromChapters, scrollTargetForStage, stageIndex } from "../../app/anatomy/progress.ts";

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
  it("sits at the top of the bottom-pinned stage on phones and remains at 62% on desktop", () => {
    expect(readingWindow(800, 384, true)).toEqual({ anchor: 416, headingLine: 8 });
    expect(readingWindow(800, 800, false)).toEqual({ anchor: 496 });
    expect(readingWindow(390, 187, true)).toEqual({ anchor: 203, headingLine: 8 });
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

  it("on phones, lands long chapters at the top of the reading pane with the stage at least half built", () => {
    const viewport = 844;
    const { anchor, headingLine } = readingWindow(viewport, viewport * 0.48, true);
    const height = 1000;
    const heights = Array.from({ length: STAGE_COUNT }, () => height);
    const tops = (scrollY: number): number[] => Array.from({ length: STAGE_COUNT }, (_, i) => 1500 + i * height - scrollY);
    for (let index = 0; index < STAGE_COUNT; index++) {
      const before = 200;
      const target = scrollTargetForStage(index, tops(before)[index] ?? 0, height, anchor, before, headingLine);
      expect(tops(target)[index]).toBeCloseTo(8, 5);
      expect(progressFromChapters(tops(target), heights, anchor, headingLine)).toBeCloseTo(index + 0.5);
    }
  });

  it("keeps the selected short chapter at the anchor rather than jumping to the next one", () => {
    const { anchor, headingLine } = readingWindow(844, 405, true);
    const height = 260;
    const target = scrollTargetForStage(0, 900, height, anchor, 0, headingLine);
    expect(progressFromChapters([900 - target, 1160 - target], [height, height], anchor, headingLine)).toBeCloseTo(0.97);
  });

  it("progresses continuously and reversibly while reading a long phone chapter", () => {
    const { anchor, headingLine } = readingWindow(568, 273, true);
    const values = [295, 200, 8, -100, -500, -705].map((top) => progressFromChapters([top], [1000], anchor, headingLine));
    expect(values[0]).toBe(0);
    expect(values[2]).toBeCloseTo(0.5);
    expect(values[5]).toBe(1);
    expect(values).toEqual([...values].sort((a, b) => a - b));
  });
});
