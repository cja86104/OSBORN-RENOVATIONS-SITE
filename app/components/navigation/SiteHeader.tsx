import { useCallback, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import wordmarkChalk from "../../assets/brand/wordmark-chalk.png";
import { Surface } from "../ui/Surface.tsx";
import { MobileMenu } from "./MobileMenu.tsx";
import { NavItemLink } from "./NavItemLink.tsx";
import type { NavItem } from "./nav-items.ts";
import styles from "./SiteHeader.module.css";

/**
 * Granite header: the wordmark links home; from 64em (1024px at a 16px default font) the items
 * sit inline, below that a Menu button opens the full-screen menu. With no items, only the
 * wordmark shows.
 */
export function SiteHeader({ items }: { items: readonly NavItem[] }) {
  const location = useLocation();
  // The menu is open only on the page where it was opened, so any navigation (a link, Back,
  // Forward) closes it.
  const [menuOpenedAt, setMenuOpenedAt] = useState<string | null>(null);
  const menuOpen = menuOpenedAt === location.key;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();
  const closeMenu = useCallback(() => {
    setMenuOpenedAt(null);
  }, []);

  return (
    <Surface material="granite" as="header" className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link ref={brandRef} to="/" className={styles.brand}>
          <img src={wordmarkChalk} alt="Osborn Renovations" width={357} height={96} className={styles.wordmark} />
        </Link>
        {items.length > 0 && (
          <>
            <nav aria-label="Main" className={styles.desktopNav}>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item.href}>
                    <NavItemLink item={item} variant="bar" />
                  </li>
                ))}
              </ul>
            </nav>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => {
                setMenuOpenedAt(location.key);
              }}
            >
              Menu
            </button>
            <MobileMenu
              id={menuId}
              items={items}
              open={menuOpen}
              onClose={closeMenu}
              returnFocusTo={menuButtonRef}
              desktopFocusTo={brandRef}
            />
          </>
        )}
      </div>
    </Surface>
  );
}
