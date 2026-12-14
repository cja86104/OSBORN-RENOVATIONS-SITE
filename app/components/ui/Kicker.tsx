import type { ReactNode } from "react";
import styles from "./Kicker.module.css";

/** Small uppercase label with a leading rule, used above section headings. */
export function Kicker({ children }: { children: ReactNode }) {
  return <p className={styles.kicker}>{children}</p>;
}
