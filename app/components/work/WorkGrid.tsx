import { Link } from "react-router";
import type { Project } from "../../content/projects.ts";
import { ImageSlot } from "../content/ImageSlot.tsx";
import styles from "./WorkGrid.module.css";

/** One card per published project: its first photo (or "Image coming soon"), title, town and summary. */
export function WorkGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className={styles.grid}>
      {projects.map((project) => {
        const first = project.photos[0];
        return (
          <li key={project.slug} className={styles.card}>
            <ImageSlot photo={first?.photo ?? null} label={first?.label ?? project.title} shape="landscape" />
            <p className={styles.town}>{project.town}</p>
            <h2 className={styles.title}>
              <Link to={`/work/${project.slug}`}>{project.title}</Link>
            </h2>
            <p className={styles.summary}>{project.summary}</p>
          </li>
        );
      })}
    </ul>
  );
}
