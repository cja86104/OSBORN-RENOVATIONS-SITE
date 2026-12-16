import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { AnatomyEngine, LabelPosition } from "../../anatomy/engine.ts";
import { loadAnatomyEngine } from "../../anatomy/load.ts";
import { canUse3D, stillBeat, stillFor } from "../../anatomy/stills.ts";
import { BEATS } from "../../content/anatomy.ts";
import styles from "./AnatomyStage.module.css";
import { BlueprintSketch } from "./BlueprintSketch.tsx";

export type StageMode = "stills" | "loading" | "live";

interface AnatomyStageProps {
  /** Build progress from the chapters (0–6). */
  progress: number;
  onMode: (mode: StageMode) => void;
}

/** What the visitor asked for: nothing yet, stills only, or 3D even with Save-Data on. */
type Choice = "auto" | "stills" | "3d";

/** sketch: the blueprint drawing (prerendered, and while the 3D loads); still: a still picture; live: the 3D. */
type View = "sketch" | "still" | "live";

interface Device {
  readonly webgl: boolean;
  readonly saveData: boolean;
}

const LABELS: readonly { readonly id: LabelPosition["id"]; readonly text: string; readonly token: string }[] = [
  { id: "plumbing", text: "Plumbing", token: "--trade-hot" },
  { id: "electrical", text: "Electrical", token: "--trade-power" },
  { id: "air", text: "Heating and air", token: "--trade-air" },
];

/** Matches the stylesheet's desktop layout. */
const WIDE_LAYOUT = "(min-width: 56em)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const STILL_SIZES = "(min-width: 56em) 58vw, 100vw";

/** Whether this browser can draw WebGL. The test context is released at once, so it holds no graphics memory. */
function webglAvailable(): boolean {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
  if (context === null) {
    return false;
  }
  context.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

function saveDataOn(): boolean {
  const connection: unknown = Reflect.get(navigator, "connection");
  return typeof connection === "object" && connection !== null && Reflect.get(connection, "saveData") === true;
}

/** Read once per page: what this browser can do. Prerendering and hydration see null (not known yet). */
let knownDevice: Device | null = null;
function readDevice(): Device {
  knownDevice ??= { webgl: webglAvailable(), saveData: saveDataOn() };
  return knownDevice;
}
function subscribeNever(): () => void {
  return () => undefined;
}
const notKnownYet = (): Device | null => null;

/**
 * The stage's picture: the blueprint drawing, a still of the current stage, or the live 3D house.
 * The 3D code loads only when the stage comes within a screen of view, is created only if the
 * visitor is still on the page when it arrives, and is released when they leave or switch to stills.
 */
export function AnatomyStage({ progress, onMode }: AnatomyStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<AnatomyEngine | null>(null);
  const progressRef = useRef(progress);
  const labelRefs = useRef(new Map<LabelPosition["id"], HTMLSpanElement>());
  const device = useSyncExternalStore(subscribeNever, readDevice, notKnownYet);
  const [choice, setChoice] = useState<Choice>("auto");
  const [lost, setLost] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(false);
  const [failed, setFailed] = useState(false);

  const use3D =
    device !== null &&
    !lost &&
    canUse3D({ webgl: device.webgl, saveData: device.saveData && choice !== "3d", userChoseStills: choice === "stills" });

  useEffect(() => {
    progressRef.current = progress;
    engineRef.current?.setProgress(progress);
  }, [progress]);

  // Prerendered and while deciding: the drawing. Without 3D: a still. Otherwise the drawing until the 3D is up.
  const view: View = device === null ? "sketch" : !use3D || failed ? "still" : live ? "live" : "sketch";
  const mode: StageMode = view === "live" ? "live" : view === "sketch" && loading ? "loading" : "stills";
  // Reported before the browser paints and before the old 3D is released, so the stage's state
  // attribute never says "live" while no canvas is there.
  useLayoutEffect(() => {
    onMode(mode);
  }, [mode, onMode]);

  // A window resized across the phone width, or reduced motion switched on, reaches the running 3D.
  useEffect(() => {
    const wide = matchMedia(WIDE_LAYOUT);
    const motion = matchMedia(REDUCED_MOTION);
    const update = (): void => {
      engineRef.current?.setDevice({ narrow: !wide.matches, reducedMotion: motion.matches });
    };
    wide.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!use3D || host === null) {
      return undefined;
    }
    let cancelled = false;
    let engine: AnatomyEngine | null = null;
    const drawn = (labels: readonly LabelPosition[], drawnProgress: number): void => {
      // The progress the model is drawn at, for checking that it settles where the page says.
      host.dataset.progress = drawnProgress.toFixed(3);
      for (const label of labels) {
        const element = labelRefs.current.get(label.id);
        if (element !== undefined) {
          element.style.opacity = label.opacity.toFixed(2);
          element.style.setProperty("--label-position", `translate(${label.x.toFixed(1)}px, ${label.y.toFixed(1)}px) translate(-50%, -140%)`);
        }
      }
    };
    const start = (): void => {
      setLive(false);
      setFailed(false);
      setLoading(true);
      loadAnatomyEngine()
        .then(({ startAnatomy }) => {
          if (cancelled) {
            return;
          }
          engine = startAnatomy(host, {
            reducedMotion: matchMedia(REDUCED_MOTION).matches,
            narrow: !matchMedia(WIDE_LAYOUT).matches,
            onContextLost: () => {
              setLive(false);
              setLost(true);
            },
            onFrame: drawn,
          });
          engineRef.current = engine;
          engine.setProgress(progressRef.current, true);
          setLoading(false);
          setLive(true);
        })
        .catch(() => {
          if (!cancelled) {
            setLoading(false);
            setFailed(true);
          }
        });
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          near.disconnect();
          start();
        }
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(host);
    return () => {
      cancelled = true;
      near.disconnect();
      engine?.dispose();
      engineRef.current = null;
      host.removeAttribute("data-progress");
    };
  }, [use3D, attempt]);

  const beat = stillBeat(progress);
  const beatTitle = BEATS.find((entry) => entry.id === beat)?.title ?? "";
  const small = stillFor(beat, false);
  const large = stillFor(beat, true);
  // One button, kept in place while the 3D starts after a choice, so keyboard focus is never dropped.
  const toggle = ((): { readonly label: string; readonly act: (() => void) | null } | null => {
    if (view === "live") {
      return { label: "Show stills", act: () => { setLive(false); setChoice("stills"); } };
    }
    if (view === "sketch" && use3D && (choice !== "auto" || attempt > 0)) {
      return { label: "Starting 3D…", act: null };
    }
    if (view !== "still" || !device?.webgl) {
      return null;
    }
    if (lost) {
      return { label: "Try 3D again", act: () => { setLost(false); setAttempt((n) => n + 1); } };
    }
    if (choice === "stills" || device.saveData) {
      return { label: "Show in 3D", act: () => { setChoice("3d"); } };
    }
    return null;
  })();

  return (
    <>
      {view === "sketch" && (
        <div className={styles.view}>
          <BlueprintSketch />
        </div>
      )}
      {view === "still" && (
        <div className={styles.view}>
          <img
            className={styles.still}
            src={small.src}
            srcSet={`${small.src} ${String(small.width)}w, ${large.src} ${String(large.width)}w`}
            sizes={STILL_SIZES}
            width={small.width}
            height={small.height}
            alt={`Illustration of the house: ${beatTitle}`}
          />
        </div>
      )}
      <div ref={hostRef} className={styles.host}>
        {view === "live" && (
          <div className={styles.labels} aria-hidden="true">
            {LABELS.map((label) => (
              <span
                key={label.id}
                ref={(element) => {
                  if (element === null) {
                    labelRefs.current.delete(label.id);
                  } else {
                    labelRefs.current.set(label.id, element);
                  }
                }}
                className={`material-graphite ${styles.label}`}
              >
                <i className={styles.dot} style={{ backgroundColor: `var(${label.token})` }}></i>
                {label.text}
              </span>
            ))}
          </div>
        )}
      </div>
      {toggle !== null && (
        <button
          type="button"
          className={styles.toggle}
          aria-disabled={toggle.act === null ? true : undefined}
          onClick={toggle.act ?? undefined}
        >
          {toggle.label}
        </button>
      )}
    </>
  );
}
