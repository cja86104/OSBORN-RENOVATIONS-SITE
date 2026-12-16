/**
 * The estimate request rules, shared by the form (to show mistakes as the visitor types) and the
 * server (which never trusts the browser and checks again before saving).
 * Spec: docs/superpowers/specs/2026-12-16-phase-06-estimate-requests-design.md
 */

/** One choice in a list: the stored value and the words the visitor sees. */
export interface Choice {
  readonly value: string;
  readonly label: string;
}

export const MAX_PHOTOS = 4;
/** Per photo, after the browser has shrunk it to a JPEG. */
export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
export const MAX_NAME = 100;
export const MAX_LOCATION = 200;
export const MIN_DESCRIPTION = 10;
export const MAX_DESCRIPTION = 4000;
const MIN_LOCATION = 3;
const MAX_EMAIL = 254;
/** The Privacy page version a visitor saw when sending a request; saved with the request. */
export const PRIVACY_NOTICE_VERSION = "2026-12-16";

/** For work that is not one of the published services. */
export const OTHER_SERVICE: Choice = { value: "something-else", label: "Something else" };

export const TIMELINES: readonly Choice[] = [
  { value: "asap", label: "As soon as possible" },
  { value: "within-3-months", label: "Within 3 months" },
  { value: "3-to-6-months", label: "3–6 months" },
  { value: "planning", label: "Just planning" },
];

export const BUDGETS: readonly Choice[] = [
  { value: "under-10k", label: "Under $10,000" },
  { value: "10k-25k", label: "$10,000–$25,000" },
  { value: "25k-50k", label: "$25,000–$50,000" },
  { value: "50k-100k", label: "$50,000–$100,000" },
  { value: "over-100k", label: "Over $100,000" },
  { value: "not-sure", label: "Not sure" },
];

/** What the visitor typed or chose; an empty string means not given. */
export interface RequestFields {
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly location: string;
  readonly service: string;
  readonly description: string;
  readonly timeline: string;
  readonly budget: string;
}

/** A request that passed every rule: trimmed, with `null` for anything not given. */
export interface CleanRequest {
  readonly name: string;
  /** Digits only, with a leading `+` when the visitor typed one. */
  readonly phone: string | null;
  /** Lower-cased. */
  readonly email: string | null;
  readonly location: string;
  readonly service: string;
  readonly description: string;
  readonly timeline: string | null;
  readonly budget: string | null;
}

/** One message per field with a problem; `contact` when neither phone nor email was given. */
export type FieldErrors = Partial<Record<keyof RequestFields | "contact" | "photos", string>>;

export type Validation = { readonly ok: true; readonly value: CleanRequest } | { readonly ok: false; readonly errors: FieldErrors };

const GRAPHEMES = new Intl.Segmenter("en", { granularity: "grapheme" });

/** Characters as a person counts them: an emoji is one, even when it is built from several. */
function characters(text: string): number {
  return Array.from(GRAPHEMES.segment(text)).length;
}

function normalisePhone(text: string): string | null {
  const compact = text.replace(/[\s().-]/g, "");
  return /^\+?\d{10,15}$/.test(compact) ? compact : null;
}

function normaliseEmail(text: string): string | null {
  const lower = text.toLowerCase();
  return lower.length <= MAX_EMAIL && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lower) ? lower : null;
}

function isChoice(choices: readonly Choice[], value: string): boolean {
  return choices.some((choice) => choice.value === value);
}

/** Checks every field at once, so the visitor sees all the problems together. */
export function validateRequest(fields: RequestFields, photoCount: number, serviceSlugs: readonly string[]): Validation {
  const errors: FieldErrors = {};

  const name = fields.name.trim();
  if (name === "") {
    errors.name = "Enter your name.";
  } else if (characters(name) > MAX_NAME) {
    errors.name = "Keep your name under 100 characters.";
  }

  const phoneText = fields.phone.trim();
  const emailText = fields.email.trim();
  const phone = phoneText === "" ? null : normalisePhone(phoneText);
  const email = emailText === "" ? null : normaliseEmail(emailText);
  if (phoneText === "" && emailText === "") {
    errors.contact = "Give a phone number or an email address so John can reply.";
  }
  if (phoneText !== "" && phone === null) {
    errors.phone = "Enter a phone number with 10 to 15 digits.";
  }
  if (emailText !== "" && email === null) {
    errors.email = "Enter an email address like name@example.com.";
  }

  const location = fields.location.trim();
  if (characters(location) < MIN_LOCATION) {
    errors.location = "Enter the town or address of the project.";
  } else if (characters(location) > MAX_LOCATION) {
    errors.location = "Keep the location under 200 characters.";
  }

  const service = fields.service.trim();
  if (service !== OTHER_SERVICE.value && !serviceSlugs.includes(service)) {
    errors.service = "Choose a service.";
  }

  const description = fields.description.trim();
  if (characters(description) < MIN_DESCRIPTION) {
    errors.description = "Tell John a little about the project (at least 10 characters).";
  } else if (characters(description) > MAX_DESCRIPTION) {
    errors.description = "Keep the description under 4,000 characters.";
  }

  const timeline = fields.timeline.trim();
  if (timeline !== "" && !isChoice(TIMELINES, timeline)) {
    errors.timeline = "Choose a timeline from the list.";
  }
  const budget = fields.budget.trim();
  if (budget !== "" && !isChoice(BUDGETS, budget)) {
    errors.budget = "Choose a budget from the list.";
  }

  if (!Number.isInteger(photoCount) || photoCount < 0 || photoCount > MAX_PHOTOS) {
    errors.photos = "Add up to 4 photos.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    value: {
      name,
      phone,
      email,
      location,
      service,
      description,
      timeline: timeline === "" ? null : timeline,
      budget: budget === "" ? null : budget,
    },
  };
}

/**
 * Downtown Harrisburg is outside the area John serves (the rest of Harrisburg is inside).
 * Such requests are still accepted and flagged in John's email. Matches the words
 * "downtown Harrisburg", or "Harrisburg" with downtown's ZIP code, 17101.
 */
export function isDowntownHarrisburg(location: string): boolean {
  const lower = location.toLowerCase();
  return lower.includes("downtown harrisburg") || (lower.includes("harrisburg") && /(^|\D)17101(\D|$)/.test(lower));
}
