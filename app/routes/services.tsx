import type { MetaDescriptor } from "react-router";
import { DetailRoom } from "../components/services/DetailRoom.tsx";
import { ContactBlock } from "../components/content/ContactBlock.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { COMPANY } from "../content/company.ts";
import { SERVICE_DIVISIONS } from "../content/service-divisions.ts";
import { SERVICES_PAGE } from "../content/services.ts";
import styles from "./services.module.css";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Services | Osborn Renovations" },
    { name: "description", content: SERVICES_PAGE.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

/** The Detail Room: a native, complete specification schedule, even without scripts. */
export default function Services() {
  return (
    <>
      <Surface material="granite" className={styles.opening}>
        <div className={`container ${styles.openingGrid}`}>
          <div className={styles.openingCopy}>
            <Kicker>Services</Kicker>
            <h1 className={styles.headline}>{SERVICES_PAGE.heading}</h1>
            <p className={styles.intro}>{SERVICES_PAGE.intro}</p>
          </div>
          <nav aria-label="Service divisions" className={styles.divisionIndex}>
            <p className={styles.indexLabel}>Explore our services</p>
            <ul className={styles.plates}>
              {SERVICE_DIVISIONS.map((division) => (
                <li key={division.id}>
                  <Surface material="graphite" as="div" className={styles.plate}>
                    <a href={`#division-${division.id}`} className={styles.plateLink}>
                      <span className={styles.plateName}>{division.name}</span>
                      <span className={styles.plateCount}>{division.services.length} services</span>
                      <span className={styles.chevron} aria-hidden="true" />
                    </a>
                  </Surface>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Surface>

      <DetailRoom />

      <Surface material="graphite" className={`${styles.section} ${styles.contactSection}`}>
        <div className={`container ${styles.stack}`}>
          <Kicker>Contact</Kicker>
          <DisplayHeading level={2} size="section">
            {SERVICES_PAGE.contactHeading}
          </DisplayHeading>
          <ContactBlock company={COMPANY} />
        </div>
      </Surface>
    </>
  );
}
