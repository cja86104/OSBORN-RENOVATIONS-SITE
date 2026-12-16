import {
  BoxGeometry,
  BufferGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DataTexture,
  DirectionalLight,
  Float32BufferAttribute,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  RGBAFormat,
  Scene,
} from "three";
import { blueprintLines } from "./house/blueprint.ts";
import { HOUSE, type Vec3 } from "./house/dimensions.ts";
import { type Piece, type PieceKind, createRandom } from "./house/pieces.ts";
import { SYSTEM_LABEL_ANCHORS } from "./house/systems.ts";
import {
  BLUEPRINT_CHALK,
  GREY_DECK,
  GREY_FRAME,
  GROUND,
  LAWN,
  type MaterialKey,
  PALETTE,
  SKY_DAY as SKY_DAY_COLOUR,
  SKY_DUSK as SKY_DUSK_COLOUR,
  SKY_GROUND,
  SUN_DAY as SUN_DAY_COLOUR,
  SUN_DUSK as SUN_DUSK_COLOUR,
  WARM_LIGHT as WARM_LIGHT_COLOUR,
} from "./palette.ts";
import { pieceMatrix } from "./placement.ts";
import {
  blueprintOpacity,
  cameraAt,
  cutaway,
  dusk,
  lawnOpacity,
  pieceAmount,
  stringLineOpacity,
  systemsFocus,
  systemsOpacity,
} from "./timeline.ts";

export interface InstanceGroup {
  readonly mesh: InstancedMesh;
  /** The pieces in instance order. */
  readonly pieces: readonly Piece[];
}

export interface ApplyOptions {
  readonly reducedMotion: boolean;
  readonly aspect: number;
}

export interface AnatomyScene {
  readonly scene: Scene;
  readonly camera: PerspectiveCamera;
  readonly groups: readonly InstanceGroup[];
  applyProgress(progress: number, options: ApplyOptions): void;
  setShadowSize(size: 1024 | 2048): void;
  labelAnchors(): readonly { readonly id: "plumbing" | "electrical" | "air"; readonly position: Vec3 }[];
  dispose(): void;
}

const GLASS_GLOW = 2.4;
const LAMP_GLOW = 4;
const SYSTEM_GLOW = 0.35;
const WARM_LIGHT = 9;
/**
 * The sky light carries what an environment map would: no reflection map is generated, because
 * preparing one blocked the page for about a second on slow devices (Phase 4, Task 7).
 */
const SKY_LIGHT = 2.3;
const SKY_DAY = new Color(SKY_DAY_COLOUR);
const SKY_DUSK = new Color(SKY_DUSK_COLOUR);
const SUN_DAY = new Color(SUN_DAY_COLOUR);
const SUN_DUSK = new Color(SUN_DUSK_COLOUR);
const GREY_FRAME_COLOUR = new Color(GREY_FRAME);
const GREY_DECK_COLOUR = new Color(GREY_DECK);

function material(key: MaterialKey): MeshStandardMaterial {
  const spec = PALETTE[key];
  const m = new MeshStandardMaterial({ color: spec.color, roughness: spec.roughness, metalness: spec.metalness });
  if (spec.emissive !== undefined) {
    m.emissive.setHex(spec.emissive);
    m.emissiveIntensity = 0;
  }
  m.transparent = spec.transparent ?? false;
  m.opacity = spec.opacity ?? 1;
  return m;
}

/** A soft round fade, so the ground melts into the page instead of ending at a square edge. */
function radialFade(size = 128): DataTexture {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot(x - size / 2, y - size / 2) / (size / 2);
      const v = Math.round(255 * Math.min(1, Math.max(0, (1 - r) / 0.45)));
      data.set([v, v, v, 255], (y * size + x) * 4);
    }
  }
  const texture = new DataTexture(data, size, size, RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}

function lines(segments: readonly (readonly [Vec3, Vec3])[]): BufferGeometry {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(segments.flatMap(([a, b]) => [...a, ...b]), 3));
  return geometry;
}

/** The 3D house: instanced pieces, blueprint, site, lights and camera, driven by one progress value. */
export function createAnatomyScene(pieces: readonly Piece[]): AnatomyScene {
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 300);
  const geometries: Readonly<Record<PieceKind, BufferGeometry>> = {
    box: new BoxGeometry(1, 1, 1),
    cyl: new CylinderGeometry(0.5, 0.5, 1, 12),
    cone: new ConeGeometry(0.5, 1, 9),
    ball: new IcosahedronGeometry(0.5, 1),
  };
  const materials = new Map<MaterialKey, MeshStandardMaterial>();
  const frontMaterials = new Map<MaterialKey, MeshStandardMaterial>();
  const materialFor = (key: MaterialKey, front: boolean): MeshStandardMaterial => {
    const cache = front ? frontMaterials : materials;
    let m = cache.get(key);
    if (m === undefined) {
      m = material(key);
      if (front) {
        m.transparent = true;
      }
      cache.set(key, m);
    }
    return m;
  };

  // Group pieces into instanced meshes by stage, material, shape and cutaway.
  const byKey = new Map<string, Piece[]>();
  for (const piece of pieces) {
    const key = `${String(piece.stage)}|${piece.material}|${piece.kind}|${piece.front ? "front" : ""}`;
    const list = byKey.get(key) ?? [];
    list.push(piece);
    byKey.set(key, list);
  }
  const tint = new Color();
  const random = createRandom(11);
  const groups: InstanceGroup[] = [...byKey.values()].map((list) => {
    const first = list[0];
    if (first === undefined) {
      throw new Error("Empty piece group.");
    }
    const mesh = new InstancedMesh(geometries[first.kind], materialFor(first.material, first.front), list.length);
    mesh.castShadow = first.material !== "glass";
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    list.forEach((piece, i) => {
      const j = (random() - 0.5) * 2 * piece.jitter;
      mesh.setColorAt(i, tint.setRGB(1 + j, 1 + j * 0.9, 1 + j * 0.8));
    });
    scene.add(mesh);
    return { mesh, pieces: list };
  });

  // Blueprint and string lines.
  const blueprintMaterial = new LineDashedMaterial({ color: BLUEPRINT_CHALK, dashSize: 0.28, gapSize: 0.16, transparent: true, depthWrite: false });
  const blueprint = new LineSegments(lines(blueprintLines()), blueprintMaterial);
  blueprint.computeLineDistances();
  blueprint.renderOrder = 2;
  const { x0, x1, z0, z1 } = HOUSE;
  const stringMaterial = new LineBasicMaterial({ color: PALETTE.flag.color, transparent: true, opacity: 0 });
  const strings = new LineSegments(
    lines([
      [[x0 - 0.8, 0.55, z0], [x1 + 0.8, 0.55, z0]],
      [[x0 - 0.8, 0.55, z1], [x1 + 0.8, 0.55, z1]],
      [[x0, 0.55, z0 - 0.8], [x0, 0.55, z1 + 0.8]],
      [[x1, 0.55, z0 - 0.8], [x1, 0.55, z1 + 0.8]],
    ]),
    stringMaterial,
  );
  scene.add(blueprint, strings);

  // Ground and lawn, fading into the page.
  const fade = radialFade();
  const groundMaterial = new MeshStandardMaterial({ color: GROUND, roughness: 1, alphaMap: fade, transparent: true });
  const ground = new Mesh(new PlaneGeometry(44, 44), groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  const lawnMaterial = new MeshStandardMaterial({ color: LAWN, roughness: 1, alphaMap: fade, transparent: true, opacity: 0 });
  const lawn = new Mesh(new PlaneGeometry(40, 40), lawnMaterial);
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.y = 0.01;
  lawn.receiveShadow = true;
  scene.add(ground, lawn);

  // Lights: sky, sun with shadows, and warm lights inside for dusk.
  const sky = new HemisphereLight(SKY_DAY, SKY_GROUND, SKY_LIGHT);
  const sun = new DirectionalLight(SUN_DAY, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  const warm = ([[-2.6, 2.4, 0.6], [3.4, 2.6, -1.8], [-2.4, 5.2, -1.6], [3.6, 5.2, -2.4], [0.9, 2.5, 4.7]] satisfies Vec3[]).map((p) => {
    const light = new PointLight(WARM_LIGHT_COLOUR, 0, 9, 1.6);
    light.position.set(p[0], p[1], p[2]);
    return light;
  });
  scene.add(sky, sun, sun.target, ...warm);

  const timber = materialFor("timber", false);
  const osb = materialFor("osb", false);
  const timberColour = new Color(PALETTE.timber.color);
  const osbColour = new Color(PALETTE.osb.color);
  const systemKeys: readonly MaterialKey[] = [...new Set(pieces.filter((p) => p.system).map((p) => p.material))];
  const lastAmounts = new Map<InstanceGroup, string>();
  const matrix = new Matrix4();

  const applyProgress = (progress: number, { reducedMotion, aspect }: ApplyOptions): void => {
    for (const group of groups) {
      const stage = group.pieces[0]?.stage ?? 0;
      const local = Math.min(1, Math.max(0, progress - stage));
      const key = `${String(local)}|${String(reducedMotion)}`;
      if (lastAmounts.get(group) === key) {
        continue;
      }
      lastAmounts.set(group, key);
      group.pieces.forEach((piece, i) => {
        group.mesh.setMatrixAt(i, pieceMatrix(piece, pieceAmount(progress, piece), reducedMotion, matrix));
      });
      group.mesh.instanceMatrix.needsUpdate = true;
      group.mesh.visible = local > 0;
    }

    const open = cutaway(progress);
    const evening = dusk(progress);
    const shown = systemsOpacity(progress);
    const focus = systemsFocus(progress);
    for (const key of systemKeys) {
      const m = materialFor(key, false);
      m.opacity = shown;
      m.depthWrite = shown > 0.98;
      m.visible = shown > 0.01;
      m.emissiveIntensity = SYSTEM_GLOW;
    }
    timber.color.copy(timberColour).lerp(GREY_FRAME_COLOUR, focus * 0.85);
    osb.color.copy(osbColour).lerp(GREY_DECK_COLOUR, focus * 0.85);
    const glass = materialFor("glass", false);
    glass.emissiveIntensity = evening * GLASS_GLOW;
    glass.opacity = 0.5 + evening * 0.42;
    materialFor("lamp", false).emissiveIntensity = evening * LAMP_GLOW;
    for (const [key, m] of frontMaterials) {
      const base = key === "glass" ? glass.opacity : 1;
      if (key === "glass") {
        m.emissiveIntensity = glass.emissiveIntensity;
      }
      m.opacity = base * (1 - open);
      m.depthWrite = open < 0.02;
      m.visible = m.opacity > 0.02;
    }
    blueprintMaterial.opacity = blueprintOpacity(progress);
    blueprint.visible = blueprintMaterial.opacity > 0.01;
    stringMaterial.opacity = stringLineOpacity(progress);
    strings.visible = stringMaterial.opacity > 0.01;
    lawnMaterial.opacity = lawnOpacity(progress);
    sky.color.copy(SKY_DAY).lerp(SKY_DUSK, evening);
    sky.intensity = SKY_LIGHT;
    sun.color.copy(SUN_DAY).lerp(SUN_DUSK, evening);
    sun.intensity = 2.6 - 1.5 * evening;
    sun.position.set(14 - 4 * evening, 18 - 12 * evening, 10 + 4 * evening);
    for (const light of warm) {
      light.intensity = evening * WARM_LIGHT;
    }
    const view = cameraAt(progress, aspect);
    camera.position.set(view.position[0], view.position[1], view.position[2]);
    camera.lookAt(view.target[0], view.target[1], view.target[2]);
  };

  return {
    scene,
    camera,
    groups,
    applyProgress,
    setShadowSize: (size) => {
      sun.shadow.mapSize.set(size, size);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    },
    labelAnchors: () => SYSTEM_LABEL_ANCHORS,
    dispose: () => {
      for (const geometry of Object.values(geometries)) {
        geometry.dispose();
      }
      for (const m of [...materials.values(), ...frontMaterials.values()]) {
        m.dispose();
      }
      for (const group of groups) {
        group.mesh.dispose();
      }
      blueprint.geometry.dispose();
      blueprintMaterial.dispose();
      strings.geometry.dispose();
      stringMaterial.dispose();
      ground.geometry.dispose();
      groundMaterial.dispose();
      lawn.geometry.dispose();
      lawnMaterial.dispose();
      fade.dispose();
      sun.shadow.dispose();
      scene.clear();
    },
  };
}
