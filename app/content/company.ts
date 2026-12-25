/**
 * Osborn Renovations' confirmed facts: the only source of company facts on the site.
 * Source: John Osborn's questionnaire and his answers given in person to Chris, 15 December 2026
 * (docs/CONTENT-SOURCES.md). Add or change a fact only with John's confirmation.
 * Never add the private mailing address: the repository is public.
 */
export interface CompanyFacts {
  readonly name: string;
  readonly legalName: string;
  readonly owner: { readonly name: string; readonly title: string };
  /** Pennsylvania Home Improvement Contractor registration (a state registration, not a licence). */
  readonly registration: string;
  readonly insured: boolean;
  readonly since: number;
  readonly phone: { readonly display: string; readonly tel: string; readonly text: boolean };
  /** Shown on the site only while `verified` is true (Chris confirmed the mailbox, 16 December 2026). */
  readonly email: { readonly address: string; readonly verified: boolean };
  readonly locality: string;
  readonly region: string;
  readonly hours: { readonly display: string; readonly opens: string; readonly closes: string };
  readonly serviceArea: string;
  readonly clients: string;
  /** John's chosen home page headline. */
  readonly headline: string;
  /** John's own words. */
  readonly promise: string;
  /** Wording approved by John. */
  readonly warranty: string;
  readonly responsePromise: string;
  readonly estimateTurnaround: string;
}

/** Lower-cases the first letter, so a fact written as a label reads inside a sentence. */
function inSentence(text: string): string {
  return `${text.charAt(0).toLowerCase()}${text.slice(1)}`;
}

export const COMPANY: CompanyFacts = {
  name: "Osborn Renovations",
  legalName: "Osborn Renovations LLC",
  owner: { name: "John Osborn", title: "Owner" },
  registration: "PA080439",
  insured: true,
  since: 2006,
  phone: { display: "717-701-5458", tel: "+17177015458", text: true },
  email: { address: "john@johnosbornrenovations.com", verified: true },
  locality: "Carlisle",
  region: "PA",
  hours: { display: "8 a.m.–5 p.m., Monday to Sunday", opens: "08:00", closes: "17:00" },
  serviceArea: "Within 30 miles of Carlisle",
  clients: "Homes and commercial",
  headline: "TEAMWORK MAKES THE DREAM WORK.",
  promise: "I show up. I will return your call, I will follow up. If it's not right, we make it right.",
  warranty: "Our workmanship is guaranteed, typically for one year; your contract states the exact terms.",
  responsePromise: "We'll get back to you within 2 days.",
  estimateTurnaround: "3–5 days",
};

/** The service area as it reads mid-sentence: "within 30 miles of Carlisle". */
export const SERVICE_AREA_IN_SENTENCE = inSentence(COMPANY.serviceArea);

/** The Area line beside the hours (Chris, 2026-12-24); the verified radius remains unchanged. */
export const SERVICE_AREA_LABEL = `${COMPANY.locality}, ${COMPANY.region} and surrounding areas`;

/** Editorial service-area wording approved by Chris; the verified radius remains unchanged. */
export const PUBLIC_SERVICE_AREA = `${COMPANY.locality}, ${COMPANY.region}, and the surrounding areas`;
