import { type RefObject, useEffect, useState } from "react";
import { anchorRatio, progressFromChapters } from "../../anatomy/progress.ts";

/** Chapters that drive the build carry this attribute (every stage after The plan). */
export const STAGE_CHAPTER_ATTRIBUTE = "data-stage-chapter";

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
    const measure = (): void => {
      frame = 0;
      const rects = stageChapters(root).map((chapter) => chapter.getBoundingClientRect());
      setProgress(progressFromChapters(rects.map((r) => r.top), rects.map((r) => r.height), anchorLine()));
    };
    const schedule = (): void => {
      if (frame === 0) {
        frame = requestAnimationFrame(measure);
      }
    };
    measure();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
    };
  }, [container]);
  return progress;
}
