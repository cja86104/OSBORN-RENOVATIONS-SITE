/** Draw a frame only while something is changing, the stage is on screen and the tab is visible. */
export function shouldRender(state: { readonly changing: boolean; readonly visible: boolean; readonly pageHidden: boolean }): boolean {
  return state.changing && state.visible && !state.pageHidden;
}

/** Time constant of the build's catch-up: about 95% of the way in half a second, on any device. */
const CATCH_UP_MS = 160;

/** Share of the remaining distance to cover in a frame that took `dtMs`; all of it under reduced motion. */
export function easeStep(dtMs: number, reducedMotion: boolean): number {
  if (reducedMotion) {
    return 1;
  }
  return 1 - Math.exp(-Math.max(0, dtMs) / CATCH_UP_MS);
}
