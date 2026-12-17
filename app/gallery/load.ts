/** The only way the page reaches the wall: a separate chunk (three.js and the wall), loaded on demand. */
export function loadWallEngine(): Promise<typeof import("./engine.ts")> {
  return import("./engine.ts");
}
