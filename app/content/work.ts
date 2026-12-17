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
  galleryDescription: "Explore real kitchen, bathroom and basement renovation photography from Osborn Renovations.",
};

/** Wording of the photographic exhibition on /work and /work/gallery/<service>. */
export interface GalleryCopy {
  readonly kicker: string;
  readonly intro: string;
  readonly collectionsLabel: string;
  readonly moreViews: string;
  readonly openFullPhoto: string;
  readonly exploreService: string;
  readonly previous: string;
  readonly next: string;
  readonly tryAgain: string;
  readonly photoFailed: string;
}

export const GALLERY: GalleryCopy = {
  kicker: "Osborn in the Making",
  intro: "Explore real Osborn Renovations photography, organized by service.",
  collectionsLabel: "Photo collections",
  moreViews: "Photos in this collection",
  openFullPhoto: "Open full photograph",
  exploreService: "Explore this service",
  previous: "Previous",
  next: "Next",
  tryAgain: "Try again",
  photoFailed: "This photograph didn't load.",
};

/** A photo's place in its collection, shown between Previous and Next and announced on change. */
export function galleryPosition(index: number, total: number): string {
  return `Photo ${String(index)} of ${String(total)}`;
}

/** Page title of one collection, named after its verified service. */
export function galleryCategoryTitle(serviceName: string): string {
  return `${serviceName} | ${WORK_PAGE.heading} | Osborn Renovations`;
}

/** Search description of one collection, named after its verified service. */
export function galleryCategoryDescription(serviceName: string): string {
  return `Explore real Osborn Renovations photographs of ${serviceName.toLowerCase()}.`;
}
