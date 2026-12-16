import { type RefObject, useEffect, useState } from "react";
import { anchorRatio, progressFromChapters } from "../../anatomy/progress.ts";

/** Chapters that drive the build carry this attribute (every stage after The plan). */
export const STAGE_CHAPTER_ATTRIBUTE = "data-stage-chapter";

/** How often the chapters' place on the page is checked for layout changes without a scroll. */
const LAYOUT_CHECK_MS = 500;

/** The anchor line in viewport pixels for the current viewport. */
export function anchorLine(): number {
  const emPx = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return innerHeight * anchorRatio(innerWidth, emPx);
}

/** The stage chapters inside `root`, in page order. */
export function stageChapters(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(`[${STAGE_CHAPTER_ATTRIBUTE}]`)];
}

/** Build progress (0–6) from where the stage chapters sit, updated on scroll and resize, once a frame. */
export function useAnatomyProgress(container: RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const root = container.current;
    if (root === null) {
      return undefined;
    }
    let frame = 0;
    let stopped = false;
    const measure = (): void => {
      frame = 0;
      const rects = stageChapters(root).map((chapter) => chapter.getBoundingClientRect());
      setProgress(progressFromChapters(rects.map((r) => r.top), rects.map((r) => r.height), anchorLine()));
    };
    const schedule = (): void => {
      if (frame === 0 && !stopped) {
        frame = requestAnimationFrame(measure);
      }
    };
    measure();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    // The chapters can move without a scroll or resize: content above them changes height when the
    // fonts arrive or text rewraps. Where they start on the page is checked twice a second (one cheap
    // read) rather than by observing the page body, whose resize observer tripped WebKit's
    // "ResizeObserver loop" error when one page replaced another.
    const layout = new ResizeObserver(schedule);
    for (const chapter of stageChapters(root)) {
      layout.observe(chapter);
    }
    const pageTop = (): number => root.getBoundingClientRect().top + scrollY;
    let lastTop = pageTop();
    const moved = setInterval(() => {
      const top = pageTop();
      if (top !== lastTop) {
        lastTop = top;
        schedule();
      }
    }, LAYOUT_CHECK_MS);
    void document.fonts.ready.then(schedule);
    return () => {
      stopped = true;
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      layout.disconnect();
      clearInterval(moved);
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
    };
  }, [container]);
  return progress;
}
