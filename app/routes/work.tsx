import type { MetaDescriptor } from "react-router";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { WorkGrid } from "../components/work/WorkGrid.tsx";
import { PhotoExhibition } from "../components/work/PhotoExhibition.tsx";
import { EXHIBITION } from "../content/exhibition.ts";
import { PROJECTS } from "../content/projects.ts";
import { WORK_PAGE } from "../content/work.ts";
import styles from "./work.module.css";

export function meta(): MetaDescriptor[] {
  return [
    { title: `${WORK_PAGE.heading} | Osborn Renovations` },
    { name: "description", content: EXHIBITION.length > 0 ? WORK_PAGE.galleryDescription : WORK_PAGE.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

/** The standalone exhibition and independently released projects, if any. */
export default function Work() {
  const first = EXHIBITION[0];
  return (
    <>
      {first !== undefined ? <PhotoExhibition category={first} categories={EXHIBITION} indexPage /> : <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>{WORK_PAGE.kicker}</Kicker>
          <DisplayHeading level={1} size="page">
            {WORK_PAGE.heading}
          </DisplayHeading>
          <p className={styles.intro}>{WORK_PAGE.intro}</p>
        </div>
      </Surface>}
      {PROJECTS.length > 0 && <Surface material="paper" className={styles.section}>
        <div className="container">
          {first !== undefined && <DisplayHeading level={2} size="section">Project stories</DisplayHeading>}
          <WorkGrid projects={PROJECTS} headingLevel={first === undefined ? 2 : 3} />
        </div>
      </Surface>}
    </>
  );
}
