import type { ReactNode } from "react";
import { Link } from "react-router";
import styles from "./ButtonLink.module.css";

/** A route on this site (router link), or any other address such as tel: (plain link). */
type ButtonTarget = { to: string; href?: undefined } | { href: string; to?: undefined };

type ButtonLinkProps = ButtonTarget & {
  /** "on-dark" for granite, steel and graphite surfaces; "on-light" for concrete and paper. */
  tone: "on-dark" | "on-light";
  children: ReactNode;
};

/** Square, solid call-to-action link (spec §3.6). */
export function ButtonLink(props: ButtonLinkProps) {
  const className = `${styles.button} ${props.tone === "on-dark" ? styles.onDark : styles.onLight}`;
  if (props.href !== undefined) {
    return (
      <a href={props.href} className={className}>
        {props.children}
      </a>
    );
  }
  return (
    <Link to={props.to} className={className}>
      {props.children}
    </Link>
  );
}
