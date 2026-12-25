import { SERVICE_AREA_LABEL, type CompanyFacts } from "../../content/company.ts";
import styles from "./ContactBlock.module.css";

/** How to reach John: phone (call or text), email once confirmed, reply promise, hours and area. */
export function ContactBlock({ company }: { company: CompanyFacts }) {
  return (
    <address className={styles.contact}>
      <span className={styles.label}>{company.phone.text ? "Call or text" : "Call"}</span>
      <a href={`tel:${company.phone.tel}`} className={styles.phone}>
        {company.phone.display}
      </a>
      {company.email.verified && (
        <a href={`mailto:${company.email.address}`} className={styles.email}>
          {company.email.address}
        </a>
      )}
      <p className={styles.promise}>{company.responsePromise}</p>
      <dl className={styles.details}>
        <div>
          <dt>Hours</dt>
          <dd>{company.hours.display}</dd>
        </div>
        <div>
          <dt>Area</dt>
          <dd>{SERVICE_AREA_LABEL}</dd>
        </div>
        <div>
          <dt>Work</dt>
          <dd>{company.clients}</dd>
        </div>
      </dl>
    </address>
  );
}
