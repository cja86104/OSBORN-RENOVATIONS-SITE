import { type KeyboardEvent, type MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router";
import { galleryPath } from "../../content/exhibition-routes.ts";
import type { ExhibitionCategory, ExhibitionPhoto } from "../../content/exhibition.ts";
import { SERVICES } from "../../content/services.ts";
import { GALLERY, WORK_PAGE, galleryPosition } from "../../content/work.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import {
  PHOTO_PARAM,
  collectionFrame,
  hasModifierKey,
  isPlainPrimaryClick,
  neighbourId,
  photoPosition,
  photoSearch,
  resolvePhoto,
  stripFocusTarget,
} from "./filmstrip.ts";
import styles from "./PhotoExhibition.module.css";

interface PhotoExhibitionProps {
  readonly category: ExhibitionCategory;
  readonly categories: readonly ExhibitionCategory[];
  readonly indexPage: boolean;
}

/** The large photo's responsive sizes, shared by the shown image and the next one being loaded. */
const PHOTO_SIZES = "(min-width: 86rem) 54rem, (min-width: 56em) 66vw, 92vw";
/** A choice waits this long before its photo downloads, so photos passed over in quick succession never do. */
const LOAD_DELAY_MS = 120;

/** Nothing to subscribe to: whether the page's script runs never changes after hydration. */
function subscribeNever(): () => void {
  return () => undefined;
}
const scriptRunning = (): boolean => true;
const prerendered = (): boolean => false;

/** The photo on show, and whether its last load failed. */
interface Shown {
  readonly id: string;
  readonly failed: boolean;
}

/** A real, release-validated collection. The prerendered page is the no-JS baseline: the featured
 * photo and a strip of native links to every full photograph. Once the page's script runs, the strip
 * and Previous/Next choose the photo on show, named in the address as ?photo=<id>. */
export function PhotoExhibition({ category, categories, indexPage }: PhotoExhibitionProps) {
  const featured = category.photos.find((entry) => entry.id === category.featuredPhotoId);
  const service = SERVICES.find((item) => item.slug === category.service);
  if (featured === undefined || service === undefined) {
    throw new Error("Exhibition collection does not match its validated publication contract");
  }
  // False while the prerendered page hydrates, so the first client render matches it exactly.
  const scripted = useSyncExternalStore(subscribeNever, scriptRunning, prerendered);
  const [searchParams, setSearchParams] = useSearchParams();
  // The photo asked for: from the address once the script runs, the featured photo before.
  const requested = scripted ? resolvePhoto(category, searchParams.get(PHOTO_PARAM)) : featured;
  // The photo on show changes only once the requested one has decoded, so the mount never blanks.
  const [shown, setShown] = useState<Shown>({ id: featured.id, failed: false });
  const [attempt, setAttempt] = useState(0);
  const [retrying, setRetrying] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const latestLoad = useRef(0);
  const shownId = useRef(featured.id);
  const shownFailed = useRef(false);
  const mountRef = useRef<HTMLDivElement>(null);
  const retryRef = useRef<HTMLButtonElement>(null);
  const fullPhotoRef = useRef<HTMLAnchorElement>(null);
  // Set when Try again had focus as its photo came back: focus then moves to the photo's own link.
  const restoreFocus = useRef(false);

  useEffect(() => {
    // Each choice takes a ticket; only the newest may change what is shown.
    latestLoad.current += 1;
    const ticket = latestLoad.current;
    // Already on show and loaded (the first render, or a quick return to the shown photo): nothing to load.
    if (requested.id === shownId.current && !shownFailed.current) return;
    const finish = (failed: boolean): void => {
      if (ticket !== latestLoad.current) return;
      if (!failed && retryRef.current !== null && retryRef.current === document.activeElement) {
        restoreFocus.current = true;
      }
      // Announce a different photo, a failure, and a photo recovered by Try again.
      const changed = failed || shownFailed.current || requested.id !== shownId.current;
      shownId.current = requested.id;
      shownFailed.current = failed;
      setRetrying(false);
      setShown({ id: requested.id, failed });
      if (changed) {
        const { index, total } = photoPosition(category, requested.id);
        setAnnouncement(failed ? `${requested.label}: ${GALLERY.photoFailed}` : `${galleryPosition(index, total)}: ${requested.label}`);
      }
    };
    const timer = window.setTimeout(() => {
      const image = new Image();
      image.sizes = PHOTO_SIZES;
      if (requested.photo.srcSet !== undefined) image.srcset = requested.photo.srcSet;
      image.src = requested.photo.src;
      image.decode().then(
        () => {
          finish(false);
        },
        () => {
          finish(true);
        },
      );
    }, LOAD_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [category, requested, attempt]);

  useEffect(() => {
    if (restoreFocus.current) {
      restoreFocus.current = false;
      fullPhotoRef.current?.focus();
    }
  }, [shown]);

  const displayed = resolvePhoto(category, shown.id);
  const busy = requested.id !== shown.id || retrying;
  const frame = collectionFrame(category);
  const { index, total } = photoPosition(category, displayed.id);
  const previousId = neighbourId(category, requested.id, -1);
  const nextId = neighbourId(category, requested.id, 1);

  const select = (id: string): void => {
    setSearchParams(photoSearch(searchParams, category, id), { replace: true, preventScrollReset: true });
  };

  const chooseFromStrip = (event: MouseEvent<HTMLAnchorElement>, id: string): void => {
    if (!scripted || !isPlainPrimaryClick(event)) return;
    event.preventDefault();
    select(id);
    // The strip sits below the photo on narrow screens: bring the photo back only if it is wholly out of view.
    const mount = mountRef.current;
    if (mount !== null) {
      const box = mount.getBoundingClientRect();
      if (box.bottom <= 0 || box.top >= window.innerHeight) {
        mount.scrollIntoView({ block: "nearest", behavior: "auto" });
      }
    }
  };

  const moveWithinStrip = (event: KeyboardEvent<HTMLUListElement>): void => {
    if (hasModifierKey(event)) return;
    const links = [...event.currentTarget.querySelectorAll<HTMLAnchorElement>("a[data-photo-id]")];
    const from = links.findIndex((link) => link === event.target);
    if (from === -1) return;
    const target = stripFocusTarget(event.key, from, links.length);
    if (target === null) return;
    event.preventDefault();
    links[target]?.focus();
  };

  return (
    <Surface material="graphite" className={styles.exhibition}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <Kicker>{indexPage ? GALLERY.kicker : <Link to="/work" className={styles.backLink}>{GALLERY.kicker}</Link>}</Kicker>
          <DisplayHeading level={1} size="page">{indexPage ? WORK_PAGE.heading : service.name}</DisplayHeading>
          {indexPage && <p className={styles.intro}>{GALLERY.intro}</p>}
        </div>
        <nav aria-label={GALLERY.collectionsLabel} className={styles.collections}>
          <ul>
            {categories.map((item) => {
              const name = SERVICES.find((candidate) => candidate.slug === item.service)?.name;
              const current = item.service === category.service;
              // Its own category page is the current page; on the /work index it is only the shown collection.
              const currentState = indexPage ? "true" : "page";
              return (
                <li key={item.service}>
                  <Link to={galleryPath(item.service)} aria-current={current ? currentState : undefined} className={styles.categoryLink}>
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <figure className={styles.feature} data-displayed-photo={displayed.id}>
          <div
            ref={mountRef}
            className={styles.mount}
            data-orientation={frame}
            aria-busy={busy ? "true" : undefined}
          >
            {shown.failed ? (
              <div className={styles.failure}>
                <p>{GALLERY.photoFailed}</p>
                <button
                  ref={retryRef}
                  type="button"
                  className={styles.control}
                  aria-disabled={retrying ? "true" : undefined}
                  onClick={() => {
                    if (retrying) return;
                    setRetrying(true);
                    // Cleared first, so a repeat failure is announced again.
                    setAnnouncement("");
                    setAttempt((count) => count + 1);
                  }}
                >
                  {GALLERY.tryAgain}
                </button>
              </div>
            ) : (
              <img
                className={styles.primaryImage}
                src={displayed.photo.src}
                srcSet={displayed.photo.srcSet}
                sizes={PHOTO_SIZES}
                width={displayed.photo.width}
                height={displayed.photo.height}
                alt={displayed.photo.alt}
                fetchPriority="high"
                decoding="async"
              />
            )}
          </div>
          <figcaption className={styles.caption}>
            {/* On a category page the heading above already names the service. */}
            {indexPage && <p className={styles.serviceName}>{service.name}</p>}
            <h2>{displayed.label}</h2>
            <p>{displayed.caption}</p>
            <a ref={fullPhotoRef} href={displayed.large.src} className={styles.textLink}>{GALLERY.openFullPhoto} <span aria-hidden="true">↗</span></a>
            <Link to={`/services#${service.slug}`} className={styles.serviceLink}>{GALLERY.exploreService} <span aria-hidden="true">→</span></Link>
          </figcaption>
        </figure>
        {/* Previous and Next need the page's script, so they appear only once it runs. */}
        {scripted && total > 1 && (
          <div className={styles.controls} data-viewer-controls>
            <button
              type="button"
              className={styles.control}
              disabled={previousId === null}
              onClick={() => {
                if (previousId !== null) select(previousId);
              }}
            >
              {GALLERY.previous}
            </button>
            <p className={styles.position}>{galleryPosition(index, total)}</p>
            <button
              type="button"
              className={styles.control}
              disabled={nextId === null}
              onClick={() => {
                if (nextId !== null) select(nextId);
              }}
            >
              {GALLERY.next}
            </button>
          </div>
        )}
        {/* Announces a newly shown photo without moving focus; empty on the prerendered page. */}
        <p role="status" className={styles.visuallyHidden}>{announcement}</p>
        {category.photos.length > 1 && <section aria-labelledby="collection-photos-heading" className={styles.contactSheet}>
          <h2 id="collection-photos-heading" className={styles.sheetHeading}>{GALLERY.moreViews}</h2>
          <ul className={styles.thumbnails} onKeyDown={scripted ? moveWithinStrip : undefined}>
            {category.photos.map((entry) => (
              <li key={entry.id}>
                <PhotoLink
                  entry={entry}
                  category={category}
                  current={entry.id === displayed.id}
                  scripted={scripted}
                  onChoose={(event) => {
                    chooseFromStrip(event, entry.id);
                  }}
                />
              </li>
            ))}
          </ul>
        </section>}
      </div>
    </Surface>
  );
}

interface PhotoLinkProps {
  readonly entry: ExhibitionPhoto;
  readonly category: ExhibitionCategory;
  readonly current: boolean;
  readonly scripted: boolean;
  readonly onChoose: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/** A native link to the full photograph; with the page's script, a plain click chooses it instead. */
function PhotoLink({ entry, category, current, scripted, onChoose }: PhotoLinkProps) {
  const { index, total } = photoPosition(category, entry.id);
  return (
    <a
      href={entry.large.src}
      className={styles.thumbnailLink}
      data-photo-id={entry.id}
      aria-current={current ? "true" : undefined}
      onClick={onChoose}
    >
      <div className={styles.thumbnailMount}>
        <img src={entry.thumbnail.src} width={entry.thumbnail.width} height={entry.thumbnail.height} alt={entry.thumbnail.alt} loading="lazy" decoding="async" />
      </div>
      <span className={styles.thumbnailTitle}>
        {entry.label}
        <span className={styles.visuallyHidden}>{`, ${galleryPosition(index, total)}`}</span>
        {/* Without the script the link opens the photograph; with it, a click shows the photo here. */}
        {!scripted && <> <span aria-hidden="true">↗</span></>}
      </span>
      <span className={styles.thumbnailCaption}>{entry.caption}</span>
    </a>
  );
}
