import { Link } from "react-router";
import { PHOTO_SIZES } from "../../content/photos.ts";
import { type Project, cardPhoto } from "../../content/projects.ts";
import { ImageSlot } from "../content/ImageSlot.tsx";
import styles from "./WorkGrid.module.css";

interface WorkGridProps {
  projects: readonly Project[];
  /** h2 on the portfolio page, h3 under a chapter heading (the home page). */
  headingLevel: 2 | 3;
  /** Where each card links; its project page unless told otherwise (the review page links within itself). */
  hrefFor?: (project: Project) => string;
}

function projectPage(project: Project): string {
  return `/work/${project.slug}`;
}

/** One card per published project: its best photo (or "Image coming soon"), town, title and summary. */
export function WorkGrid({ projects, headingLevel, hrefFor = projectPage }: WorkGridProps) {
  const Title = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className={styles.grid}>
      {projects.map((project) => {
        const card = cardPhoto(project);
        return (
          <li key={project.slug} className={styles.card}>
            <ImageSlot photo={card.photo} label={card.label} shape="landscape" sizes={PHOTO_SIZES.card} />
            <p className={styles.town}>{project.town}</p>
            <Title className={styles.title}>
              <Link to={hrefFor(project)}>{project.title}</Link>
            </Title>
            <p className={styles.summary}>{project.summary}</p>
          </li>
        );
      })}
    </ul>
  );
}
