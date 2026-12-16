import { ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace, Vector3, WebGLRenderer } from "three";
import { easeStep, shouldRender } from "./frame-policy.ts";
import { buildHouse } from "./house/index.ts";
import { createAnatomyScene } from "./scene.ts";
import { labelOpacity } from "./timeline.ts";

export interface LabelPosition {
  readonly id: "plumbing" | "electrical" | "air";
  /** Pixels from the stage's top-left corner. */
  readonly x: number;
  readonly y: number;
  /** 0 hidden to 1 shown. */
  readonly opacity: number;
}

export interface EngineOptions {
  readonly reducedMotion: boolean;
  /** Phones: lighter pixel ratio and shadows. */
  readonly narrow: boolean;
  readonly onContextLost: () => void;
  /** Called after every drawn frame with where the system labels sit and the progress drawn (0–6). */
  readonly onFrame: (labels: readonly LabelPosition[], progress: number) => void;
  /** Keep the drawn frame readable (review page only), so the stills script can save it. */
  readonly capture?: boolean;
}

export interface AnatomyEngine {
  /** Move towards `progress`; `jump` places it there at once (arriving part-way down the section). */
  setProgress(progress: number, jump?: boolean): void;
  /** The visitor's device settings changed mid-visit (window crossed the phone width, reduced motion). */
  setDevice(device: { readonly narrow: boolean; readonly reducedMotion: boolean }): void;
  dispose(): void;
}

const SETTLED = 0.0006;
/** The longest frame step counted, so a tab returning from the background doesn't skip the build. */
const MAX_STEP_MS = 100;

/**
 * The live 3D house in `host`: a renderer that draws only while the build is moving, on screen, in
 * a visible tab, and releases everything (GPU memory, listeners, the canvas) on dispose.
 */
export function startAnatomy(host: HTMLElement, options: EngineOptions): AnatomyEngine {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: options.capture ?? false,
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const anatomy = createAnatomyScene(buildHouse());
  let reducedMotion = options.reducedMotion;
  const applyNarrow = (narrow: boolean): void => {
    // Phones: lighter pixel ratio and shadows.
    renderer.setPixelRatio(Math.min(devicePixelRatio, narrow ? 1.5 : 2));
    anatomy.setShadowSize(narrow ? 1024 : 2048);
  };
  applyNarrow(options.narrow);

  let current = 0;
  let target = 0;
  let width = 1;
  let height = 1;
  // Off screen until the view observer's first report, so nothing is drawn for a stage below the fold.
  let visible = false;
  // Shaders compile in the background first (KHR_parallel_shader_compile where available), so the
  // first frame does not hold up the page.
  let compiled = false;
  let frame = 0;
  let disposed = false;
  let needsDraw = true;
  let lastTime: number | null = null;
  const anchor = new Vector3();

  const labels = (): LabelPosition[] => {
    const opacity = labelOpacity(current);
    return anatomy.labelAnchors().map(({ id, position }) => {
      anchor.set(position[0], position[1], position[2]).project(anatomy.camera);
      return { id, x: ((anchor.x + 1) / 2) * width, y: ((1 - anchor.y) / 2) * height, opacity };
    });
  };

  const tick = (time: number): void => {
    frame = 0;
    if (disposed) {
      return;
    }
    const step = lastTime === null ? 1000 / 60 : Math.min(MAX_STEP_MS, time - lastTime);
    lastTime = time;
    current += (target - current) * easeStep(step, reducedMotion);
    if (Math.abs(target - current) < SETTLED) {
      current = target;
    }
    anatomy.applyProgress(current, { reducedMotion, aspect: width / height });
    renderer.render(anatomy.scene, anatomy.camera);
    needsDraw = false;
    options.onFrame(labels(), current);
    wake();
  };

  function wake(): void {
    const changing = needsDraw || current !== target;
    if (frame === 0 && compiled && shouldRender({ changing, visible, pageHidden: document.hidden })) {
      frame = requestAnimationFrame(tick);
    } else if (frame === 0) {
      // Settled or paused: the next move starts its timing afresh.
      lastTime = null;
    }
  }

  const resize = (): void => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    anatomy.camera.aspect = width / height;
    anatomy.camera.updateProjectionMatrix();
    needsDraw = true;
    wake();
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
  const compileDone = (): void => {
    compiled = true;
    needsDraw = true;
    wake();
  };
  // Placed at the starting progress so the compile covers what the first frame shows; a failed
  // compile still draws (three.js then compiles on the first frame).
  anatomy.applyProgress(current, { reducedMotion, aspect: width / height });
  void renderer.compileAsync(anatomy.scene, anatomy.camera).then(compileDone, compileDone);

  return {
    setProgress: (progress, jump = false) => {
      target = progress;
      if (jump) {
        current = progress;
        needsDraw = true;
      }
      wake();
    },
    setDevice: (device) => {
      reducedMotion = device.reducedMotion;
      applyNarrow(device.narrow);
      resize();
    },
    dispose: () => {
      disposed = true;
      if (frame !== 0) {
        cancelAnimationFrame(frame);
      }
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      anatomy.dispose();
      renderer.dispose();
      // A context the browser already lost cannot be released again (three.js would warn).
      if (!renderer.getContext().isContextLost()) {
        renderer.forceContextLoss();
      }
      canvas.remove();
    },
  };
}
