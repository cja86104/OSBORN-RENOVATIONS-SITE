import {
  Color,
  Group,
  type IUniform,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShaderMaterial,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { easeStep, shouldRender } from "../anatomy/frame-policy.ts";
import type { ExhibitionCategory } from "../content/exhibition.ts";
import { tokenColour } from "./colour.ts";
import {
  type Band,
  type TilePlacement,
  clampOffset,
  collectionBands,
  VIEW,
  nearestBand,
  nearestTile,
  offsetRange,
  reelLayout,
  restingOffset,
  wallCamera,
  wallLayout,
  wallOffsetRange,
} from "./layout.ts";

export type WallMode = "wall" | "reel";

export interface WallFocus {
  readonly mode: WallMode;
  /** The collection in front. */
  readonly collection: string;
  /** The photo nearest the middle of the view. */
  readonly photoId: string;
}

export interface WallOptions {
  readonly categories: readonly ExhibitionCategory[];
  readonly initialCollection: string;
  readonly initialPhoto: string | null;
  readonly reducedMotion: boolean;
  /** The collection or photo in front changed (sweeping, switching mode). */
  readonly onFocus: (focus: WallFocus) => void;
  /** The visitor opened, stepped to or closed a photo on the wall itself (pointer or swipe). */
  readonly onOpen: (photoId: string | null) => void;
  /** The browser took the WebGL context away: show the viewer instead. */
  readonly onContextLost: () => void;
}

export interface WallHandle {
  /** Fly this photo forward (or swap the open one); no callback. */
  open(photoId: string): void;
  /** Send the open photo back; no callback. */
  close(): void;
  setMode(mode: WallMode): void;
  /** Keyboard focus moved to this photo: sweep it into view and lift it; null clears the lift. */
  reveal(photoId: string | null): void;
  /** Bring a collection to the front (its page was chosen). */
  showCollection(slug: string): void;
  destroy(): void;
}

interface WallPhoto {
  readonly id: string;
  readonly collection: string;
  readonly aspect: number;
  readonly thumb: string;
  readonly display: string;
  readonly large: string;
}

interface FrameColours {
  readonly rule: Color;
  readonly inset: Color;
  readonly pad: Color;
  readonly wash: Color;
}

/** One framed photo's shader inputs (an object literal, so it fits ShaderMaterial's uniform map). */
function frameUniforms(colours: FrameColours) {
  const map: IUniform<Texture | null> = { value: null };
  return {
    map,
    uReveal: { value: 0 },
    uColor: { value: 0 },
    uWash: { value: 0.6 },
    uAlpha: { value: 0 },
    uSize: { value: new Vector2(1, 1) },
    uPx: { value: 100 },
    uPadPx: { value: 8 },
    uRule: { value: colours.rule },
    uInset: { value: colours.inset },
    uPad: { value: colours.pad },
    uWashColor: { value: colours.wash },
  };
}

type FrameUniforms = ReturnType<typeof frameUniforms>;

interface Animated {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  color: number;
  wash: number;
  reveal: number;
  alpha: number;
}

interface Tile {
  readonly photo: WallPhoto;
  readonly mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  readonly uniforms: FrameUniforms;
  readonly wall: TilePlacement;
  readonly reel: TilePlacement;
  readonly current: Animated;
}

const VERTEX = "varying vec2 vUv;\nvoid main() {\n  vUv = uv;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}";

/**
 * The site's frame, drawn at fixed pixel widths whatever the photo's size: a 1px rule, a 3px inset,
 * padding, then the photo (grey and washed toward the ground until it is in front).
 */
const FRAGMENT = `uniform sampler2D map;
uniform float uReveal, uColor, uWash, uAlpha, uPx, uPadPx;
uniform vec2 uSize;
uniform vec3 uRule, uInset, uPad, uWashColor;
varying vec2 vUv;
void main() {
  vec2 p = vUv * uSize;
  float d = min(min(p.x, p.y), min(uSize.x - p.x, uSize.y - p.y));
  float rule = 1.0 / uPx;
  float inset = rule + 3.0 / uPx;
  float pad = inset + uPadPx / uPx;
  vec3 c;
  if (d < rule) {
    c = uRule;
  } else if (d < inset) {
    c = uInset;
  } else if (d < pad) {
    c = uPad;
  } else {
    vec2 q = (p - pad) / (uSize - 2.0 * pad);
    vec3 t = texture2D(map, vec2(q.x, 1.0 - q.y)).rgb;
    float grey = dot(t, vec3(0.299, 0.587, 0.114));
    vec3 photo = mix(mix(vec3(grey), t, uColor), uWashColor, uWash);
    c = mix(uPad, photo, uReveal);
  }
  gl_FragColor = vec4(c, uAlpha);
}`;

const FOV = VIEW.fov;
/** World units the hero flies forward to. */
const HERO_Z = 2.2;
const SETTLED = 0.0005;
const MAX_STEP_MS = 100;
/** Downloads at once; the rest wait in priority order. */
const PARALLEL = 4;
/** In the reel, this many photos either side of the front one load at the 720 size. */
const REEL_SHARP = 3;
/** Wheel events closer together than this belong to one swipe (trackpad momentum included). */
const WHEEL_GESTURE_GAP_MS = 200;
/** A failed download is tried again after this long. */
const RETRY_MS = 5000;

/** A design token's colour (the frame and the ground use the site's palette, never their own). */
function paletteColour(name: string): Color {
  return tokenColour(getComputedStyle(document.documentElement).getPropertyValue(name));
}

function wallPhotos(categories: readonly ExhibitionCategory[]): WallPhoto[] {
  return categories.flatMap((category) => category.photos.map((entry) => ({
    id: entry.id,
    collection: category.slug,
    aspect: entry.photo.width / entry.photo.height,
    thumb: entry.thumbnail.src,
    display: entry.photo.src,
    large: entry.large.src,
  })));
}

/** Free a texture on the graphics card and its decoded image in memory. */
function release(texture: Texture): void {
  texture.dispose();
  const image: unknown = texture.image;
  if (image instanceof ImageBitmap) image.close();
}

/**
 * Downloads photo files as textures, most wanted first, a few at a time. Every request can be
 * cancelled, so leaving the page stops all of them. Thumbnails stay for the visit; the larger files
 * are kept only while wanted, so memory stays bounded however many photos are opened.
 */
class TextureStream {
  private readonly textures = new Map<string, Texture>();
  private readonly active = new Map<string, AbortController>();
  /** Downloads that failed, and when each may be tried again. */
  private readonly failed = new Map<string, number>();
  private retryTimer = 0;
  private wanted: readonly string[] = [];
  private stopped = false;

  /**
   * @param onChange a texture arrived or was released: draw again.
   * @param kept files kept for the whole visit (the thumbnails); they also get mipmaps, as they are
   *   drawn smaller than their size.
   */
  constructor(
    private readonly onChange: () => void,
    private readonly kept: (url: string) => boolean,
  ) {}

  get(url: string): Texture | undefined {
    return this.textures.get(url);
  }

  /** Replace the wish list (highest priority first); requests no longer wanted keep running. */
  want(urls: readonly string[]): void {
    this.wanted = urls;
    const wanted = new Set(urls);
    let released = false;
    for (const [url, texture] of this.textures) {
      if (!this.kept(url) && !wanted.has(url)) {
        release(texture);
        this.textures.delete(url);
        released = true;
      }
    }
    if (released) this.onChange();
    this.pump();
  }

  private pump(): void {
    const now = performance.now();
    for (const url of this.wanted) {
      if (this.stopped || this.active.size >= PARALLEL) return;
      if (this.textures.has(url) || this.active.has(url) || (this.failed.get(url) ?? 0) > now) continue;
      const controller = new AbortController();
      this.active.set(url, controller);
      void this.fetchTexture(url, controller.signal).then((texture) => {
        this.active.delete(url);
        if (this.stopped) {
          if (texture !== null) release(texture);
          return;
        }
        if (texture === null) {
          // A failed download frees its place in the queue and is tried again a little later.
          this.failed.set(url, performance.now() + RETRY_MS);
          this.scheduleRetry();
        } else if (!this.kept(url) && !this.wanted.includes(url)) {
          release(texture);
        } else {
          this.failed.delete(url);
          this.textures.set(url, texture);
          this.onChange();
        }
        this.pump();
      });
    }
  }

  private scheduleRetry(): void {
    if (this.retryTimer !== 0 || this.stopped) return;
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = 0;
      this.pump();
    }, RETRY_MS);
  }

  private async fetchTexture(url: string, signal: AbortSignal): Promise<Texture | null> {
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) return null;
      const bitmap = await createImageBitmap(await response.blob());
      if (signal.aborted) {
        bitmap.close();
        return null;
      }
      const texture = new Texture(bitmap);
      // Raw sRGB values in and out, as the frame colours are; the shader flips rows itself.
      texture.colorSpace = NoColorSpace;
      texture.flipY = false;
      const mipmaps = this.kept(url);
      texture.generateMipmaps = mipmaps;
      texture.minFilter = mipmaps ? LinearMipmapLinearFilter : LinearFilter;
      texture.needsUpdate = true;
      return texture;
    } catch {
      // Aborted on leave, or a network failure (retried later): the frame waits empty meanwhile.
      return null;
    }
  }

  stop(): void {
    this.stopped = true;
    window.clearTimeout(this.retryTimer);
    for (const controller of this.active.values()) controller.abort();
    this.active.clear();
    for (const texture of this.textures.values()) release(texture);
    this.textures.clear();
  }
}

/**
 * The gallery wall in `host`: every photo framed on one 3D wall (or a reel), drawn only while
 * something moves, in a visible tab, and released completely on destroy.
 */
export function startWall(host: HTMLElement, options: WallOptions): WallHandle {
  const photos = wallPhotos(options.categories);
  const order = options.categories.map((category) => category.slug);
  const reducedMotion = options.reducedMotion;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  // The actual render lifecycle, not a timer: pending until all scheduled drawing has settled.
  canvas.dataset.wallMotion = "pending";
  canvas.style.touchAction = "none";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  // Placed for the wall's size in resize(), and on every resize after.
  let cameraZ = 10;
  let cameraY = 0;
  const group = new Group();
  scene.add(group);
  const geometry = new PlaneGeometry(1, 1);

  const pad = paletteColour("--color-graphite");
  const colours: FrameColours = {
    rule: paletteColour("--color-pewter"),
    inset: paletteColour("--color-steel"),
    pad,
    // The fade for collections not in front: the ground lifted a touch toward chalk.
    wash: pad.clone().lerp(paletteColour("--color-chalk"), 0.04),
  };

  const material = (): { mesh: Mesh<PlaneGeometry, ShaderMaterial>; uniforms: FrameUniforms } => {
    const uniforms = frameUniforms(colours);
    const shader = new ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false });
    return { mesh: new Mesh(geometry, shader), uniforms };
  };

  let width = Math.max(1, host.clientWidth);
  let height = Math.max(1, host.clientHeight);
  const viewAt = (distance: number): { w: number; h: number } => {
    const h = 2 * distance * Math.tan((FOV * Math.PI) / 360);
    return { w: h * (width / height), h };
  };

  // The layouts do not depend on the window; a resize only re-clamps the sweep to the new width.
  const wall = wallLayout(options.categories);
  const reel = reelLayout(options.categories);
  const wallBands: readonly Band[] = collectionBands(wall, order);
  const reelRange = offsetRange(reel.map((tile) => tile.x));

  const tiles: Tile[] = photos.map((photo) => {
    const wallPlace = wall.find((tile) => tile.photoId === photo.id);
    const reelPlace = reel.find((tile) => tile.photoId === photo.id);
    if (wallPlace === undefined || reelPlace === undefined) throw new Error("Unplaced photo " + photo.id);
    const { mesh, uniforms } = material();
    group.add(mesh);
    return {
      photo,
      mesh,
      uniforms,
      wall: wallPlace,
      reel: reelPlace,
      current: { x: wallPlace.x, y: wallPlace.y, z: -4, w: wallPlace.w, h: wallPlace.h, color: 0, wash: 0.6, reveal: 0, alpha: 0 },
    };
  });
  const tileById = new Map(tiles.map((tile) => [tile.photo.id, tile]));
  const hero = material();
  hero.mesh.renderOrder = 10;
  scene.add(hero.mesh);

  let mode: WallMode = "wall";
  const startBand = wallBands.find((band) => band.collection === options.initialCollection) ?? wallBands[0];
  let offset = 0;
  let target = 0;
  let pointerX = 0;
  let pointerY = 0;
  /** Hover effects follow a mouse only: a finger or pen sliding the wall must only slide it. */
  let hoverPointer = false;
  let pointerMoved = false;
  let hovered: Tile | null = null;
  /** The photo whose button has keyboard focus, lifted like a hovered one. */
  let focused: Tile | null = null;
  let openTile: Tile | null = null;
  let heroFrom: { x: number; y: number; z: number; w: number; h: number } | null = null;
  let heroProgress = 0;
  let drag: { x: number; last: number; distance: number } | null = null;
  let lastFocus: WallFocus | null = null;
  /** The photo last shown forward, kept while it flies back after closing. */
  let lastHero: Tile | null = null;

  let disposed = false;
  let compiled = false;
  let visible = false;
  let frame = 0;
  let lastTime: number | null = null;
  let needsDraw = true;

  const stream = new TextureStream(
    () => {
      needsDraw = true;
      wake();
    },
    (url) => url.endsWith("-thumb.webp"),
  );

  const placement = (tile: Tile): TilePlacement => (mode === "wall" ? tile.wall : tile.reel);
  const bandStop = (band: Band): number => restingOffset(band, { width, height });
  const wallRange = (): readonly [number, number] => wallOffsetRange(wallBands, { width, height });
  const bandOf = (slug: string): Band | undefined => wallBands.find((band) => band.collection === slug);
  const range = (): readonly [number, number] => (mode === "wall" ? wallRange() : reelRange);
  offset = startBand === undefined ? 0 : bandStop(startBand);
  target = offset;
  const frontTile = (): Tile => {
    const chosen = nearestTile(mode === "wall" ? wall : reel, offset);
    const tile = tileById.get(chosen.photoId);
    if (tile === undefined) throw new Error("Unknown photo " + chosen.photoId);
    return tile;
  };
  const frontCollection = (): string => (mode === "wall" ? nearestBand(wallBands, offset).collection : frontTile().photo.collection);

  /** The texture to show for a tile: the sharpest one loaded that this view uses. */
  const bestTexture = (photo: WallPhoto, sharp: boolean): Texture | undefined =>
    (sharp ? stream.get(photo.display) : undefined) ?? stream.get(photo.thumb) ?? stream.get(photo.display);

  /**
   * Wish list: the open photo's large file, then the front collection's thumbnails, then (on the wall)
   * its sharper 720 files, as the wall shows photos larger than a thumbnail; then outwards.
   */
  const requestTextures = (): void => {
    const front = frontCollection();
    const frontIndex = order.indexOf(front);
    const byDistance = [...order].sort((a, b) => Math.abs(order.indexOf(a) - frontIndex) - Math.abs(order.indexOf(b) - frontIndex));
    const urls: string[] = [];
    if (openTile !== null) urls.push(openTile.photo.large);
    if (mode === "reel") {
      const index = reel.findIndex((tile) => tile.photoId === frontTile().photo.id);
      for (const place of reel.slice(Math.max(0, index - REEL_SHARP), index + REEL_SHARP + 1)) {
        const tile = tileById.get(place.photoId);
        if (tile !== undefined) urls.push(tile.photo.display);
      }
    }
    for (const [index, slug] of byDistance.entries()) {
      for (const tile of tiles) if (tile.photo.collection === slug) urls.push(tile.photo.thumb);
      if (index === 0 && mode === "wall") {
        for (const tile of tiles) if (tile.photo.collection === slug) urls.push(tile.photo.display);
      }
    }
    stream.want(urls);
  };

  /** Size a framed mesh so its rule, inset and padding keep their pixel widths at depth `z`. */
  const frameIt = (mesh: Mesh, uniforms: FrameUniforms, w: number, h: number, z: number, maxPad: number): void => {
    const px = height / viewAt(cameraZ - z).h;
    const padPx = Math.max(5, Math.min(maxPad, 0.035 * Math.min(w, h) * px));
    const edge = (2 * (4 + padPx)) / px;
    mesh.scale.set(w + edge, h + edge, 1);
    uniforms.uSize.value.set(w + edge, h + edge);
    uniforms.uPx.value = px;
    uniforms.uPadPx.value = padPx;
  };

  const ray = new Raycaster();
  const ndc = new Vector2();
  const pick = (): void => {
    ndc.set(pointerX, pointerY);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(tiles.filter((tile) => tile.current.alpha > 0.5).map((tile) => tile.mesh), false);
    const hit = hits[0]?.object;
    hovered = hit === undefined ? null : tiles.find((tile) => tile.mesh === hit) ?? null;
    canvas.style.cursor = openTile !== null ? "zoom-out" : hovered !== null ? "pointer" : "grab";
  };

  const reportFocus = (): void => {
    const focus: WallFocus = { mode, collection: frontCollection(), photoId: frontTile().photo.id };
    const sameCollection = lastFocus?.mode === focus.mode && lastFocus.collection === focus.collection;
    if (!sameCollection || lastFocus?.photoId !== focus.photoId) {
      const collectionChanged = !sameCollection;
      lastFocus = focus;
      options.onFocus(focus);
      if (collectionChanged || mode === "reel") requestTextures();
    }
  };

  const tick = (time: number): void => {
    frame = 0;
    if (disposed) return;
    const step = lastTime === null ? 1000 / 60 : Math.min(MAX_STEP_MS, time - lastTime);
    lastTime = time;
    const k = easeStep(step, reducedMotion);
    const motion = { moving: false };
    const ease = (from: number, to: number): number => {
      const next = from + (to - from) * k;
      if (Math.abs(to - next) < SETTLED) return to;
      motion.moving = true;
      return next;
    };

    offset = ease(offset, target);
    if (pointerMoved && hoverPointer && openTile === null && drag === null) pick();
    pointerMoved = false;
    group.position.x = -offset;

    const front = frontCollection();
    const frontReel = mode === "reel" ? frontTile() : null;
    const sharpIds = new Set<string>();
    // On the wall the collection in front shows its 720 files; in the reel, the photos nearest the front.
    if (mode === "wall") {
      for (const tile of tiles) if (tile.photo.collection === front) sharpIds.add(tile.photo.id);
    }
    if (frontReel !== null) {
      const index = reel.findIndex((tile) => tile.photoId === frontReel.photo.id);
      for (const place of reel.slice(Math.max(0, index - REEL_SHARP), index + REEL_SHARP + 1)) sharpIds.add(place.photoId);
    }
    for (const tile of tiles) {
      const place = placement(tile);
      const c = tile.current;
      let z: number;
      let color: number;
      let wash: number;
      if (mode === "wall") {
        // Only the photo under the mouse (or with keyboard focus) comes forward; nothing else moves.
        const lifted = tile === hovered || tile === focused;
        const inFront = tile.photo.collection === front || lifted;
        z = lifted ? 0.3 : 0;
        color = inFront ? 1 : 0;
        wash = inFront ? 0 : 0.62;
      } else {
        const inFront = tile === frontReel || tile === hovered || tile === focused;
        z = inFront ? 0.4 : 0;
        color = inFront ? 1 : 0.2;
        wash = inFront ? 0 : 0.5;
      }
      let alpha = 1;
      if (openTile !== null) {
        alpha = 0.14;
        z -= 1.5;
      }
      // Set every frame, so a tile never holds a texture the stream has released.
      const texture = bestTexture(tile.photo, sharpIds.has(tile.photo.id));
      tile.uniforms.map.value = texture ?? null;
      c.x = ease(c.x, place.x);
      c.y = ease(c.y, place.y);
      c.z = ease(c.z, z);
      c.w = ease(c.w, place.w);
      c.h = ease(c.h, place.h);
      c.color = ease(c.color, color);
      c.wash = ease(c.wash, wash);
      c.reveal = ease(c.reveal, texture === undefined ? 0 : 1);
      c.alpha = ease(c.alpha, alpha);
      tile.mesh.position.set(c.x, c.y, c.z);
      frameIt(tile.mesh, tile.uniforms, c.w, c.h, c.z, mode === "reel" ? 16 : 9);
      tile.uniforms.uColor.value = c.color;
      tile.uniforms.uWash.value = c.wash;
      tile.uniforms.uReveal.value = c.reveal;
      tile.uniforms.uAlpha.value = c.alpha;
    }

    heroProgress = ease(heroProgress, openTile !== null ? 1 : 0);
    const shown = openTile ?? (heroProgress > 0 ? lastHero : null);
    if (shown !== null && heroFrom !== null) {
      const view = viewAt(cameraZ - HERO_Z);
      let w = view.w * 0.62;
      let h = w / shown.photo.aspect;
      if (h > view.h * 0.74) {
        h = view.h * 0.74;
        w = h * shown.photo.aspect;
      }
      const e = heroProgress * heroProgress * (3 - 2 * heroProgress);
      const mix = (a: number, b: number): number => a + (b - a) * e;
      hero.mesh.position.set(mix(heroFrom.x, view.w * 0.1), mix(heroFrom.y, cameraY + 0.25), mix(heroFrom.z, HERO_Z));
      frameIt(hero.mesh, hero.uniforms, mix(heroFrom.w, w), mix(heroFrom.h, h), hero.mesh.position.z, 26);
      const texture = stream.get(shown.photo.large) ?? bestTexture(shown.photo, true);
      hero.uniforms.map.value = texture ?? null;
      hero.uniforms.uReveal.value = texture === undefined ? 0 : 1;
      hero.uniforms.uColor.value = 1;
      hero.uniforms.uWash.value = 0;
      hero.uniforms.uAlpha.value = Math.min(1, heroProgress * 4);
    } else {
      // Nothing forward: not drawn, and holding no texture the stream may since have released.
      hero.uniforms.uAlpha.value = 0;
      hero.uniforms.map.value = null;
    }
    hero.mesh.visible = shown !== null && heroFrom !== null;

    renderer.render(scene, camera);
    needsDraw = false;
    reportFocus();
    if (motion.moving) needsDraw = true;
    wake();
  };

  function wake(): void {
    if (frame === 0 && compiled && shouldRender({ changing: needsDraw, visible, pageHidden: document.hidden })) {
      frame = requestAnimationFrame(tick);
    } else if (frame === 0) {
      lastTime = null;
    }
    // A hidden/offscreen or not-yet-compiled stage can still have work pending. Never report
    // that as settled, and avoid DOM writes on each frame when the state has not changed.
    const motion = needsDraw || frame !== 0 ? "pending" : "settled";
    if (canvas.dataset.wallMotion !== motion) canvas.dataset.wallMotion = motion;
  }

  const redraw = (): void => {
    needsDraw = true;
    wake();
  };

  /** Sweep by `delta`; false when already at that end, so the page may scroll instead. */
  const nudge = (delta: number): boolean => {
    if (openTile !== null) return false;
    const next = clampOffset(target + delta, range());
    if (next === target) return false;
    target = next;
    redraw();
    return true;
  };

  const showHero = (tile: Tile, fly: boolean): void => {
    if (fly || heroFrom === null) {
      const world = new Vector3();
      tile.mesh.getWorldPosition(world);
      heroFrom = { x: world.x, y: world.y, z: world.z, w: tile.current.w, h: tile.current.h };
      heroProgress = 0;
    }
    openTile = tile;
    lastHero = tile;
    requestTextures();
    redraw();
  };

  /** Send the open photo back into its own place on the wall (the one shown now, after any steps). */
  const closeHero = (): void => {
    const shown = openTile;
    if (shown !== null) {
      const place = placement(shown);
      heroFrom = { x: place.x - offset, y: place.y, z: 0, w: place.w, h: place.h };
    }
    openTile = null;
    redraw();
  };

  const stepHero = (direction: -1 | 1): void => {
    if (openTile === null) return;
    const list = tiles.filter((tile) => tile.photo.collection === openTile?.photo.collection);
    const next = list[list.indexOf(openTile) + direction];
    if (next === undefined) return;
    showHero(next, false);
    options.onOpen(next.photo.id);
  };

  /** Which way the current swipe or wheel turn runs, decided by its first event. */
  let wheelAxis: "x" | "y" = "y";
  let lastWheel = -Infinity;
  const onWheel = (event: WheelEvent): void => {
    // Lines (some mice in Firefox) to pixels.
    const unit = event.deltaMode === 1 ? 16 : 1;
    const dx = event.deltaX * unit;
    const dy = event.deltaY * unit;
    if (event.timeStamp - lastWheel > WHEEL_GESTURE_GAP_MS) wheelAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    lastWheel = event.timeStamp;
    if (wheelAxis === "x") {
      // A sideways swipe belongs to the wall, even at its ends: it never moves the page.
      event.preventDefault();
      nudge(dx * 0.006);
    } else if (nudge(dy * 0.006)) {
      // An up-and-down scroll slides the wall; at either end it scrolls the page instead.
      event.preventDefault();
    }
  };
  /** The one pointer (mouse button, finger or pen) driving a sweep or a tap; others are ignored. */
  let activePointer: number | null = null;
  const pointAt = (event: PointerEvent): void => {
    const box = canvas.getBoundingClientRect();
    pointerX = ((event.clientX - box.left) / box.width) * 2 - 1;
    pointerY = -(((event.clientY - box.top) / box.height) * 2 - 1);
    pointerMoved = true;
  };
  const onPointerMove = (event: PointerEvent): void => {
    if (activePointer !== null && event.pointerId !== activePointer) return;
    hoverPointer = event.pointerType === "mouse";
    pointAt(event);
    if (drag !== null) {
      const dx = event.clientX - drag.last;
      drag.last = event.clientX;
      drag.distance += Math.abs(dx);
      // A real drag, not a click: nothing stays lifted while the wall slides.
      if (drag.distance >= 8) hovered = null;
      nudge((-dx * viewAt(cameraZ).w * 1.2) / width);
    }
    redraw();
  };
  const onPointerDown = (event: PointerEvent): void => {
    // Only the main mouse button, and only one pointer at a time.
    if (activePointer !== null || (event.pointerType === "mouse" && event.button !== 0)) return;
    activePointer = event.pointerId;
    // A tap fires no move first: aim at where it landed.
    pointAt(event);
    drag = { x: event.clientX, last: event.clientX, distance: 0 };
    canvas.setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: PointerEvent): void => {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    pointAt(event);
    const done = drag;
    drag = null;
    if (done === null) return;
    if (openTile !== null) {
      const dx = event.clientX - done.x;
      if (Math.abs(dx) > 50) stepHero(dx < 0 ? 1 : -1);
      else if (done.distance < 8) {
        closeHero();
        options.onOpen(null);
      }
      return;
    }
    if (done.distance < 8) {
      pick();
      if (hovered !== null) {
        showHero(hovered, true);
        options.onOpen(hovered.photo.id);
      }
    }
  };
  /** A cancelled pointer (a context menu, the system taking the touch) ends its sweep. */
  const onPointerCancel = (event: PointerEvent): void => {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    drag = null;
  };
  const onPointerLeave = (): void => {
    hovered = null;
    redraw();
  };
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);
  canvas.addEventListener("pointercancel", onPointerCancel);
  canvas.addEventListener("lostpointercapture", onPointerCancel);

  const resize = (): void => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const placed = wallCamera({ width, height });
    cameraZ = placed.z;
    cameraY = placed.y;
    camera.position.set(0, cameraY, cameraZ);
    camera.updateProjectionMatrix();
    // The sweep's ends depend on the window width: keep the view inside them.
    target = clampOffset(target, range());
    offset = clampOffset(offset, range());
    redraw();
  };
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(host);
  const viewObserver = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    wake();
  });
  viewObserver.observe(host);
  const onVisibility = (): void => {
    wake();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const onContextLost = (event: Event): void => {
    event.preventDefault();
    options.onContextLost();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);
  resize();

  const initial = options.initialPhoto === null ? undefined : tileById.get(options.initialPhoto);
  if (initial !== undefined) {
    // A shared link: the wall starts on the photo's collection with the photo already forward.
    const band = bandOf(initial.photo.collection);
    offset = clampOffset(band === undefined ? initial.wall.x : bandStop(band), wallRange());
    target = offset;
    heroFrom = { x: initial.wall.x - offset, y: initial.wall.y, z: 0, w: initial.wall.w, h: initial.wall.h };
    openTile = initial;
    lastHero = initial;
    heroProgress = 1;
  }
  requestTextures();
  const compileDone = (): void => {
    compiled = true;
    redraw();
  };
  // Shaders compile in the background so the first frame does not hold up the page.
  void renderer.compileAsync(scene, camera).then(compileDone, compileDone);

  return {
    open: (photoId) => {
      const tile = tileById.get(photoId);
      if (tile === undefined) return;
      showHero(tile, openTile === null);
    },
    close: closeHero,
    setMode: (next) => {
      if (next === mode) return;
      const front = frontTile();
      mode = next;
      if (mode === "reel") {
        target = clampOffset(front.reel.x, reelRange);
      } else {
        // The front photo's own collection, never a neighbour's.
        const band = bandOf(front.photo.collection);
        target = clampOffset(band === undefined ? front.wall.x : bandStop(band), wallRange());
      }
      offset = target;
      lastFocus = null;
      redraw();
    },
    reveal: (photoId) => {
      const tile = photoId === null ? undefined : tileById.get(photoId);
      focused = tile ?? null;
      if (tile !== undefined && openTile === null) target = clampOffset(placement(tile).x, range());
      redraw();
    },
    showCollection: (slug) => {
      if (openTile !== null) return;
      if (mode === "wall") {
        const band = bandOf(slug);
        if (band !== undefined) target = bandStop(band);
      } else {
        const first = reel.find((tile) => tile.collection === slug);
        if (first !== undefined) target = first.x;
      }
      redraw();
    },
    destroy: () => {
      disposed = true;
      if (frame !== 0) cancelAnimationFrame(frame);
      stream.stop();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("lostpointercapture", onPointerCancel);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      for (const tile of tiles) tile.mesh.material.dispose();
      hero.mesh.material.dispose();
      geometry.dispose();
      renderer.dispose();
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
