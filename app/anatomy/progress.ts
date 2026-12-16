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

/** Phones (below 56em) read the chapters under a stage that fills the top of the screen. */
const NARROW_EM = 56;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * The anchor line, as a fraction of the viewport height, that chapters cross as they scroll. On
 * phones it is the bottom edge: a stage builds as its chapter rises into view under the stage.
 */
export function anchorRatio(viewportWidth: number, emPx: number): number {
  return viewportWidth < NARROW_EM * emPx ? 1 : 0.62;
}

/**
 * Progress from the chapters' current viewport tops and heights (Foundation to Complete, in
 * order) and the anchor line in viewport pixels.
 */
export function progressFromChapters(tops: readonly number[], heights: readonly number[], anchor: number): number {
  let progress = 0;
  tops.forEach((top, index) => {
    const height = heights[index] ?? 0;
    if (top < anchor && height > 0) {
      progress = index + clamp01((anchor - top) / height);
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
 * (just below the sticky stage): the chapter's top lands there so its heading can be read.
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
    return scrollY + chapterTop - headingLine;
  }
  const landing = index === STAGE_COUNT - 1 ? LANDING_LAST : LANDING;
  return scrollY + chapterTop - anchor + chapterHeight * landing;
}
