import { Link } from "react-router";
import type { Project } from "../../content/projects.ts";
import { ImageSlot } from "../content/ImageSlot.tsx";
import styles from "./WorkGrid.module.css";

/**
 * One card per published project: its first photo (or "Image coming soon"), title, town and summary.
 * Card titles are h2 on the portfolio page and h3 under a chapter heading (the home page).
 */
export function WorkGrid({ projects, headingLevel }: { projects: readonly Project[]; headingLevel: 2 | 3 }) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className={styles.grid}>
      {projects.map((project) => {
        const first = project.photos[0];
        return (
          <li key={project.slug} className={styles.card}>
            <ImageSlot photo={first?.photo ?? null} label={first?.label ?? project.title} shape="landscape" />
            <p className={styles.town}>{project.town}</p>
            <Title className={styles.title}>
              <Link to={`/work/${project.slug}`}>{project.title}</Link>
            </Title>
            <p className={styles.summary}>{project.summary}</p>
          </li>
        );
      })}
    </ul>
  );
}
