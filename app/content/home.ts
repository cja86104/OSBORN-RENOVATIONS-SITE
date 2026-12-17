import { COMPANY, PUBLIC_SERVICE_AREA } from "./company.ts";

/**
 * Home page wording, written from John's confirmed facts only (docs/CONTENT-SOURCES.md).
 * The headline and promise are John's own words and live in company.ts.
 */
export interface HomeCopy {
  readonly description: string;
  readonly intro: string;
  readonly services: { readonly heading: string; readonly intro: string };
  readonly exhibits: { readonly heading: string };
  readonly process: {
    readonly heading: string;
    readonly steps: readonly { readonly title: string; readonly text: string }[];
  };
  readonly contact: { readonly heading: string };
  /** The portfolio chapter, shown only once a real project is published (Phase 5). */
  readonly inTheMaking: { readonly kicker: string; readonly heading: string; readonly linkLabel: string };
}

export const HOME: HomeCopy = {
  description: `${COMPANY.name}: kitchen, bathroom and basement remodels, additions and repairs for homes and businesses in ${COMPANY.locality}, ${COMPANY.region}, since ${String(COMPANY.since)}.`,
  intro: `Since ${String(COMPANY.since)}, ${COMPANY.name} has been building and improving homes and businesses in ${PUBLIC_SERVICE_AREA}. From kitchen and bathroom remodels to additions and new construction, we help turn your ideas into spaces that work for you.`,
  services: {
    heading: "What can we build for you?",
    intro:
      "Jobs of every size, for homes and businesses. We handle the permits and inspections, help you choose materials, fixtures and designs, and work with your architect or designer, or provide the drawings ourselves.",
  },
  exhibits: { heading: "Every detail. Every trade." },
  process: {
    heading: "How a job runs",
    steps: [
      {
        title: "Call or text",
        text: `Call or text ${COMPANY.phone.display}. ${COMPANY.responsePromise}`,
      },
      {
        title: "A free home visit",
        text: "John sets up a visit to see the job and hear what you have in mind. The visit is free.",
      },
      {
        title: "Your free estimate",
        text: `Your estimate is free and arrives within ${COMPANY.estimateTurnaround} of the visit, with options to choose from. Deposits and payments are discussed for each job.`,
      },
      {
        title: "The work",
        text: "Our office and crew are your contacts while the work is under way, with updates by call or text. We protect your home with drop cloths and plastic and leave it as clean as possible.",
      },
      {
        title: "The finish",
        text: `A final walkthrough, a punch list and your sign-off close the job. ${COMPANY.warranty}`,
      },
    ],
  },
  contact: { heading: "Let's build something" },
  inTheMaking: { kicker: "In the Making", heading: "Recent work", linkLabel: "See all our work" },
};
