import type { MetaDescriptor } from "react-router";
import { ContactBlock } from "../components/content/ContactBlock.tsx";
import { ImageSlot } from "../components/content/ImageSlot.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { ABOUT } from "../content/about.ts";
import { COMPANY } from "../content/company.ts";
import styles from "./about.module.css";

export function meta(): MetaDescriptor[] {
  return [
    { title: "About | Osborn Renovations" },
    { name: "description", content: ABOUT.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

/** About: John's portrait, his story, his promise and the registration. */
export default function About() {
  return (
    <>
      <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>{`${COMPANY.owner.name}, ${COMPANY.owner.title}`}</Kicker>
          <DisplayHeading level={1} size="page">
            About
          </DisplayHeading>
        </div>
      </Surface>

      <Surface material="paper" className={styles.section}>
        <div className={`container ${styles.storyLayout}`}>
          <div className={styles.storyWithPortrait}>
            <div className={styles.portrait}>
              <ImageSlot photo={ABOUT.portrait.photo} label={ABOUT.portrait.label} shape="portrait" />
            </div>
            <div className={styles.story}>
              {ABOUT.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <figure className={styles.promise}>
            <blockquote className={styles.quote}>
              <p>{COMPANY.promise}</p>
            </blockquote>
            <figcaption className={styles.attribution}>{COMPANY.owner.name}</figcaption>
          </figure>
        </div>
      </Surface>

      <Surface material="concrete" className={styles.credentialsBand}>
        <p className={`container ${styles.credentials}`}>{ABOUT.credentials}</p>
      </Surface>

      <Surface material="graphite" className={styles.section}>
        <div className={`container ${styles.stack}`}>
          <Kicker>Contact</Kicker>
          <DisplayHeading level={2} size="section">
            {ABOUT.contactHeading}
          </DisplayHeading>
          <ContactBlock company={COMPANY} />
        </div>
      </Surface>
    </>
  );
}
