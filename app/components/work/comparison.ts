/** The divider's position across a before/after pair, in percent from the left edge (0–100). */
export function clampPosition(value: number): number {
  return Math.min(100, Math.max(0, value));
}

/** The divider position under a pointer at clientX over an image starting at left with the given width. */
export function positionFromPointer(clientX: number, left: number, width: number): number {
  if (width <= 0) {
    return 50;
  }
  return clampPosition(((clientX - left) / width) * 100);
}

const KEY_STEPS: Readonly<Record<string, (value: number) => number>> = {
  ArrowRight: (value) => value + 5,
  ArrowUp: (value) => value + 5,
  ArrowLeft: (value) => value - 5,
  ArrowDown: (value) => value - 5,
  PageUp: (value) => value + 25,
  PageDown: (value) => value - 25,
  Home: () => 0,
  End: () => 100,
};

/** Where a key moves the divider, or null for a key the slider does not use. */
export function keyStep(key: string, value: number): number | null {
  const step = KEY_STEPS[key];
  return step === undefined ? null : clampPosition(step(value));
}
