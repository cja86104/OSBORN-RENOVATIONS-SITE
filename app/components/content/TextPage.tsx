import type { CompanyFacts } from "../../content/company.ts";
import type { TextPageCopy } from "../../content/text-page.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./TextPage.module.css";

/** A plain reading page: granite title band, then the sections and the contact line on paper. */
export function TextPage({ copy, company }: { copy: TextPageCopy; company: CompanyFacts }) {
  return (
    <>
      <Surface material="granite" className={styles.band}>
        <div className={`container ${styles.bandContent}`}>
          <Kicker>{company.name}</Kicker>
          <DisplayHeading level={1} size="page">
            {copy.title}
          </DisplayHeading>
        </div>
      </Surface>
      <Surface material="paper" className={styles.body}>
        <div className={`container ${styles.content}`}>
          {copy.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section className={styles.section}>
            <h2 className={styles.heading}>{copy.contact.heading}</h2>
            <p>
              {`${copy.contact.intro} `}
              <a href={`tel:${company.phone.tel}`} className={styles.link}>
                {company.phone.display}
              </a>
              {company.email.verified && (
                <>
                  {" or email "}
                  <a href={`mailto:${company.email.address}`} className={styles.link}>
                    {company.email.address}
                  </a>
                </>
              )}
              .
            </p>
          </section>
          <p className={styles.updated}>
            <time dateTime={copy.updated.iso}>{`Last updated ${copy.updated.display}`}</time>
          </p>
        </div>
      </Surface>
    </>
  );
}
