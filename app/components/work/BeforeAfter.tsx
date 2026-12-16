import { type KeyboardEvent, type PointerEvent, useRef, useState } from "react";
import { PHOTO_SIZES, type Photo } from "../../content/photos.ts";
import styles from "./BeforeAfter.module.css";
import { gestureIntent, keyStep, positionFromPointer } from "./comparison.ts";

interface BeforeAfterProps {
  before: Photo;
  after: Photo;
  caption: string;
}

/** A touch on the photo: where it started, and whether it has become a drag of the divider. */
interface Touch {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  dragging: boolean;
}

/**
 * A real before/after pair: before on the left of the divider, after on the right. Each photo is
 * clipped to its own side, so neither shows through the other (even where a photo is transparent).
 * A mouse moves the divider with the main button (click or drag); a finger taps it into place or
 * drags it sideways, while a vertical swipe is left to the page. By keyboard it is a slider (arrows,
 * Page Up/Down, Home, End).
 */
export function BeforeAfter({ before, after, caption }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const mouseDragging = useRef(false);
  const touch = useRef<Touch | null>(null);

  const moveTo = (clientX: number): void => {
    const frame = frameRef.current;
    if (frame !== null) {
      const box = frame.getBoundingClientRect();
      setPosition(positionFromPointer(clientX, box.left, box.width));
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType === "mouse") {
      if (event.button !== 0) {
        return;
      }
      mouseDragging.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      moveTo(event.clientX);
      return;
    }
    // A finger or pen: nothing moves until the gesture shows itself as a tap or a sideways drag.
    touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (mouseDragging.current) {
      moveTo(event.clientX);
      return;
    }
    const current = touch.current;
    if (current?.id !== event.pointerId) {
      return;
    }
    if (!current.dragging) {
      const intent = gestureIntent(event.clientX - current.x, event.clientY - current.y);
      if (intent === "scroll") {
        touch.current = null;
        return;
      }
      if (intent === "undecided") {
        return;
      }
      current.dragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    moveTo(event.clientX);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>): void => {
    const current = touch.current;
    if (current?.id === event.pointerId && !current.dragging) {
      // A tap: the divider jumps to where the finger lifted.
      moveTo(event.clientX);
    }
    stop(event);
  };

  const stop = (event: PointerEvent<HTMLDivElement>): void => {
    mouseDragging.current = false;
    touch.current = null;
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
        style={{ aspectRatio: `${String(after.width)} / ${String(after.height)}` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={stop}
      >
        <img
          className={styles.photo}
          style={{ clipPath: `inset(0 ${String(100 - position)}% 0 0)` }}
          src={before.src}
          srcSet={before.srcSet}
          sizes={before.srcSet === undefined ? undefined : PHOTO_SIZES.comparison}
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
          sizes={after.srcSet === undefined ? undefined : PHOTO_SIZES.comparison}
          width={after.width}
          height={after.height}
          alt={after.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <span className={`material-graphite ${styles.tag} ${styles.tagBefore}`} aria-hidden="true">
          Before
        </span>
        <span className={`material-graphite ${styles.tag} ${styles.tagAfter}`} aria-hidden="true">
          After
        </span>
        {/* The handle stays fully inside the photo at either end; the clip edges stay exact. */}
        <div
          className={styles.divider}
          style={{ left: `clamp(calc(var(--tap-target) / 2), ${String(position)}%, calc(100% - var(--tap-target) / 2))` }}
          role="slider"
          tabIndex={0}
          aria-label="Before and after"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${String(rounded)}% before, ${String(100 - rounded)}% after`}
          onKeyDown={onKeyDown}
        >
          <span className={`material-graphite ${styles.line}`} aria-hidden="true" />
          <span className={`material-graphite ${styles.handle}`} aria-hidden="true" />
        </div>
      </div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
