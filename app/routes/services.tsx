import type { MetaDescriptor } from "react-router";
import { ContactBlock } from "../components/content/ContactBlock.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { COMPANY } from "../content/company.ts";
import { SERVICES, SERVICES_PAGE } from "../content/services.ts";
import styles from "./services.module.css";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Services | Osborn Renovations" },
    { name: "description", content: SERVICES_PAGE.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

const LEAD = SERVICES.filter((service) => service.lead);
const OTHERS = SERVICES.filter((service) => !service.lead);

/** One page for all of John's services (individual pages come with photos in Phase 5). */
export default function Services() {
  return (
    <>
      <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>What we do</Kicker>
          <DisplayHeading level={1} size="page">
            Services
          </DisplayHeading>
          <p className={styles.intro}>{SERVICES_PAGE.intro}</p>
        </div>
      </Surface>

      <Surface material="concrete" className={styles.section}>
        <div className={`container ${styles.leadGrid}`}>
          {LEAD.map((service) => (
            <article key={service.slug} id={service.slug} className={styles.leadService}>
              <h2 className={styles.leadName}>{service.name}</h2>
              <p className={styles.summary}>{service.summary}</p>
            </article>
          ))}
        </div>
      </Surface>

      <Surface material="paper" className={styles.section}>
        <div className={`container ${styles.grid}`}>
          {OTHERS.map((service) => (
            <article key={service.slug} id={service.slug} className={styles.service}>
              <h2 className={styles.name}>{service.name}</h2>
              <p className={styles.summary}>{service.summary}</p>
            </article>
          ))}
        </div>
      </Surface>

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
