import { useSyncExternalStore } from "react";

/** What decides between the 3D wall and the plain viewer. */
export interface WallEnvironment {
  readonly webgl2: boolean;
  readonly reducedMotion: boolean;
  /** At least the 56em layout width (follows the visitor's default font size). */
  readonly wide: boolean;
  readonly cores: number;
  /** navigator.deviceMemory in GB where the browser reports it. */
  readonly memory: number | undefined;
}

/** The wall runs only where it can run smoothly; any one failing condition gives the viewer. */
export function wallCapable(environment: WallEnvironment): boolean {
  return environment.webgl2 && !environment.reducedMotion && environment.wide &&
    environment.cores >= 4 && (environment.memory === undefined || environment.memory >= 4);
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const WIDE = "(min-width: 56em)";

let webgl2Probe: boolean | undefined;

/** Whether a WebGL2 context can be made; probed once, and the probe's context released at once. */
function hasWebgl2(): boolean {
  if (webgl2Probe === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webgl2Probe = context !== null;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl2Probe;
}

function deviceMemory(): number | undefined {
  const value: unknown = Reflect.get(navigator, "deviceMemory");
  return typeof value === "number" ? value : undefined;
}

function snapshot(): boolean {
  return wallCapable({
    webgl2: hasWebgl2(),
    reducedMotion: matchMedia(REDUCED_MOTION).matches,
    wide: matchMedia(WIDE).matches,
    cores: navigator.hardwareConcurrency,
    memory: deviceMemory(),
  });
}

function subscribe(change: () => void): () => void {
  const queries = [matchMedia(REDUCED_MOTION), matchMedia(WIDE)];
  for (const query of queries) query.addEventListener("change", change);
  return () => {
    for (const query of queries) query.removeEventListener("change", change);
  };
}

/** True once hydrated on a device that can run the wall; false in prerendered HTML. */
export function useWall(): boolean {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
