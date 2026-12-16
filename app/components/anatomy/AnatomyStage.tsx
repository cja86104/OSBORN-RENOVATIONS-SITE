import { useEffect, useRef } from "react";
import type { AnatomyEngine, LabelPosition } from "../../anatomy/engine.ts";
import { loadAnatomyEngine } from "../../anatomy/load.ts";
import styles from "./AnatomyStage.module.css";

export type StageMode = "stills" | "loading" | "live";

interface AnatomyStageProps {
  /** Build progress from the chapters (0–6). */
  progress: number;
  onMode: (mode: StageMode) => void;
}

const LABELS: readonly { readonly id: LabelPosition["id"]; readonly text: string; readonly token: string }[] = [
  { id: "plumbing", text: "Plumbing", token: "--trade-hot" },
  { id: "electrical", text: "Electrical", token: "--trade-power" },
  { id: "air", text: "Heating and air", token: "--trade-air" },
];

/** Matches the stylesheet's desktop layout. */
const WIDE_LAYOUT = "(min-width: 56em)";

function webglAvailable(): boolean {
  const canvas = document.createElement("canvas");
  return canvas.getContext("webgl2") !== null || canvas.getContext("webgl") !== null;
}

/**
 * The live 3D house. Its code loads only when the stage comes within a screen of view; it is created
 * only if the visitor is still on the page when the code arrives, and released when they leave.
 */
export function AnatomyStage({ progress, onMode }: AnatomyStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<AnatomyEngine | null>(null);
  const progressRef = useRef(progress);
  const labelRefs = useRef(new Map<LabelPosition["id"], HTMLSpanElement>());

  useEffect(() => {
    progressRef.current = progress;
    engineRef.current?.setProgress(progress);
  }, [progress]);

  useEffect(() => {
    const host = hostRef.current;
    if (host === null || !webglAvailable()) {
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
      onMode("loading");
      loadAnatomyEngine()
        .then(({ startAnatomy }) => {
          if (cancelled) {
            return;
          }
          engine = startAnatomy(host, {
            reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
            narrow: !matchMedia(WIDE_LAYOUT).matches,
            onContextLost: () => {
              onMode("stills");
            },
            onFrame: placeLabels,
          });
          engineRef.current = engine;
          engine.setProgress(progressRef.current, true);
          onMode("live");
        })
        .catch(() => {
          if (!cancelled) {
            onMode("stills");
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
  }, [onMode]);

  return (
    <div ref={hostRef} className={styles.host}>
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
    </div>
  );
}
