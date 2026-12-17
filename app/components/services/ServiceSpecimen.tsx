import { projectSpecimen, type Specimen } from "../../detail-room/geometry.ts";
import { Surface } from "../ui/Surface.tsx";
import styles from "./ServiceSpecimen.module.css";

function SpecimenBoard({ specimen }: { specimen: Specimen }) {
  const { faces, markers } = projectSpecimen(specimen);
  return (
    <Surface material="graphite" as="div" className={styles.mount}>
        <div className={styles.board} data-specimen-board="" aria-hidden="true">
          {faces.map((face) => (
            <span key={face.id + "-" + face.face} className={styles.face}
              data-part={face.id} data-finish={face.finish} data-face={face.face}
              style={{ left: String(face.left) + "%", top: String(face.top) + "%", width: String(face.width) + "%", height: String(face.height) + "%", clipPath: face.clipPath }} />
          ))}
          {markers.map((marker) => (
            <span key={marker.number} className={styles.leader}
              style={{ left: String(marker.anchorX) + "%", top: String(marker.anchorY) + "%", width: String(marker.length) + "%", transform: "rotate(" + String(marker.angle) + "deg)" }} />
          ))}
          {markers.map((marker) => (
            <span key={marker.number} className={styles.anchor}
              style={{ left: String(marker.anchorX) + "%", top: String(marker.anchorY) + "%" }} />
          ))}
          {markers.map((marker) => (
            <span key={marker.number} className={styles.marker} data-marker={marker.number}
              style={{ left: String(marker.x) + "%", top: String(marker.y) + "%" }}>{marker.number}</span>
          ))}
        </div>
    </Surface>
  );
}

interface ServiceSpecimenProps {
  readonly specimen: Specimen;
  readonly showBoard?: boolean;
  readonly compact?: boolean;
}

/** The same authored board and text as review. Only the selected public service projects faces. */
export function ServiceSpecimen({ specimen, showBoard = true, compact = false }: ServiceSpecimenProps) {
  return (
    <figure className={[styles.figure, compact ? styles.compact : "", !showBoard ? styles.textOnly : ""].filter(Boolean).join(" ")}
      data-specimen={showBoard ? specimen.slug : undefined}>
      {showBoard && <SpecimenBoard specimen={specimen} />}
      <ol className={styles.callouts}>
        {specimen.callouts.map((callout, index) => (
          <li key={callout.partId} className={styles.callout}>
            <span className={styles.number} aria-hidden="true">{index + 1}</span>
            <div>
              <strong>{callout.title}</strong>
              <p>{callout.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>{showBoard ? "Illustration, not an Osborn project · Schematic, not to scale" : "Illustrative details, not an Osborn project."}</figcaption>
    </figure>
  );
}
