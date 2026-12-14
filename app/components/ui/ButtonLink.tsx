import type { ReactNode } from "react";
import { Link } from "react-router";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  to: string;
  /** "on-dark" for granite, steel and graphite surfaces; "on-light" for concrete and paper. */
  tone: "on-dark" | "on-light";
  children: ReactNode;
}

/** Square, solid call-to-action link (spec §3.6). */
export function ButtonLink({ to, tone, children }: ButtonLinkProps) {
  const toneClass = tone === "on-dark" ? styles.onDark : styles.onLight;
  return (
    <Link to={to} className={`${styles.button} ${toneClass}`}>
      {children}
    </Link>
  );
}
