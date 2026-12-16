import { Link } from "react-router";
import { PHOTO_SIZES } from "../../content/photos.ts";
import type { Project } from "../../content/projects.ts";
import { SERVICES } from "../../content/services.ts";
import { ImageSlot } from "../content/ImageSlot.tsx";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import { BeforeAfter } from "./BeforeAfter.tsx";
import styles from "./ProjectPage.module.css";

const SERVICE_NAMES = new Map(SERVICES.map((service) => [service.slug, service.name]));

/** A project case study: title and town, the services involved, the story, and every photo with its caption. */
export function ProjectPage({ project }: { project: Project }) {
  return (
    <>
      <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>{project.town}</Kicker>
          <DisplayHeading level={1} size="page">
            {project.title}
          </DisplayHeading>
          <ul className={styles.services} aria-label="Services on this job">
            {project.services.map((slug) => (
              <li key={slug}>
                <Link to={`/services#${slug}`}>{SERVICE_NAMES.get(slug) ?? slug}</Link>
              </li>
            ))}
          </ul>
        </div>
      </Surface>
      <Surface material="paper" className={styles.section}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.story}>
            {project.story.map((paragraph, index) => (
              // Paragraphs are never reordered, so their place is a stable key (and two equal paragraphs cannot collide).
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {project.comparison !== null && (
            <BeforeAfter
              before={project.comparison.before}
              after={project.comparison.after}
              caption={project.comparison.caption}
            />
          )}
          {project.photos.length > 0 && (
            <div className={styles.gallery}>
              {project.photos.map((entry) => (
                <ImageSlot
                  key={entry.label}
                  photo={entry.photo}
                  label={entry.label}
                  shape="landscape"
                  caption={entry.caption}
                  sizes={PHOTO_SIZES.gallery}
                />
              ))}
            </div>
          )}
        </div>
      </Surface>
    </>
  );
}
