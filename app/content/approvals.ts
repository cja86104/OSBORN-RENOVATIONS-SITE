import type { Approval } from "./approval.ts";

/** A block of website wording that needs John's approval. */
export type ContentKey =
  | "home.opening"
  | "home.promise"
  | "home.services"
  | "home.process"
  | "home.contact"
  | "services"
  | "about"
  | "privacy"
  | "accessibility";

/** Every content block, in page order (the unit tests check it matches APPROVALS). */
export const CONTENT_KEYS: readonly ContentKey[] = [
  "home.opening",
  "home.promise",
  "home.services",
  "home.process",
  "home.contact",
  "services",
  "about",
  "privacy",
  "accessibility",
];

const JOHN_15_DEC: Approval = { status: "approved", approvedOn: "2026-12-15", by: "John Osborn" };
const DRAFT: Approval = { status: "draft" };

/**
 * John's approval of each block. Change an entry only from John's returned wording review
 * (record it in docs/CONTENT-SOURCES.md too). The headline and promise are his own words,
 * approved in the questionnaire on 15 December 2026.
 */
export const APPROVALS: Readonly<Record<ContentKey, Approval>> = {
  "home.opening": JOHN_15_DEC,
  "home.promise": JOHN_15_DEC,
  "home.services": DRAFT,
  "home.process": DRAFT,
  "home.contact": DRAFT,
  services: DRAFT,
  about: DRAFT,
  privacy: DRAFT,
  accessibility: DRAFT,
};
