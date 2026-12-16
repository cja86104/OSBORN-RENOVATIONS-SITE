import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import type { Photo } from "../../content/photos.ts";
import styles from "./BeforeAfter.module.css";
import { keyStep, positionFromPointer } from "./comparison.ts";

interface BeforeAfterProps {
  before: Photo;
  after: Photo;
  caption: string;
}

/**
 * A real before/after pair: before on the left of the divider, after on the right. Each photo is
 * clipped to its own side, so neither shows through the other (even where a photo is transparent). Drag, tap or
 * click to move the divider; by keyboard it is a slider (arrows, Page Up/Down, Home, End). Vertical
 * page scrolling still works over it on touch screens.
 */
export function BeforeAfter({ before, after, caption }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number): void => {
    const frame = frameRef.current;
    if (frame !== null) {
      const box = frame.getBoundingClientRect();
      setPosition(positionFromPointer(clientX, box.left, box.width));
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    moveTo(event.clientX);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (dragging.current) {
      moveTo(event.clientX);
    }
  };
  const stopDragging = (event: PointerEvent<HTMLDivElement>): void => {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const next = keyStep(event.key, position);
    if (next !== null) {
      event.preventDefault();
      setPosition(next);
    }
  };

  const rounded = Math.round(position);
  return (
    <figure className={styles.comparison}>
      <div
        ref={frameRef}
        className={styles.frame}
        style={{
          aspectRatio: `${String(after.width)} / ${String(after.height)}`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        <img
          className={styles.photo}
          style={{ clipPath: `inset(0 ${String(100 - position)}% 0 0)` }}
          src={before.src}
          srcSet={before.srcSet}
          width={before.width}
          height={before.height}
          alt={before.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <img
          className={styles.photo}
          style={{ clipPath: `inset(0 0 0 ${String(position)}%)` }}
          src={after.src}
          srcSet={after.srcSet}
          width={after.width}
          height={after.height}
          alt={after.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span
          className={`material-graphite ${styles.tag} ${styles.tagBefore}`}
          aria-hidden="true"
        >
          Before
        </span>
        <span
          className={`material-graphite ${styles.tag} ${styles.tagAfter}`}
          aria-hidden="true"
        >
          After
        </span>
        <div
          className={styles.divider}
          style={{ left: `${String(position)}%` }}
          role="slider"
          tabIndex={0}
          aria-label="Before and after"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${String(100 - rounded)}% after`}
          onKeyDown={onKeyDown}
        >
          <span
            className={`material-graphite ${styles.line}`}
            aria-hidden="true"
          ></span>
          <span
            className={`material-graphite ${styles.handle}`}
            aria-hidden="true"
          ></span>
        </div>
      </div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
