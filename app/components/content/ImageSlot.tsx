import { IMAGE_COMING_SOON, type Photo } from "../../content/photos.ts";
import styles from "./ImageSlot.module.css";

interface ImageSlotProps {
  /** The photo, or null until it is supplied. */
  photo: Photo | null;
  /** What belongs in the slot ("Photo of John Osborn"); named to screen readers while it waits. */
  label: string;
  shape: "portrait" | "landscape" | "square";
  caption?: string;
  /** How wide the photo shows (the img sizes attribute), used when the photo comes in several sizes. */
  sizes?: string;
}

/**
 * An image slot: the photo once supplied, otherwise a clearly labelled "Image coming soon" box at the
 * same size, so pages can be built before the photos arrive. A build-output test lists every slot
 * still waiting (data-image-pending).
 */
export function ImageSlot({ photo, label, shape, caption, sizes }: ImageSlotProps) {
  return (
    <figure className={`${styles.slot} ${styles[shape]}`}>
      {photo === null ? (
        <div
          className={`material-steel ${styles.frame} ${styles.pending}`}
          role="img"
          aria-label={`${IMAGE_COMING_SOON}: ${label}`}
          data-image-pending={label}
        >
          <span aria-hidden="true">{IMAGE_COMING_SOON}</span>
        </div>
      ) : (
        <img
          className={styles.frame}
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={photo.srcSet === undefined ? undefined : sizes}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
        />
      )}
      {caption !== undefined && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
