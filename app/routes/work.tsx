import type { MetaDescriptor } from "react-router";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { WorkGrid } from "../components/work/WorkGrid.tsx";
import { PROJECTS } from "../content/projects.ts";
import { WORK_PAGE } from "../content/work.ts";
import styles from "./work.module.css";

export function meta(): MetaDescriptor[] {
  return [
    { title: `${WORK_PAGE.heading} | Osborn Renovations` },
    { name: "description", content: WORK_PAGE.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

/** The portfolio: every published project. The route exists only once there is one (app/routes.ts). */
export default function Work() {
  return (
    <>
      <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>{WORK_PAGE.kicker}</Kicker>
          <DisplayHeading level={1} size="page">
            {WORK_PAGE.heading}
          </DisplayHeading>
          <p className={styles.intro}>{WORK_PAGE.intro}</p>
        </div>
      </Surface>
      <Surface material="paper" className={styles.section}>
        <div className="container">
          <WorkGrid projects={PROJECTS} headingLevel={2} />
        </div>
      </Surface>
    </>
  );
}
