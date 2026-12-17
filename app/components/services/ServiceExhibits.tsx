import { Link } from "react-router";
import { HOME } from "../../content/home.ts";
import type { Project } from "../../content/projects.ts";
import { exhibitPhoto, SERVICE_EXHIBITS, type ServiceExhibit } from "../../content/service-exhibits.ts";
import { SERVICES } from "../../content/services.ts";
import { PRERENDERED_PATHS } from "../../site-routes.ts";
import { ImageSlot } from "../content/ImageSlot.tsx";
import { ButtonLink } from "../ui/ButtonLink.tsx";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./ServiceExhibits.module.css";

const SERVICES_PUBLISHED = PRERENDERED_PATHS.includes("/services");
const FEATURE_SIZES = "(min-width: 83.5rem) 43rem, (min-width: 56em) 56vw, 100vw";
const PAIR_SIZES = "(min-width: 83.5rem) 36rem, (min-width: 56em) 46vw, 100vw";

interface ServiceExhibitsProps {
  readonly projects: readonly Project[];
  readonly exhibits?: readonly ServiceExhibit[];
}

/** Editorial service exhibits, not a portfolio of jobs. Only a deliberately chosen, published
 * project photo or separately released homepage image may fill a slot; the service descriptions are John's existing verified copy. */
export function ServiceExhibits({ projects, exhibits = SERVICE_EXHIBITS }: ServiceExhibitsProps) {
  return (
    <Surface material="concrete" id="service-exhibits" className={styles.section}>
      <div className={`container ${styles.content}`}>
        <DisplayHeading level={2} size="section">{HOME.exhibits.heading}</DisplayHeading>
        <div className={styles.exhibits}>
          {exhibits.map((exhibit, index) => {
            const service = SERVICES.find((entry) => entry.slug === exhibit.service && entry.lead);
            if (service === undefined) {
              throw new Error(`Service exhibit references an unknown lead service: ${exhibit.service}`);
            }
            const selected = exhibitPhoto(exhibit, projects);
            return (
              <article key={service.slug} id={`exhibit-${service.slug}`} aria-labelledby={`exhibit-title-${service.slug}`} className={styles.exhibit}>
                <div className={styles.copy}>
                  <h3 id={`exhibit-title-${service.slug}`}>{service.name}</h3>
                  <p>{service.summary}</p>
                </div>
                <div className={styles.mount}>
                  <ImageSlot photo={selected?.photo ?? null} label={selected?.label ?? service.name} shape="landscape" caption={selected?.caption} sizes={index === 0 ? FEATURE_SIZES : PAIR_SIZES} />
                </div>
                <div className={styles.actions}>
                  {SERVICES_PUBLISHED && <ButtonLink to={`/services#${service.slug}`} tone="on-light">Explore {service.name.toLowerCase()}</ButtonLink>}
                  {selected?.project != null && <Link className={styles.projectLink} to={`/work/${selected.project.slug}`}>View project: {selected.project.title}</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Surface>
  );
}
