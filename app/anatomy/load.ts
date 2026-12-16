/** The only way the page reaches the 3D code: a separate chunk (three.js and the scene), loaded on demand. */
export function loadAnatomyEngine(): Promise<typeof import("./engine.ts")> {
  return import("./engine.ts");
}
