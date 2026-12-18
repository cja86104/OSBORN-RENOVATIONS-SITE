import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { galleryPath } from "../../content/exhibition-routes.ts";
import type { ExhibitionCategory, ExhibitionPhoto } from "../../content/exhibition.ts";
import { GALLERY, WALL, WORK_PAGE, galleryPosition, wallPosition, wallTotal } from "../../content/work.ts";
import { useWall } from "../../gallery/capability.ts";
import type { WallFocus, WallHandle, WallMode } from "../../gallery/engine.ts";
import { loadWallEngine } from "../../gallery/load.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import { PHOTO_PARAM, hasModifierKey, stripFocusTarget } from "./filmstrip.ts";
import styles from "./GalleryWall.module.css";
import { FullPhotoLink } from "./FullPhotoLink.tsx";
import { PhotoExhibition } from "./PhotoExhibition.tsx";

const MODES: readonly WallMode[] = ["wall", "reel"];

interface ExhibitionProps {
  readonly category: ExhibitionCategory;
  readonly categories: readonly ExhibitionCategory[];
  readonly indexPage: boolean;
}

/**
 * The gallery: the 3D wall where the device can run it, otherwise (and always in the prerendered
 * page, without scripts, with reduced motion, or if the wall fails) the photo viewer.
 */
export function Exhibition({ category, categories, indexPage }: ExhibitionProps) {
  const wall = useWall();
  const [unavailable, setUnavailable] = useState(false);
  if (wall && !unavailable) {
    return (
      <GalleryWall
        category={category}
        categories={categories}
        indexPage={indexPage}
        onUnavailable={() => {
          setUnavailable(true);
        }}
      />
    );
  }
  // Keyed by collection: the collection routes share one module, so a new collection starts fresh.
  return <PhotoExhibition key={category.slug} category={category} categories={categories} indexPage={indexPage} />;
}

interface WallEntry {
  readonly photo: ExhibitionPhoto;
  readonly category: ExhibitionCategory;
  /** 1-based place in its collection. */
  readonly index: number;
}

interface GalleryWallProps extends ExhibitionProps {
  /** The wall could not start or lost its graphics context: show the viewer instead. */
  readonly onUnavailable: () => void;
}

function GalleryWall({ category, categories, indexPage, onUnavailable }: GalleryWallProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const entries = useMemo<WallEntry[]>(
    () => categories.flatMap((item) => item.photos.map((photo, index) => ({ photo, category: item, index: index + 1 }))),
    [categories],
  );
  const entryById = useMemo(() => new Map(entries.map((entry) => [entry.photo.id, entry])), [entries]);
  const total = entries.length;

  // A shared ?photo= link opens that photo, whichever collection it belongs to.
  const [initial] = useState(() => {
    const requested = entryById.get(searchParams.get(PHOTO_PARAM) ?? "");
    return { photoId: requested?.photo.id ?? null, collection: requested?.category.slug ?? category.slug };
  });
  const [live, setLive] = useState(false);
  const [mode, setMode] = useState<WallMode>("wall");
  const [focus, setFocus] = useState<WallFocus>({ mode: "wall", collection: initial.collection, photoId: initial.photoId ?? category.featuredPhotoId });
  const [openId, setOpenId] = useState<string | null>(initial.photoId);
  // The one photo button in the tab order (roving focus through the list).
  const [activeId, setActiveId] = useState<string>(initial.photoId ?? category.featuredPhotoId);
  // Choosing another collection's page closes the open photo and moves the tab stop there
  // (state reset on a changed prop, during render, so the old photo never reaches the new address).
  const [shownSlug, setShownSlug] = useState(category.slug);
  if (shownSlug !== category.slug) {
    setShownSlug(category.slug);
    setOpenId(null);
    setActiveId(category.featuredPhotoId);
  }

  const hostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<WallHandle | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  /** Where focus returns when the open photo closes. */
  const openerRef = useRef<HTMLElement | null>(null);
  /** Set when a keyboard choice opened the photo: focus then moves to the caption card. */
  const focusCard = useRef(false);
  const startRef = useRef({ categories, initial, onUnavailable });
  /** The wall's callbacks reach the latest render's handlers. */
  const latest = useRef<{ onFocus: (focus: WallFocus) => void; onEngineOpen: (photoId: string | null) => void } | null>(null);

  // Starts the wall once; it lives until the page is left (or falls back to the viewer).
  useEffect(() => {
    const host = hostRef.current;
    if (host === null) return;
    const start = startRef.current;
    let cancelled = false;
    let handle: WallHandle | null = null;
    loadWallEngine().then(
      ({ startWall }) => {
        if (cancelled) return;
        try {
          handle = startWall(host, {
            categories: start.categories,
            initialCollection: start.initial.collection,
            initialPhoto: start.initial.photoId,
            reducedMotion: false,
            onFocus: (focus) => latest.current?.onFocus(focus),
            onOpen: (photoId) => latest.current?.onEngineOpen(photoId),
            onContextLost: start.onUnavailable,
          });
        } catch {
          // The browser refused the graphics context after all (the device check passed): use the viewer.
          start.onUnavailable();
          return;
        }
        handleRef.current = handle;
        setLive(true);
      },
      () => {
        if (!cancelled) start.onUnavailable();
      },
    );
    return () => {
      cancelled = true;
      handle?.destroy();
      handleRef.current = null;
    };
  }, []);

  // A collection link on the wall's page brings that collection to the front (its open photo
  // was closed during render, above).
  useEffect(() => {
    openerRef.current = null;
    focusCard.current = false;
    const handle = handleRef.current;
    handle?.close();
    handle?.showCollection(category.slug);
  }, [category.slug]);

  // The open photo is the page's own state; the wall and the address follow it.
  useEffect(() => {
    const handle = handleRef.current;
    if (handle !== null) {
      if (openId === null) handle.close();
      else handle.open(openId);
    }
    if (openId !== null && focusCard.current) {
      focusCard.current = false;
      closeRef.current?.focus();
    }
  }, [openId, live]);

  useEffect(() => {
    if ((searchParams.get(PHOTO_PARAM) ?? null) === openId) return;
    const next = new URLSearchParams(searchParams);
    if (openId === null) next.delete(PHOTO_PARAM);
    else next.set(PHOTO_PARAM, openId);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }, [openId, searchParams, setSearchParams]);

  const open = (photoId: string, fromKeyboard: boolean): void => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    focusCard.current = fromKeyboard;
    setOpenId(photoId);
  };

  /** Close the open photo; focus goes back to what opened it, or, if focus was on the card, to the photo's button. */
  const close = (): void => {
    const closing = openId;
    const focusOnCard = cardRef.current?.contains(document.activeElement) === true;
    setOpenId(null);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener?.isConnected === true && opener !== document.body) {
      opener.focus();
    } else if (focusOnCard && closing !== null) {
      setActiveId(closing);
      listRef.current?.querySelector<HTMLButtonElement>(`[data-wall-photo="${closing}"]`)?.focus();
    }
  };

  useEffect(() => {
    latest.current = {
      onFocus: (focus) => {
        setFocus(focus);
        // The tab stop follows the photo in front, unless keyboard focus is already in the list.
        if (listRef.current?.contains(document.activeElement) !== true) setActiveId(focus.photoId);
      },
      onEngineOpen: (photoId) => {
        if (photoId === null) {
          close();
          return;
        }
        // Opened or stepped with the pointer: nothing to return focus to.
        openerRef.current = null;
        focusCard.current = false;
        setOpenId(photoId);
      },
    };
  });

  const step = (direction: -1 | 1): void => {
    const shown = openId === null ? undefined : entryById.get(openId);
    if (shown === undefined) return;
    const next = shown.category.photos[shown.index - 1 + direction];
    if (next !== undefined) setOpenId(next.id);
  };

  const chooseMode = (next: WallMode): void => {
    setMode(next);
    handleRef.current?.setMode(next);
  };

  const onListKey = (event: KeyboardEvent<HTMLUListElement>): void => {
    if (hasModifierKey(event)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>("button[data-wall-photo]")];
    const from = buttons.findIndex((button) => button === event.target);
    if (from === -1) return;
    let target: number | null;
    if (event.key === "PageDown" || event.key === "PageUp") {
      // The first photo of the next or previous collection.
      const here = entries[from]?.category.slug;
      const slugs = categories.map((item) => item.slug);
      const nextSlug = slugs[slugs.indexOf(here ?? "") + (event.key === "PageDown" ? 1 : -1)];
      target = nextSlug === undefined ? null : entries.findIndex((entry) => entry.category.slug === nextSlug);
    } else {
      const key = event.key === "ArrowDown" ? "ArrowRight" : event.key === "ArrowUp" ? "ArrowLeft" : event.key;
      target = stripFocusTarget(key, from, buttons.length);
    }
    if (target === null) return;
    event.preventDefault();
    buttons[target]?.focus();
  };

  // While a photo is forward, Esc and the arrow keys work wherever focus is (a pointer click on the
  // wall leaves it on the page), except in the photo list, whose arrows move between photos.
  const keysRef = useRef({ close, step });
  useEffect(() => {
    keysRef.current = { close, step };
  });
  useEffect(() => {
    if (openId === null) return;
    const onKey = (event: globalThis.KeyboardEvent): void => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const inList = event.target instanceof Node && listRef.current?.contains(event.target) === true;
      if (event.key === "Escape") {
        event.preventDefault();
        keysRef.current.close();
      } else if (!inList && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        keysRef.current.step(event.key === "ArrowLeft" ? -1 : 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [openId]);

  const front = categories.find((item) => item.slug === focus.collection) ?? category;
  const frontPhoto = entryById.get(focus.photoId);
  const shown = openId === null ? undefined : entryById.get(openId);

  return (
    <Surface material="graphite" className={styles.exhibition}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <Kicker>{indexPage ? GALLERY.kicker : <Link to="/work" className={styles.backLink}>{GALLERY.kicker}</Link>}</Kicker>
          <DisplayHeading level={1} size="page">{indexPage ? WORK_PAGE.heading : category.name}</DisplayHeading>
          {indexPage && <p className={styles.intro}>{GALLERY.intro}</p>}
        </div>
        <nav aria-label={GALLERY.collectionsLabel} className={styles.collections}>
          <ul>
            {categories.map((item) => (
              <li key={item.slug}>
                <Link
                  to={galleryPath(item.slug)}
                  // On /work the collection in front is the current item; a collection page is its own page.
                  aria-current={indexPage ? (item.slug === focus.collection ? "true" : undefined) : item.slug === category.slug ? "page" : undefined}
                  className={styles.categoryLink}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <section
        className={styles.stage}
        aria-label={WALL.listLabel}
        data-wall={live ? "live" : "loading"}
        data-wall-mode={mode}
        data-open={openId === null ? undefined : "true"}
      >
        <div ref={hostRef} className={styles.host} />
        <p className={styles.label} data-wall-label>
          {mode === "wall" || frontPhoto === undefined ? (
            <>
              <span className={styles.labelName}>{front.name}<sup className={styles.labelCount}>{front.photos.length}</sup></span>
              <span className={styles.labelSub}>{wallTotal(total)}</span>
            </>
          ) : (
            <>
              <span className={styles.labelName}>{frontPhoto.photo.label}</span>
              <span className={styles.labelSub}>{wallPosition(frontPhoto.category.name, frontPhoto.index, frontPhoto.category.photos.length)}</span>
            </>
          )}
        </p>
        <p className={styles.hint}>{WALL.hint}</p>
        <div role="group" aria-label={WALL.modesLabel} className={styles.modes}>
          {MODES.map((item) => (
            <button
              key={item}
              type="button"
              className={styles.control}
              aria-pressed={mode === item}
              onClick={() => {
                chooseMode(item);
              }}
            >
              {item === "wall" ? WALL.wall : WALL.reel}
            </button>
          ))}
        </div>
        <ul
          ref={listRef}
          className={styles.list}
          onKeyDown={onListKey}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) handleRef.current?.reveal(null);
          }}
        >
          {entries.map((entry) => (
            <li key={entry.photo.id}>
              <button
                type="button"
                className={styles.photoButton}
                data-wall-photo={entry.photo.id}
                tabIndex={entry.photo.id === activeId ? 0 : -1}
                onFocus={() => {
                  setActiveId(entry.photo.id);
                  handleRef.current?.reveal(entry.photo.id);
                }}
                onClick={(event) => {
                  // detail 0: chosen with Enter or Space rather than a pointer.
                  open(entry.photo.id, event.detail === 0);
                }}
              >
                {entry.photo.label}
                <span className={styles.photoButtonPosition}>
                  {wallPosition(entry.category.name, entry.index, entry.category.photos.length)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {shown !== undefined && (
          <div ref={cardRef} role="dialog" aria-modal="false" aria-labelledby="wall-photo-title" className={styles.card} data-wall-card={shown.photo.id}>
            <h2 id="wall-photo-title" className={styles.cardTitle}>{shown.photo.label}</h2>
            <p>{shown.photo.caption}</p>
            <p className={styles.cardPosition}>{wallPosition(shown.category.name, shown.index, shown.category.photos.length)}</p>
            <div className={styles.cardLinks}>
              <FullPhotoLink photo={shown.photo} className={styles.textLink} />
              {shown.category.service !== null && (
                <Link to={`/services#${shown.category.service}`} className={styles.textLink}>{GALLERY.exploreService} <span aria-hidden="true">→</span></Link>
              )}
            </div>
            <div className={styles.cardControls}>
              <button
                type="button"
                className={styles.control}
                disabled={shown.index === 1}
                onClick={() => {
                  step(-1);
                }}
              >
                {GALLERY.previous}
              </button>
              <button
                type="button"
                className={styles.control}
                disabled={shown.index === shown.category.photos.length}
                onClick={() => {
                  step(1);
                }}
              >
                {GALLERY.next}
              </button>
              <button ref={closeRef} type="button" className={styles.control} onClick={close}>{WALL.close}</button>
            </div>
            <p className={styles.visuallyHidden} role="status">{galleryPosition(shown.index, shown.category.photos.length)}</p>
          </div>
        )}
      </section>
    </Surface>
  );
}
