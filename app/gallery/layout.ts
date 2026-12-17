/**
 * Pure layout and selection maths for the gallery wall (no three.js, no DOM), in world units.
 * The camera looks down -z at the wall plane z = 0; x runs across the collections.
 */

/** The fields the layouts read: a collection's slug and each photo's id and shape. */
export interface LayoutCollection {
  readonly slug: string;
  readonly photos: readonly { readonly id: string; readonly photo: { readonly width: number; readonly height: number } }[];
}

export interface TilePlacement {
  readonly photoId: string;
  readonly collection: string;
  /** Centre of the photo (without its frame). */
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

export interface Viewport {
  readonly width: number;
  readonly height: number;
}

export interface Band {
  readonly collection: string;
  /** Left edge, centre and right edge of the collection's columns. */
  readonly start: number;
  readonly centre: number;
  readonly end: number;
}

/** Distance between neighbouring photo centres on the wall. */
export const CELL = 1.18;
/** The longest side of a photo on the wall; the rest of the cell is the gap. */
export const FIT = 0.96;
/** Extra space between two collections on the wall. */
export const BAND_GAP = 0.9;
/** Height of every photo in the reel, and the gaps between photos and between collections. */
export const REEL_HEIGHT = 3.1;
export const REEL_GAP = 0.35;
export const REEL_COLLECTION_GAP = 1.2;

/** The camera's vertical field of view in degrees, and the margin kept at the window's edges. */
export const VIEW: { readonly fov: number; readonly edgeMargin: number } = { fov: 35, edgeMargin: 0.75 };

/** Pixels kept clear at the top of the wall (the hint and the view switch) and at the bottom (the label). */
export const FRAME_SPACE: { readonly topPx: number; readonly bottomPx: number } = { topPx: 76, bottomPx: 124 };

/** Pixels each photo's frame adds around it (rule, inset and padding), kept inside that space. */
const FRAME_PX = 14;

/**
 * Where the camera sits for a wall of this size: far enough that the three rows exactly fill the
 * space between the controls and the label, and dropped so that space is what it centres on.
 * A taller wall gets bigger photos; a shorter one never runs them under the label.
 */
export function wallCamera(viewport: Viewport): { readonly z: number; readonly y: number } {
  const span = (WALL_ROWS - 1) * CELL + FIT;
  const available = Math.max(120, viewport.height - FRAME_SPACE.topPx - FRAME_SPACE.bottomPx - 2 * FRAME_PX);
  const visible = (span * viewport.height) / available;
  const z = visible / (2 * Math.tan((VIEW.fov * Math.PI) / 360));
  const y = (((FRAME_SPACE.topPx - FRAME_SPACE.bottomPx) / 2) * visible) / viewport.height;
  return { z, y };
}


/** World units visible across, at `distance` in front of the camera. */
export function visibleWidth(distance: number, viewport: Viewport): number {
  return 2 * distance * Math.tan((VIEW.fov * Math.PI) / 360) * (viewport.width / Math.max(1, viewport.height));
}

/** Three rows on any window, big enough to see the work; a wider window shows more columns. */
export const WALL_ROWS = 3;

function fitted(width: number, height: number, longest: number): { w: number; h: number } {
  const aspect = width / height;
  return aspect >= 1 ? { w: longest, h: longest / aspect } : { w: longest * aspect, h: longest };
}

/**
 * Every photo once, collection by collection; within a collection the curated order runs down
 * each column, then across. Each photo keeps its shape inside its cell, so no two overlap.
 */
export function wallLayout(collections: readonly LayoutCollection[]): TilePlacement[] {
  const rows = WALL_ROWS;
  const top = ((rows - 1) / 2) * CELL;
  const tiles: TilePlacement[] = [];
  let x = 0;
  for (const collection of collections) {
    const columns = Math.ceil(collection.photos.length / rows);
    for (const [index, entry] of collection.photos.entries()) {
      const column = Math.floor(index / rows);
      const row = index % rows;
      tiles.push({
        photoId: entry.id,
        collection: collection.slug,
        x: x + column * CELL,
        y: top - row * CELL,
        ...fitted(entry.photo.width, entry.photo.height, FIT),
      });
    }
    x += columns * CELL + BAND_GAP;
  }
  return tiles;
}

/** One row of every photo in curated order, all the same height, collections a little apart. */
export function reelLayout(collections: readonly LayoutCollection[]): TilePlacement[] {
  const tiles: TilePlacement[] = [];
  let x = 0;
  for (const [collectionIndex, collection] of collections.entries()) {
    if (collectionIndex > 0) x += REEL_COLLECTION_GAP - REEL_GAP;
    for (const entry of collection.photos) {
      const w = REEL_HEIGHT * (entry.photo.width / entry.photo.height);
      tiles.push({ photoId: entry.id, collection: collection.slug, x: x + w / 2, y: 0, w, h: REEL_HEIGHT });
      x += w + REEL_GAP;
    }
  }
  return tiles;
}

/** Each collection's horizontal extent, in the given order (collections without tiles are left out). */
export function collectionBands(tiles: readonly TilePlacement[], order: readonly string[]): Band[] {
  const bands: Band[] = [];
  for (const collection of order) {
    const own = tiles.filter((tile) => tile.collection === collection);
    if (own.length === 0) continue;
    const start = Math.min(...own.map((tile) => tile.x - tile.w / 2));
    const end = Math.max(...own.map((tile) => tile.x + tile.w / 2));
    const left = Math.min(...own.map((tile) => tile.x));
    const right = Math.max(...own.map((tile) => tile.x));
    bands.push({ collection, start, centre: (left + right) / 2, end });
  }
  return bands;
}

/** The collection `offset` falls in; between two collections, the one whose edge is nearer. */
export function nearestBand(bands: readonly Band[], offset: number): Band {
  const [first] = bands;
  if (first === undefined) throw new Error("No collections to choose from");
  const gap = (band: Band): number => Math.max(0, band.start - offset, offset - band.end);
  return bands.reduce((best, band) => (gap(band) < gap(best) ? band : best), first);
}

/** Half the usable width of the wall on screen, less the edge margin. */
function halfView(viewport: Viewport): number {
  return visibleWidth(wallCamera(viewport).z, viewport) / 2 - VIEW.edgeMargin;
}

/** Where the view rests for a collection: its centre, or its left edge if it is wider than the window. */
export function restingOffset(band: Band, viewport: Viewport): number {
  const half = halfView(viewport);
  return band.end - band.start > 2 * half ? band.start + half : band.centre;
}

/** The sweep's range on the wall: from the first collection's left edge to the last one's right edge. */
export function wallOffsetRange(bands: readonly Band[], viewport: Viewport): readonly [number, number] {
  const first = bands[0];
  const last = bands.at(-1);
  if (first === undefined || last === undefined) return [0, 0];
  const half = halfView(viewport);
  return [Math.min(first.centre, first.start + half), Math.max(last.centre, last.end - half)];
}

/** The tile nearest `offset` across, with a smaller weight on its distance from the middle row. */
export function nearestTile(tiles: readonly TilePlacement[], offset: number): TilePlacement {
  const [first] = tiles;
  if (first === undefined) throw new Error("No photos to choose from");
  const distance = (tile: TilePlacement): number => Math.abs(tile.x - offset) + Math.abs(tile.y) * 0.5;
  return tiles.reduce((best, tile) => (distance(tile) < distance(best) ? tile : best), first);
}

/** The first and last stop the view may rest on. */
export function offsetRange(stops: readonly number[]): readonly [number, number] {
  if (stops.length === 0) return [0, 0];
  return [Math.min(...stops), Math.max(...stops)];
}

export function clampOffset(offset: number, range: readonly [number, number]): number {
  return Math.min(range[1], Math.max(range[0], offset));
}
