import type { ReactNode } from "react";
import styles from "./Surface.module.css";

/** The material surfaces defined in app/styles/materials.css. */
export type Material = "graphite" | "granite" | "steel" | "concrete" | "paper";

interface SurfaceProps {
  material: Material;
  as?: "section" | "div" | "main" | "header" | "footer";
  id?: string;
  className?: string;
  /** A service division id: the surface takes that division's colour (app/styles/divisions.css). */
  division?: string;
  children: ReactNode;
}

/** A section of the page made of one material; children inherit its readable text, rule and focus colours. */
export function Surface({ material, as: Element = "section", id, className, division, children }: SurfaceProps) {
  const classes = [`material-${material}`, styles.surface, className].filter((name) => name !== undefined).join(" ");
  return (
    <Element id={id} className={classes} data-division={division}>
      {children}
    </Element>
  );
}
