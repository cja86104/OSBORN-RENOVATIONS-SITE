import type { ReactNode } from "react";
import styles from "./DisplayHeading.module.css";

type HeadingLevel = 1 | 2 | 3;

const HEADING_TAGS: Readonly<Record<HeadingLevel, "h1" | "h2" | "h3">> = { 1: "h1", 2: "h2", 3: "h3" };

interface DisplayHeadingProps {
  level: HeadingLevel;
  size: "hero" | "section" | "page";
  children: ReactNode;
}

/** Oversized, condensed Antonio headline. Level sets the document outline; size sets the look. */
export function DisplayHeading({ level, size, children }: DisplayHeadingProps) {
  const Tag = HEADING_TAGS[level];
  return <Tag className={`${styles.heading} ${styles[size]}`}>{children}</Tag>;
}
