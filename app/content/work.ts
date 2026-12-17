/** Portfolio wording, with a separate description for standalone gallery photography. */
export interface WorkPageCopy {
  readonly kicker: string;
  readonly heading: string;
  readonly intro: string;
  readonly description: string;
  readonly galleryDescription: string;
}

export const WORK_PAGE: WorkPageCopy = {
  kicker: "In the Making",
  heading: "Our Work",
  intro: "Real Osborn Renovations jobs, with the photos and the story of each one.",
  description: "Real Osborn Renovations projects, with photos and the story of each job.",
  galleryDescription: "Explore real kitchen, bathroom and basement renovation photography from Osborn Renovations.",
};
