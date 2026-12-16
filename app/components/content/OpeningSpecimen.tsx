import styles from "./OpeningSpecimen.module.css";

/** Full-dusk, house-only still rendered from the existing Anatomy scene by
 * scripts/render-opening-stills.ts. The original stage stills remain unchanged. */
export function OpeningSpecimen() {
  return (
    <img
      className={styles.specimen}
      src="/anatomy/opening-720.webp"
      srcSet="/anatomy/opening-720.webp 720w, /anatomy/opening-1440.webp 1440w"
      sizes="(min-width: 83.5em) 39rem, (min-width: 56em) 46vw, 92vw"
      width={720}
      height={600}
      alt="Illustration of the completed Anatomy house with lit windows and porch light"
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />
  );
}
