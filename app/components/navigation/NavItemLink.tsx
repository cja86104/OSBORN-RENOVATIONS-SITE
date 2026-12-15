import { Link } from "react-router";
import { ButtonLink } from "../ui/ButtonLink.tsx";
import type { NavItem } from "./nav-items.ts";
import styles from "./NavItemLink.module.css";

interface NavItemLinkProps {
  item: NavItem;
  variant: "bar" | "menu" | "footer";
  /** Called when the link is activated, e.g. to close the phone menu. */
  onNavigate?: () => void;
}

/** One navigation item: buttons (estimate, phone) as ButtonLinks, the portal as an external link, pages as router links. */
export function NavItemLink({ item, variant, onNavigate }: NavItemLinkProps) {
  if (item.emphasis === "button") {
    return (
      <span onClickCapture={onNavigate} className={styles.buttonWrap}>
        {item.external ? (
          <ButtonLink href={item.href} tone="on-dark">
            {item.label}
          </ButtonLink>
        ) : (
          <ButtonLink to={item.href} tone="on-dark">
            {item.label}
          </ButtonLink>
        )}
      </span>
    );
  }
  const className = `${styles.link} ${styles[variant]}`;
  if (item.external) {
    return (
      <a href={item.href} className={className} onClick={onNavigate}>
        {item.label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className} onClick={onNavigate}>
      {item.label}
    </Link>
  );
}
