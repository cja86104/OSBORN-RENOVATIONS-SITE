import { COMPANY } from "./company.ts";
import type { Photo } from "./photos.ts";

/**
 * About page wording: John's background from his questionnaire answers (4.1, 4.9) and his further
 * answers through Chris (docs/CONTENT-SOURCES.md, source C). No facts beyond those.
 */
export interface AboutCopy {
  readonly description: string;
  readonly story: readonly string[];
  readonly credentials: string;
  readonly contactHeading: string;
  /** John's portrait; null shows "Image coming soon". */
  readonly portrait: { readonly label: string; readonly photo: Photo | null };
}

export const ABOUT: AboutCopy = {
  description: `${COMPANY.owner.name} founded ${COMPANY.name} in ${String(COMPANY.since)}. Air Force veteran, Carlisle, PA contractor for homes and businesses.`,
  story: [
    `${COMPANY.owner.name} started out working for construction companies while he was still in high school. It taught him early that what you have, you work for, and that hard work matters in the trade.`,
    "He went on to serve eight years in the U.S. Air Force as a jet mechanic, then worked in accounting and ran his own shoe business.",
    `He chose to come back to the trade, working alongside other tradesmen and always learning from the ones better than him. In ${String(COMPANY.since)} he made the business his own: ${COMPANY.name}.`,
  ],
  credentials: `Registered as a Pennsylvania Home Improvement Contractor (${COMPANY.registration}) and insured.`,
  contactHeading: "Talk to John",
  portrait: {
    label: `Photo of ${COMPANY.owner.name}`,
    photo: {
      src: "/about/john-osborn-720.webp",
      width: 720,
      height: 900,
      alt: `${COMPANY.owner.name}, ${COMPANY.owner.title.toLowerCase()} of ${COMPANY.name}, smiling in a dark gray company pullover.`,
    },
  },
};
