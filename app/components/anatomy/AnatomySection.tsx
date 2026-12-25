import { memo, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { scrollTargetForStage, stageIndex } from "../../anatomy/progress.ts";
import { ANATOMY, BEATS, TRADE_LEGEND } from "../../content/anatomy.ts";
import type { Photo } from "../../content/photos.ts";
import { SERVICES } from "../../content/services.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./AnatomySection.module.css";
import { AnatomyStage, type StageMode } from "./AnatomyStage.tsx";
import { STAGE_CHAPTER_ATTRIBUTE, readingGeometry, stageChapters, useAnatomyProgress } from "./useAnatomyProgress.ts";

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

/** Sawdust behind each chapter (decoration): two pictures, turned and scaled differently per chapter
 * by the stylesheet. Lazy: they download as the section comes near, never ahead of the opening. */
const SAWDUST_A: Photo = { src: "/textures/sawdust-a-1040.webp", width: 1040, height: 968, alt: "" };
const SAWDUST_B: Photo = { src: "/textures/sawdust-b-1040.webp", width: 1040, height: 1118, alt: "" };

/** The chapters never change, so scrolling (which re-renders the section every frame) skips them. */
const Chapters = memo(function Chapters() {
  return BEATS.map((beat, index) => {
    const sawdust = index % 2 === 0 ? SAWDUST_A : SAWDUST_B;
    return (
    <article
      key={beat.id}
      className={styles.chapter}
      {...(beat.chip === null ? {} : { [STAGE_CHAPTER_ATTRIBUTE]: "" })}
    >
      <div className={styles.sawdust} aria-hidden="true">
        <img src={sawdust.src} width={sawdust.width} height={sawdust.height} alt={sawdust.alt} loading="lazy" decoding="async" />
      </div>
      <p className={styles.number}>{beat.number}</p>
      <h3 className={styles.title}>{beat.title}</h3>
      <p className={styles.text}>{beat.text}</p>
      <dl className={styles.details}>
        {beat.details.map((detail) => (
          <div key={detail.label}>
            <dt>{detail.label}</dt>
            <dd>{detail.text}</dd>
          </div>
        ))}
      </dl>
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
    );
  });
});

/**
 * Anatomy of a Build (Phase 4): chapters that drive a sticky stage. The chapters are the content;
 * the stage illustrates them. Scrolling sets the build progress; a stage button scrolls to its chapter.
 * The stage shows the blueprint drawing until the 3D is ready, and a still of the current stage when
 * 3D is unavailable or declined.
 */
export function AnatomySection() {
  const chaptersRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progress = useAnatomyProgress(chaptersRef, stageRef);
  const active = stageIndex(progress);
  // stills: the blueprint drawing or a still picture; loading: the 3D code is on its way; live: the 3D.
  const [mode, setMode] = useState<StageMode>("stills");
  // The buttons need the page's script; without it they stay hidden and the chapters still read in full.
  const scripted = useSyncExternalStore(subscribeNever, scriptRunning, prerendered);
  // Told to screen readers after a stage button: the button keeps focus, so say where the page went.
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const row = stagesRef.current;
    const button = row?.querySelectorAll("button")[active];
    if (row && button) {
      row.scrollTo({ left: Math.max(0, button.offsetLeft - 16), behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }, [active]);

  const goToStage = (index: number): void => {
    const chip = STAGE_BEATS[index]?.chip;
    if (chip !== undefined && chip !== null) {
      setAnnouncement(`Showing: ${chip}`);
    }
    const root = chaptersRef.current;
    const chapter = root === null ? undefined : stageChapters(root)[index];
    if (chapter === undefined) {
      return;
    }
    const rect = chapter.getBoundingClientRect();
    // On phones the chapter must land in the reading pane above the model.
    const { anchor, headingLine } = readingGeometry(stageRef.current);
    scrollTo({
      top: scrollTargetForStage(index, rect.top, rect.height, anchor, scrollY, headingLine),
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <Surface material="granite" id="anatomy-of-a-build" className={styles.section}>
      <div className={`container ${styles.header}`}>
        <Kicker>{ANATOMY.kicker}</Kicker>
        <DisplayHeading level={2} size="section">
          {ANATOMY.heading}
        </DisplayHeading>
        <p className={styles.intro}>{ANATOMY.intro}</p>
      </div>
      <div className={styles.layout}>
        <div ref={stageRef} className={`material-granite ${styles.stage}`} data-anatomy={mode}>
          <AnatomyStage progress={progress} onMode={setMode} />
          <p className={styles.caption}>{ANATOMY.caption}</p>
          <p className={styles.status} role="status">
            {announcement}
          </p>
          <nav ref={stagesRef} className={styles.stages} aria-label="Build stages" hidden={!scripted}>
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
          <Chapters />
        </div>
      </div>
    </Surface>
  );
}
