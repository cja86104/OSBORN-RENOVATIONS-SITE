import type { Project } from "../../content/projects.ts";
import { HOME } from "../../content/home.ts";
import { ButtonLink } from "../ui/ButtonLink.tsx";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./InTheMaking.module.css";
import { WorkGrid } from "./WorkGrid.tsx";

/** How many of the newest projects the home page shows. */
const SHOWN = 3;

/** Home chapter "In the Making": the newest projects and a link to all of them; nothing while there are none. */
export function InTheMaking({ projects }: { projects: readonly Project[] }) {
  if (projects.length === 0) {
    return null;
  }
  return (
    <Surface material="paper" className={styles.section}>
      <div className={`container ${styles.stack}`}>
        <Kicker>{HOME.inTheMaking.kicker}</Kicker>
        <DisplayHeading level={2} size="section">
          {HOME.inTheMaking.heading}
        </DisplayHeading>
        <WorkGrid projects={projects.slice(0, SHOWN)} headingLevel={3} />
        <ButtonLink to="/work" tone="on-light">
          {HOME.inTheMaking.linkLabel}
        </ButtonLink>
      </div>
    </Surface>
  );
}
