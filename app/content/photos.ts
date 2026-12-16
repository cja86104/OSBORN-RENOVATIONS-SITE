/** A supplied photo, ready to show. Every published photo has an asset-register entry first. */
export interface Photo {
  readonly src: string;
  /** Responsive sources ("<src> <width>w, …"), when the photo comes in more than one size. */
  readonly srcSet?: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

/**
 * The only placeholder allowed on the site (Chris, 2026-12-16): an image slot whose photo has not
 * been supplied says this. Text is never a placeholder.
 */
export const IMAGE_COMING_SOON = "Image coming soon";

/**
 * How wide photos show (the img sizes attribute), so a phone downloads the smaller file. Content is at
 * most 77.5rem wide (--content-max).
 */
export const PHOTO_SIZES = {
  /** Portfolio and home cards: one column on phones, two on tablets, three at full width. */
  card: "(min-width: 77.5rem) 25rem, (min-width: 40rem) 50vw, 100vw",
  /** Project page gallery: one column on phones, two from tablets. */
  gallery: "(min-width: 77.5rem) 38rem, (min-width: 44rem) 50vw, 100vw",
  /** Before/after pair: the full content width. */
  comparison: "(min-width: 77.5rem) 77.5rem, 100vw",
};
