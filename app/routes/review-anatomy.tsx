import { useEffect, useRef, useState } from "react";
import { type MetaDescriptor, useSearchParams } from "react-router";
import type { AnatomyEngine } from "../anatomy/engine.ts";
import { loadAnatomyEngine } from "../anatomy/load.ts";
import { STILL_PROGRESS } from "../anatomy/stills.ts";
import { BEATS } from "../content/anatomy.ts";
import styles from "./review-anatomy.module.css";

/**
 * Local review page (npm run build:review only; never part of the live site): the 3D house alone,
 * filling the window, at one beat (?stage=0 for The plan to 6 for Complete; default Complete).
 * `npm run stills` photographs it to make the still pictures.
 */
export const handle = { siteShell: false };

export function meta(): MetaDescriptor[] {
  return [{ title: "Anatomy review" }, { name: "robots", content: "noindex, nofollow" }];
}

export default function ReviewAnatomy() {
  const [params] = useSearchParams();
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const index = Math.min(BEATS.length - 1, Math.max(0, Math.round(Number(params.get("stage") ?? BEATS.length - 1)) || 0));
  const beat = BEATS[index] ?? BEATS[BEATS.length - 1];
  const opening = params.get("view") === "opening";

  useEffect(() => {
    const host = hostRef.current;
    if (host === null || beat === undefined) {
      return undefined;
    }
    let cancelled = false;
    let engine: AnatomyEngine | null = null;
    let disposeOpening: (() => void) | undefined;
    if (opening) {
      void import("../anatomy/review-opening.ts").then(({ renderOpening }) => {
        if (cancelled) return;
        disposeOpening = renderOpening(host);
        setReady(true);
      }).catch((error: unknown) => {
        console.error(error);
      });
      return () => {
        cancelled = true;
        disposeOpening?.();
      };
    }
    loadAnatomyEngine()
      .then(({ startAnatomy }) => {
        if (cancelled) {
          return;
        }
        engine = startAnatomy(host, {
          reducedMotion: true,
          narrow: false,
          capture: true,
          onContextLost: () => undefined,
          onFrame: () => {
            setReady(true);
          },
        });
        engine.setProgress(STILL_PROGRESS[beat.id], true);
      })
      .catch((error: unknown) => {
        console.error(error);
      });
    return () => {
      cancelled = true;
      engine?.dispose();
    };
  }, [beat, opening]);

  return (
    <main className={`material-granite ${styles.page}`}>
      <p className={styles.title}>{opening ? "Completed house — opening still" : beat?.title}</p>
      <div ref={hostRef} className={styles.host} data-ready={ready ? "true" : "false"} />
    </main>
  );
}
