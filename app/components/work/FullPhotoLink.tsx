import { type MouseEvent, type Ref, useId, useLayoutEffect, useRef, useState } from "react";
import type { Photo } from "../../content/photos.ts";
import { GALLERY } from "../../content/work.ts";
import { isPlainPrimaryClick } from "./filmstrip.ts";
import styles from "./FullPhotoLink.module.css";

interface FullPhotograph {
  readonly label: string;
  readonly large: Photo;
}

interface FullPhotoLinkProps {
  readonly photo: FullPhotograph;
  readonly className: string;
  readonly ref?: Ref<HTMLAnchorElement>;
}

/** Keep the real image URL for native/no-script navigation; normal clicks stay in the gallery. */
export function FullPhotoLink({ photo, className, ref }: FullPhotoLinkProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [opened, setOpened] = useState<FullPhotograph | null>(null);
  const [failed, setFailed] = useState(false);

  const open = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (!isPlainPrimaryClick(event) || typeof HTMLDialogElement === "undefined" || typeof HTMLDialogElement.prototype.showModal !== "function") return;
    event.preventDefault();
    if (opened !== null) return;
    openerRef.current = event.currentTarget;
    setFailed(false);
    setOpened(photo);
  };

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (opened !== null && dialog !== null && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus({ preventScroll: true });
    }
  }, [opened]);

  return (
    <>
      <a ref={ref} href={photo.large.src} className={className} onClick={open}>{GALLERY.openFullPhoto}</a>
      {opened !== null && <dialog
        ref={dialogRef}
        className={`material-graphite ${styles.dialog}`}
        aria-labelledby={titleId}
        onKeyDown={(event) => {
          // The underlying 3D wall also handles these keys. Escape must dismiss only this dialog.
          if (event.key === "Escape" || event.key === "ArrowLeft" || event.key === "ArrowRight") event.stopPropagation();
        }}
        onClose={() => {
          if (dialogRef.current?.open === true) return;
          setOpened(null);
          openerRef.current?.focus({ preventScroll: true });
          openerRef.current = null;
        }}
      >
        <header className={styles.header}>
          <h2 id={titleId} className={styles.title}>{opened.label}</h2>
          <button ref={closeRef} type="button" className={styles.close} aria-label={GALLERY.closeFullPhoto}
            onClick={() => { dialogRef.current?.close(); }}>
            <span aria-hidden="true">×</span> {GALLERY.closeFullPhoto}
          </button>
        </header>
        <div className={styles.stage}>
          {failed ? (
            <p role="status">{GALLERY.photoFailed}</p>
          ) : (
            <img className={styles.image} src={opened.large.src} width={opened.large.width} height={opened.large.height}
              alt={opened.large.alt} onError={() => { setFailed(true); }} />
          )}
        </div>
      </dialog>}
    </>
  );
}
