import { useCallback, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import wordmarkChalk from "../../assets/brand/wordmark-chalk.png";
import { Surface } from "../ui/Surface.tsx";
import { MobileMenu } from "./MobileMenu.tsx";
import { NavItemLink } from "./NavItemLink.tsx";
import { type NavItem, isPhoneItem } from "./nav-items.ts";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  items: readonly NavItem[];
  /** The company phone; on phones a compact Call link sits beside Menu. */
  phone: { display: string; tel: string } | null;
}

/**
 * Granite header: the wordmark links home; from 64em (1024px at a 16px default font) the items
 * sit inline, below that a compact Call link and a Menu button sit in the bar and Menu opens the
 * full-screen menu. There is no Menu when the phone is the only item (it would hold nothing
 * the Call link doesn't). With no items and no phone, only the wordmark shows.
 */
export function SiteHeader({ items, phone }: SiteHeaderProps) {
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
  const hasMenu = items.some((item) => !isPhoneItem(item));

  return (
    <Surface material="granite" as="header" className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link ref={brandRef} to="/" className={styles.brand}>
          <img src={wordmarkChalk} alt="Osborn Renovations" width={357} height={96} className={styles.wordmark} />
        </Link>
        {items.length > 0 && (
          <nav aria-label="Main" className={styles.desktopNav}>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.href}>
                  <NavItemLink item={item} variant="bar" />
                </li>
              ))}
            </ul>
          </nav>
        )}
        {(phone !== null || hasMenu) && (
          <div className={styles.actions}>
            {phone !== null && (
              <a
                href={`tel:${phone.tel}`}
                className={styles.call}
                aria-label={`Call Osborn Renovations at ${phone.display}`}
              >
                Call
              </a>
            )}
            {hasMenu && (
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
            )}
          </div>
        )}
        {hasMenu && (
          <MobileMenu
            id={menuId}
            items={items}
            open={menuOpen}
            onClose={closeMenu}
            returnFocusTo={menuButtonRef}
            desktopFocusTo={brandRef}
          />
        )}
      </div>
    </Surface>
  );
}
