import wordmarkChalk from "../../assets/brand/wordmark-chalk.png";
import type { CompanyFacts } from "../../content/company.ts";
import { Surface } from "../ui/Surface.tsx";
import { NavItemLink } from "./NavItemLink.tsx";
import { type NavItem, isPhoneItem } from "./nav-items.ts";
import styles from "./SiteFooter.module.css";

interface SiteFooterProps {
  items: readonly NavItem[];
  legal: readonly NavItem[];
  company: CompanyFacts;
}

/**
 * Graphite footer on every page: wordmark and copyright; how to reach John (phone, email once
 * the mailbox is confirmed, town); the PA registration Pennsylvania requires on all advertising;
 * page links (not the estimate or phone buttons) and legal links.
 */
export function SiteFooter({ items, legal, company }: SiteFooterProps) {
  const links = items.filter((item) => item.emphasis === "link" && !isPhoneItem(item));
  return (
    <Surface material="graphite" as="footer" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img src={wordmarkChalk} alt="Osborn Renovations" width={357} height={96} className={styles.wordmark} />
          <p className={styles.small}>{`© ${company.legalName}`}</p>
        </div>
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
          <span>{`${company.locality}, ${company.region}`}</span>
          <span className={styles.small}>
            {`PA Home Improvement Contractor Registration ${company.registration}${company.insured ? " · Insured" : ""}`}
          </span>
        </address>
        {links.length > 0 && (
          <nav aria-label="Footer" className={styles.nav}>
            <ul className={styles.list}>
              {links.map((item) => (
                <li key={item.href}>
                  <NavItemLink item={item} variant="footer" />
                </li>
              ))}
            </ul>
          </nav>
        )}
        {legal.length > 0 && (
          <nav aria-label="Legal" className={styles.nav}>
            <ul className={styles.list}>
              {legal.map((item) => (
                <li key={item.href}>
                  <NavItemLink item={item} variant="footer" />
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </Surface>
  );
}
