import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { scrollTargetForStage, stageIndex } from "../../anatomy/progress.ts";
import { ANATOMY, BEATS, TRADE_LEGEND } from "../../content/anatomy.ts";
import { SERVICES } from "../../content/services.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./AnatomySection.module.css";
import { AnatomyStage, type StageMode } from "./AnatomyStage.tsx";
import { BlueprintSketch } from "./BlueprintSketch.tsx";
import { STAGE_CHAPTER_ATTRIBUTE, anchorLine, stageChapters, useAnatomyProgress } from "./useAnatomyProgress.ts";

/** Matches the stylesheet's desktop layout (chapters beside the stage). */
const WIDE_LAYOUT = "(min-width: 56em)";
const STAGE_BEATS = BEATS.filter((beat) => beat.chip !== null);
const SERVICE_NAMES = new Map(SERVICES.map((service) => [service.slug, service.name]));

/** Nothing to subscribe to: whether the page's script runs never changes after hydration. */
function subscribeNever(): () => void {
  return () => undefined;
}
const scriptRunning = (): boolean => true;
const prerendered = (): boolean => false;

function reducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Anatomy of a Build (Phase 4): chapters that drive a sticky stage. The chapters are the content;
 * the stage illustrates them. Scrolling sets the build progress; a stage button scrolls to its chapter.
 * The stage shows the blueprint drawing until the 3D is ready, and keeps it when 3D is unavailable.
 */
export function AnatomySection() {
  const chaptersRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useAnatomyProgress(chaptersRef);
  const active = stageIndex(progress);
  // stills: the blueprint drawing (and, without WebGL, stays so); loading: the 3D code is on its way; live: the 3D.
  const [mode, setMode] = useState<StageMode>("stills");
  // The buttons need the page's script; without it they stay hidden and the chapters still read in full.
  const scripted = useSyncExternalStore(subscribeNever, scriptRunning, prerendered);

  useEffect(() => {
    const row = stagesRef.current;
    const button = row?.querySelectorAll("button")[active];
    if (row && button) {
      row.scrollTo({ left: Math.max(0, button.offsetLeft - 16), behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }, [active]);

  const goToStage = (index: number): void => {
    const root = chaptersRef.current;
    const chapter = root === null ? undefined : stageChapters(root)[index];
    if (chapter === undefined) {
      return;
    }
    const rect = chapter.getBoundingClientRect();
    // Phones: the stage sits over the top of the screen, so land the chapter's heading just below it.
    const stageBox = stageRef.current?.getBoundingClientRect();
    const headingLine = matchMedia(WIDE_LAYOUT).matches || stageBox === undefined ? undefined : stageBox.bottom + 8;
    scrollTo({
      top: scrollTargetForStage(index, rect.top, rect.height, anchorLine(), scrollY, headingLine),
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <Surface material="granite" className={styles.section}>
      <div className={`container ${styles.header}`}>
        <Kicker>{ANATOMY.kicker}</Kicker>
        <DisplayHeading level={2} size="section">
          {ANATOMY.heading}
        </DisplayHeading>
        <p className={styles.intro}>{ANATOMY.intro}</p>
      </div>
      <div className={styles.layout}>
        <div ref={stageRef} className={`material-granite ${styles.stage}`} data-anatomy={mode}>
          {mode !== "live" && (
            <div className={styles.view}>
              <BlueprintSketch />
            </div>
          )}
          <AnatomyStage progress={progress} onMode={setMode} />
          <p className={styles.caption}>{ANATOMY.caption}</p>
          <nav ref={stagesRef} className={styles.stages} aria-label="Build stages">
            {STAGE_BEATS.map((beat, index) => (
              <button
                key={beat.id}
                type="button"
                hidden={!scripted}
                aria-current={index === active ? "step" : undefined}
                onClick={() => {
                  goToStage(index);
                }}
              >
                {beat.chip}
              </button>
            ))}
          </nav>
        </div>
        <div ref={chaptersRef} className={styles.chapters}>
          {BEATS.map((beat) => (
            <article
              key={beat.id}
              className={styles.chapter}
              {...(beat.chip === null ? {} : { [STAGE_CHAPTER_ATTRIBUTE]: "" })}
            >
              <p className={styles.number}>{beat.number}</p>
              <h3 className={styles.title}>{beat.title}</h3>
              <p className={styles.text}>{beat.text}</p>
              {beat.id === "systems" && (
                <ul className={styles.legend}>
                  {TRADE_LEGEND.map((entry) => (
                    <li key={entry.token}>
                      <span className={styles.swatch} style={{ backgroundColor: `var(${entry.token})` }} aria-hidden="true"></span>
                      {entry.label}
                    </li>
                  ))}
                </ul>
              )}
              {beat.services.length > 0 && (
                <ul className={styles.links} aria-label={`Services: ${beat.title}`}>
                  {beat.services.map((slug) => (
                    <li key={slug}>
                      <Link to={`/services#${slug}`}>{SERVICE_NAMES.get(slug)}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </Surface>
  );
}
