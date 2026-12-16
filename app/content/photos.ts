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
