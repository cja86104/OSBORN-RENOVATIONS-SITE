/** Portfolio wording, with a separate description for standalone gallery photography. */
export interface WorkPageCopy {
  readonly kicker: string;
  readonly heading: string;
  readonly intro: string;
  readonly description: string;
  /** Names the published collections: update it with any collection added or withdrawn (unit test). */
  readonly galleryDescription: string;
}

export const WORK_PAGE: WorkPageCopy = {
  kicker: "In the Making",
  heading: "Our Work",
  intro: "Real Osborn Renovations jobs, with the photos and the story of each one.",
  description: "Real Osborn Renovations projects, with photos and the story of each job.",
  galleryDescription: "Explore real kitchen, bathroom, basement and other renovation photography from Osborn Renovations.",
};

/** Wording of the photographic exhibition on /work and /work/gallery/<collection>. */
export interface GalleryCopy {
  readonly kicker: string;
  readonly intro: string;
  readonly collectionsLabel: string;
  readonly moreViews: string;
  readonly openFullPhoto: string;
  readonly closeFullPhoto: string;
  readonly exploreService: string;
  readonly previous: string;
  readonly next: string;
  readonly tryAgain: string;
  readonly photoFailed: string;
}

export const GALLERY: GalleryCopy = {
  kicker: "Osborn in the Making",
  intro: "Explore real Osborn Renovations photography, collection by collection.",
  collectionsLabel: "Photo collections",
  moreViews: "Photos in this collection",
  openFullPhoto: "Open full photograph",
  closeFullPhoto: "Close photograph",
  exploreService: "Explore this service",
  previous: "Previous",
  next: "Next",
  tryAgain: "Try again",
  photoFailed: "This photograph didn't load.",
};

/** Wording of the 3D wall, shown in place of the viewer where the device can run it. */
export interface WallCopy {
  readonly modesLabel: string;
  readonly wall: string;
  readonly reel: string;
  readonly hint: string;
  readonly listLabel: string;
  readonly close: string;
}

export const WALL: WallCopy = {
  modesLabel: "Gallery view",
  wall: "Wall",
  reel: "Filmstrip",
  hint: "Scroll or drag across the wall. Choose any photo to bring it forward.",
  listLabel: "Photos on the wall",
  close: "Close",
};

/** Under the collection's name on the wall: how many photos there are in all. */
export function wallTotal(total: number): string {
  return `of ${String(total)} photos`;
}

/** A photo's collection and place in it, on the wall's caption card and filmstrip label. */
export function wallPosition(collectionName: string, index: number, total: number): string {
  return `${collectionName} · ${galleryPosition(index, total)}`;
}

/** A photo's place in its collection, shown between Previous and Next and announced on change. */
export function galleryPosition(index: number, total: number): string {
  return `Photo ${String(index)} of ${String(total)}`;
}

/** Page title of one collection, named after the collection. */
export function galleryCategoryTitle(collectionName: string): string {
  return `${collectionName} | ${WORK_PAGE.heading} | Osborn Renovations`;
}

/** Search description of one collection, named after the collection. */
export function galleryCategoryDescription(collectionName: string): string {
  return `Explore real Osborn Renovations photographs of ${collectionName.toLowerCase()}.`;
}
