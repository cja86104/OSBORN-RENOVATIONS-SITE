import wordmarkChalk from "../../assets/brand/wordmark-chalk.png";
import { Surface } from "../ui/Surface.tsx";
import { NavItemLink } from "./NavItemLink.tsx";
import type { NavItem } from "./nav-items.ts";
import styles from "./SiteFooter.module.css";

/** Graphite footer: wordmark, page links (not the estimate button), legal links and copyright. */
export function SiteFooter({ items, legal }: { items: readonly NavItem[]; legal: readonly NavItem[] }) {
  const links = items.filter((item) => item.emphasis === "link");
  return (
    <Surface material="graphite" as="footer" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <img src={wordmarkChalk} alt="Osborn Renovations" width={357} height={96} className={styles.wordmark} />
          <p className={styles.copyright}>© Osborn Renovations</p>
        </div>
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
