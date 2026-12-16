/**
 * Scroll position → build progress. Progress runs 0–6: one unit per chapter after The plan, so
 * stage s builds while progress goes from s to s + 1. It follows the scroll both ways, so
 * scrolling back up takes the house back down.
 */

/** Stages with a chapter and a stage button: Foundation to Complete. */
export const STAGE_COUNT = 6;

/** How far through a chapter a stage button lands: well under way, or nearly done for Complete. */
const LANDING = 0.62;
const LANDING_LAST = 0.97;

/** Leave a little breathing room above the selected chapter on phones. */
const HEADING_INSET = 8;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** The bottom of the phone's reading pane, or the desktop editorial anchor. */
export function readingWindow(viewportHeight: number, stageHeight: number, narrow: boolean): { anchor: number; headingLine?: number } {
  if (!narrow) {
    return { anchor: viewportHeight * 0.62 };
  }
  const anchor = Math.max(0, viewportHeight - stageHeight);
  return { anchor, headingLine: Math.min(HEADING_INSET, anchor / 2) };
}

/**
 * Progress from the chapters' current viewport tops and heights (Foundation to Complete, in
 * order) and the anchor line in viewport pixels.
 */
export function progressFromChapters(tops: readonly number[], heights: readonly number[], anchor: number, headingLine?: number): number {
  let progress = 0;
  tops.forEach((top, index) => {
    const height = heights[index] ?? 0;
    if (top < anchor && height > 0) {
      const passed = anchor - top;
      // A long chapter may take several phone screens to read. Finish assembling its stage by
      // the time the heading reaches the top of the reading pane, then advance continuously
      // through the rest of its content. Short chapters and desktop retain the original pacing.
      const halfway = headingLine === undefined ? height / 2 : Math.min(height / 2, Math.max(1, anchor - headingLine));
      const fraction = passed <= halfway
        ? 0.5 * passed / halfway
        : 0.5 + 0.5 * (passed - halfway) / (height - halfway);
      progress = index + clamp01(fraction);
    }
  });
  return progress;
}

/** The stage being built at this progress: 0 (Foundation) to 5 (Complete). */
export function stageIndex(progress: number): number {
  return Math.min(STAGE_COUNT - 1, Math.max(0, Math.floor(progress)));
}

/**
 * Where to scroll the page so the chosen stage is well under way. On phones, pass `headingLine`
 * (above the sticky stage): the chapter's top lands there so its heading can be read. If the
 * chapter is shorter than the reading pane, keep the anchor within the selected chapter.
 */
export function scrollTargetForStage(
  index: number,
  chapterTop: number,
  chapterHeight: number,
  anchor: number,
  scrollY: number,
  headingLine?: number,
): number {
  if (headingLine !== undefined) {
    const top = Math.max(headingLine, anchor - chapterHeight * LANDING_LAST);
    return scrollY + chapterTop - top;
  }
  const landing = index === STAGE_COUNT - 1 ? LANDING_LAST : LANDING;
  return scrollY + chapterTop - anchor + chapterHeight * landing;
}
