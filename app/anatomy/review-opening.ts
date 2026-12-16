import { ACESFilmicToneMapping, InstancedMesh, Mesh, PCFShadowMap, SRGBColorSpace, WebGLRenderer } from "three";
import { buildHouse } from "./house/index.ts";
import { createAnatomyScene, type AnatomyScene } from "./scene.ts";
import { STILL_PROGRESS } from "./stills.ts";

/** Review/export only. Keep the completed model's original geometry, material tints and dusk
 * lighting, but hide its surroundings and construction stakes. The attached step and porch lamps
 * are part of the house and stay visible. No changes to the live Anatomy scene or engine. */
export function createOpeningScene(aspect: number): AnatomyScene {
  const anatomy = createAnatomyScene(buildHouse());
  anatomy.applyProgress(STILL_PROGRESS.complete, { reducedMotion: true, aspect });
  for (const { mesh, pieces } of anatomy.groups) {
    const piece = pieces[0];
    if (piece === undefined) throw new Error("Empty house instance group.");
    if (piece.stage === 5 && piece.material !== "concrete" && piece.material !== "lamp") mesh.visible = false;
    if (piece.stage === 0 && (piece.material === "timber" || piece.material === "flag")) mesh.visible = false;
  }
  // The only non-instanced meshes in this scene are the ground and lawn planes.
  anatomy.scene.traverse((object) => {
    if (object instanceof Mesh && !(object instanceof InstancedMesh)) object.visible = false;
  });
  anatomy.camera.aspect = aspect;
  anatomy.camera.zoom = 1.2;
  anatomy.camera.updateProjectionMatrix();
  return anatomy;
}

/** Render the house-only variant to a transparent canvas for the stills export. This module
 * is reachable solely through the local review route, not the public website. */
export function renderOpening(host: HTMLElement): () => void {
  const width = Math.max(1, host.clientWidth);
  const height = Math.max(1, host.clientHeight);
  const anatomy = createOpeningScene(width / height);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  anatomy.setShadowSize(2048);
  const dispose = (): void => {
    anatomy.dispose();
    renderer.dispose();
    if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
    renderer.domElement.remove();
  };
  try {
    renderer.render(anatomy.scene, anatomy.camera);
    host.appendChild(renderer.domElement);
  } catch (error: unknown) {
    dispose();
    throw error;
  }
  return dispose;
}
