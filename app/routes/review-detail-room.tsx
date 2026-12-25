import type { MetaDescriptor } from "react-router";
import { ServiceSpecimen } from "../components/services/ServiceSpecimen.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { SPECIMEN_DIVISIONS } from "../detail-room/catalog.ts";
import styles from "./review-detail-room.module.css";

export function meta(): MetaDescriptor[] {
  return [{ title: "Detail Room specimen review" }, { name: "robots", content: "noindex, nofollow" }];
}

/** Local review build only. Completed illustrations, not project photography or public service controls. */
export default function ReviewDetailRoom() {
  return (
    <>
      <Surface material="granite" className={styles.opening}>
        <div className="container">
          <p className={styles.kicker}>Local specimen review</p>
          <DisplayHeading level={1} size="hero">The Detail Room</DisplayHeading>
          <p className={styles.intro}>Architectural specimens for all 17 services.</p>
          <nav className={styles.index} aria-label="Review specimens">
            {SPECIMEN_DIVISIONS.map((division) => <a key={division.id} href={"#division-" + division.id}>{division.name}</a>)}
          </nav>
        </div>
      </Surface>
      {SPECIMEN_DIVISIONS.map((division) => (
        <section key={division.id} id={"division-" + division.id} className={styles.division} data-division={division.id} aria-labelledby={"heading-" + division.id}>
          <Surface material="steel" as="div" className={styles.divisionHeading}>
            <div className="container">
              <h2 id={"heading-" + division.id} className={styles.divisionName}>{division.name}</h2>
              <nav className={styles.index} aria-label={division.name + " specimens"}>
                {division.entries.map(({ service }) => <a key={service.slug} href={"#" + service.slug}>{service.name}</a>)}
              </nav>
            </div>
          </Surface>
          {division.entries.map(({ service, specimen }, index) => (
            <Surface key={service.slug} material={index % 2 === 0 ? "paper" : "concrete"} id={service.slug} className={styles.section}>
              <div className={`container ${styles.layout}`}>
                <div className={styles.reading}>
                  <DisplayHeading level={3} size="page">{service.name}</DisplayHeading>
                  <p>{service.summary}</p>
                </div>
                <ServiceSpecimen specimen={specimen} />
              </div>
            </Surface>
          ))}
        </section>
      ))}
    </>
  );
}
