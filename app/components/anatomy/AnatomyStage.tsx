import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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
const STILL_SIZES = "(min-width: 56em) 58vw, 100vw";

function webglAvailable(): boolean {
  const canvas = document.createElement("canvas");
  return canvas.getContext("webgl2") !== null || canvas.getContext("webgl") !== null;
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
  useEffect(() => {
    onMode(mode);
  }, [mode, onMode]);

  useEffect(() => {
    const host = hostRef.current;
    if (!use3D || host === null) {
      return undefined;
    }
    let cancelled = false;
    let engine: AnatomyEngine | null = null;
    const placeLabels = (labels: readonly LabelPosition[]): void => {
      for (const label of labels) {
        const element = labelRefs.current.get(label.id);
        if (element !== undefined) {
          element.style.opacity = label.opacity.toFixed(2);
          element.style.transform = `translate(${label.x.toFixed(1)}px, ${label.y.toFixed(1)}px) translate(-50%, -140%)`;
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
            reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
            narrow: !matchMedia(WIDE_LAYOUT).matches,
            onContextLost: () => {
              setLost(true);
            },
            onFrame: placeLabels,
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
    };
  }, [use3D, attempt]);

  const beat = stillBeat(progress);
  const beatTitle = BEATS.find((entry) => entry.id === beat)?.title ?? "";
  const small = stillFor(beat, false);
  const large = stillFor(beat, true);
  const toggle = ((): { readonly label: string; readonly act: () => void } | null => {
    if (view === "live") {
      return { label: "Show stills", act: () => { setChoice("stills"); } };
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
        <button type="button" className={styles.toggle} onClick={toggle.act}>
          {toggle.label}
        </button>
      )}
    </>
  );
}
