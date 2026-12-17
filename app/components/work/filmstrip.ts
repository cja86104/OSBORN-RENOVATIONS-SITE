import type { ExhibitionCategory, ExhibitionPhoto } from "../../content/exhibition.ts";

/** The address parameter that names the chosen photo of a collection. */
export const PHOTO_PARAM = "photo";

/** The requested photo if it belongs to this collection, otherwise the collection's featured photo. */
export function resolvePhoto(category: ExhibitionCategory, requested: string | null): ExhibitionPhoto {
  const match = requested === null ? undefined : category.photos.find((photo) => photo.id === requested);
  if (match !== undefined) return match;
  const featured = category.photos.find((photo) => photo.id === category.featuredPhotoId);
  if (featured === undefined) {
    throw new Error("Exhibition collection does not match its validated publication contract");
  }
  return featured;
}

/** The previous (-1) or next (1) photo in curated order; null at either end or for an unknown photo. */
export function neighbourId(category: ExhibitionCategory, id: string, step: -1 | 1): string | null {
  const index = category.photos.findIndex((photo) => photo.id === id);
  if (index === -1) return null;
  return category.photos[index + step]?.id ?? null;
}

/** A photo's 1-based place in the collection (0 when unknown) and the collection's size. */
export function photoPosition(category: ExhibitionCategory, id: string): { readonly index: number; readonly total: number } {
  return { index: category.photos.findIndex((photo) => photo.id === id) + 1, total: category.photos.length };
}

/** Where a key moves focus within the strip (0-based, no wrap), or null for a key the strip leaves alone. */
export function stripFocusTarget(key: string, index: number, total: number): number | null {
  const last = total - 1;
  switch (key) {
    case "ArrowLeft":
      return Math.max(0, index - 1);
    case "ArrowRight":
      return Math.min(last, index + 1);
    case "Home":
      return 0;
    case "End":
      return last;
    default:
      return null;
  }
}

/** The modifier keys of a key press or click. */
interface Modifiers {
  readonly metaKey: boolean;
  readonly ctrlKey: boolean;
  readonly shiftKey: boolean;
  readonly altKey: boolean;
}

/** True when any modifier is held: the strip then leaves the browser's own shortcut alone. */
export function hasModifierKey(event: Modifiers): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/** True only for an unmodified primary click: every other click keeps the link's native behaviour. */
export function isPlainPrimaryClick(event: Modifiers & { readonly button: number }): boolean {
  return event.button === 0 && !hasModifierKey(event);
}

/** One frame shape for a whole collection, so switching photos never resizes it: portrait if any photo is. */
export function collectionFrame(category: ExhibitionCategory): "portrait" | "landscape" {
  return category.photos.some((entry) => entry.photo.height > entry.photo.width) ? "portrait" : "landscape";
}

/** A copy of the address parameters naming the chosen photo; the featured photo needs no parameter. */
export function photoSearch(current: URLSearchParams, category: ExhibitionCategory, id: string): URLSearchParams {
  const next = new URLSearchParams(current);
  if (id === category.featuredPhotoId) {
    next.delete(PHOTO_PARAM);
  } else {
    next.set(PHOTO_PARAM, id);
  }
  return next;
}
