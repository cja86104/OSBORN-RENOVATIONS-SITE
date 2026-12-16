import { Link } from "react-router";
import { AnatomySection } from "../components/anatomy/AnatomySection.tsx";
import { ContactBlock } from "../components/content/ContactBlock.tsx";
import { OpeningSpecimen } from "../components/content/OpeningSpecimen.tsx";
import { ProcessSteps } from "../components/content/ProcessSteps.tsx";
import { ServiceExplorer } from "../components/services/ServiceExplorer.tsx";
import { ServiceExhibits } from "../components/services/ServiceExhibits.tsx";
import { ButtonLink } from "../components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { InTheMaking } from "../components/work/InTheMaking.tsx";
import { ABOUT } from "../content/about.ts";
import { COMPANY } from "../content/company.ts";
import { HOME } from "../content/home.ts";
import { PROJECTS } from "../content/projects.ts";
import { businessJsonLd } from "../content/structured-data.ts";
import type { Route } from "./+types/home";
import styles from "./home.module.css";

export function meta(): Route.MetaDescriptors {
  return [
    { title: "Osborn Renovations" },
    { name: "description", content: HOME.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
    { "script:ld+json": businessJsonLd(COMPANY) },
  ];
}

/** Home: opening, Anatomy of a Build, service explorer, lead service exhibits, genuine work, process and owner/contact. */
export default function Home() {
  return (
    <>
      <Surface material="granite" id="opening" className={styles.opening}>
        <div className={`container ${styles.openingContent}`}>
          <div className={styles.openingCopy}>
            <DisplayHeading level={1} size="hero">
              {COMPANY.headline}
            </DisplayHeading>
            <p className={styles.intro}>{HOME.intro}</p>
            <ButtonLink href={`tel:${COMPANY.phone.tel}`} tone="on-dark">
              {`Call or text ${COMPANY.phone.display}`}
            </ButtonLink>
          </div>
          <div className={styles.openingFigure}>
            <figure>
              <OpeningSpecimen />
              <figcaption className={styles.openingCaption}>Architectural illustration, not an actual Osborn project.</figcaption>
            </figure>
            <a href="#anatomy-of-a-build" className={styles.buildLink}>Explore the build <span aria-hidden="true" className={styles.downArrow} /></a>
          </div>
        </div>
      </Surface>

      <AnatomySection />

      <ServiceExplorer />

      <ServiceExhibits projects={PROJECTS} />

      <InTheMaking projects={PROJECTS} />

      <Surface material="paper" id="construction-process" className={styles.section}>
        <div className={`container ${styles.stack}`}>
          <Kicker>From first call to final walkthrough</Kicker>
          <DisplayHeading level={2} size="section">
            {HOME.process.heading}
          </DisplayHeading>
          <ProcessSteps steps={HOME.process.steps} />
        </div>
      </Surface>

      <Surface material="graphite" id="owner-and-contact" className={styles.section}>
        <div className={`container ${styles.closingLayout}`}>
          <div className={styles.owner}>
            <figure className={styles.promise}>
              <blockquote className={styles.quote}>
                <p>{COMPANY.promise}</p>
              </blockquote>
              <figcaption className={styles.attribution}>{`${COMPANY.owner.name}, ${COMPANY.owner.title}`}</figcaption>
            </figure>
            <p className={styles.credentials}>{ABOUT.credentials}</p>
            <Link to="/about" className={styles.ownerLink}>Read John's story</Link>
          </div>
          <div className={styles.contact}>
            <DisplayHeading level={2} size="section">
              {HOME.contact.heading}
            </DisplayHeading>
            <ContactBlock company={COMPANY} />
          </div>
        </div>
      </Surface>
    </>
  );
}
