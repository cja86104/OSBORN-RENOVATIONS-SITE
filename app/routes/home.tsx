import { AnatomySection } from "../components/anatomy/AnatomySection.tsx";
import { ContactBlock } from "../components/content/ContactBlock.tsx";
import { ProcessSteps } from "../components/content/ProcessSteps.tsx";
import { ButtonLink } from "../components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { InTheMaking } from "../components/work/InTheMaking.tsx";
import { COMPANY } from "../content/company.ts";
import { HOME } from "../content/home.ts";
import { PROJECTS } from "../content/projects.ts";
import { SERVICES } from "../content/services.ts";
import { businessJsonLd } from "../content/structured-data.ts";
import { PRERENDERED_PATHS } from "../site-routes.ts";
import type { Route } from "./+types/home";
import styles from "./home.module.css";

const SERVICES_PAGE_PUBLISHED = PRERENDERED_PATHS.includes("/services");

export function meta(): Route.MetaDescriptors {
  return [
    { title: "Osborn Renovations" },
    { name: "description", content: HOME.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
    { "script:ld+json": businessJsonLd(COMPANY) },
  ];
}

/** Home: granite opening → Anatomy of a Build (granite) → In the Making (paper, once projects exist) → steel promise → concrete services → paper process and contact. */
export default function Home() {
  return (
    <>
      <Surface material="granite" className={styles.opening}>
        <div className={`container ${styles.openingContent}`}>
          <DisplayHeading level={1} size="hero">
            {COMPANY.headline}
          </DisplayHeading>
          <p className={styles.intro}>{HOME.intro}</p>
          <ButtonLink href={`tel:${COMPANY.phone.tel}`} tone="on-dark">
            {`Call or text ${COMPANY.phone.display}`}
          </ButtonLink>
        </div>
      </Surface>

      <AnatomySection />

      <InTheMaking projects={PROJECTS} />

      <Surface material="steel" className={styles.section}>
        <figure className={`container ${styles.promise}`}>
          <blockquote className={styles.quote}>
            <p>{COMPANY.promise}</p>
          </blockquote>
          <figcaption className={styles.attribution}>{`${COMPANY.owner.name}, ${COMPANY.owner.title}`}</figcaption>
        </figure>
      </Surface>

      <Surface material="concrete" className={styles.section}>
        <div className={`container ${styles.stack}`}>
          <Kicker>Services</Kicker>
          <DisplayHeading level={2} size="section">
            {HOME.services.heading}
          </DisplayHeading>
          <p className={styles.lead}>{HOME.services.intro}</p>
          <ul className={styles.services}>
            {SERVICES.map((service) => (
              <li key={service.slug} className={service.lead ? styles.leadService : styles.service}>
                {service.name}
              </li>
            ))}
          </ul>
          {SERVICES_PAGE_PUBLISHED && (
            <ButtonLink to="/services" tone="on-light">
              About our services
            </ButtonLink>
          )}
        </div>
      </Surface>

      <Surface material="paper" className={styles.section}>
        <div className={`container ${styles.stack}`}>
          <Kicker>From first call to final walkthrough</Kicker>
          <DisplayHeading level={2} size="section">
            {HOME.process.heading}
          </DisplayHeading>
          <ProcessSteps steps={HOME.process.steps} />
        </div>
      </Surface>

      <Surface material="paper" className={`${styles.section} ${styles.contactSection}`}>
        <div className={`container ${styles.stack}`}>
          <Kicker>Contact</Kicker>
          <DisplayHeading level={2} size="section">
            {HOME.contact.heading}
          </DisplayHeading>
          <ContactBlock company={COMPANY} />
        </div>
      </Surface>
    </>
  );
}
