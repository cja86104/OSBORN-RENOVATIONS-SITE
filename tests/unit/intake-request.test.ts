import { describe, expect, it } from "vitest";
import { newReference } from "../../app/intake/reference.ts";
import {
  BUDGETS,
  MAX_DESCRIPTION,
  MAX_PHOTOS,
  MAX_PHOTO_BYTES,
  OTHER_SERVICE,
  PRIVACY_NOTICE_VERSION,
  type RequestFields,
  TIMELINES,
  isDowntownHarrisburg,
  validateRequest,
} from "../../app/intake/request.ts";
import { SERVICES } from "../../app/content/services.ts";

const SERVICE_SLUGS = SERVICES.map((service) => service.slug);

// Test-only data: describes no real customer.
function fields(changes: Partial<RequestFields> = {}): RequestFields {
  return {
    name: "Test Person",
    phone: "717-555-0100",
    email: "",
    location: "Carlisle, PA",
    service: "kitchens",
    description: "Replace the kitchen cabinets.",
    timeline: "",
    budget: "",
    ...changes,
  };
}

function errorsFor(changes: Partial<RequestFields>, photoCount = 0) {
  const result = validateRequest(fields(changes), photoCount, SERVICE_SLUGS);
  return result.ok ? {} : result.errors;
}

function cleanFor(changes: Partial<RequestFields>) {
  const result = validateRequest(fields(changes), 0, SERVICE_SLUGS);
  if (!result.ok) {
    throw new Error(`expected a valid request, got ${JSON.stringify(result.errors)}`);
  }
  return result.value;
}

describe("estimate request limits and choices", () => {
  it("fixes the limits the form and the server share", () => {
    expect(MAX_PHOTOS).toBe(4);
    expect(MAX_PHOTO_BYTES).toBe(3 * 1024 * 1024);
    expect(MAX_DESCRIPTION).toBe(4000);
    expect(PRIVACY_NOTICE_VERSION).toBe("2026-12-16");
    expect(OTHER_SERVICE).toEqual({ value: "something-else", label: "Something else" });
  });

  it("offers the timeline and budget choices, each optional", () => {
    expect(TIMELINES).toEqual([
      { value: "asap", label: "As soon as possible" },
      { value: "within-3-months", label: "Within 3 months" },
      { value: "3-to-6-months", label: "3–6 months" },
      { value: "planning", label: "Just planning" },
    ]);
    expect(BUDGETS).toEqual([
      { value: "under-10k", label: "Under $10,000" },
      { value: "10k-25k", label: "$10,000–$25,000" },
      { value: "25k-50k", label: "$25,000–$50,000" },
      { value: "50k-100k", label: "$50,000–$100,000" },
      { value: "over-100k", label: "Over $100,000" },
      { value: "not-sure", label: "Not sure" },
    ]);
  });
});

describe("validateRequest", () => {
  it("accepts a complete request and trims every field", () => {
    expect(
      cleanFor({ name: "  Test Person ", location: " Carlisle, PA ", description: "  Replace the kitchen cabinets. " }),
    ).toEqual({
      name: "Test Person",
      phone: "7175550100",
      email: null,
      location: "Carlisle, PA",
      service: "kitchens",
      description: "Replace the kitchen cabinets.",
      timeline: null,
      budget: null,
    });
  });

  it("needs a name of at most 100 characters", () => {
    expect(errorsFor({ name: "   " })).toEqual({ name: "Enter your name." });
    expect(errorsFor({ name: "a".repeat(100) })).toEqual({});
    expect(errorsFor({ name: "a".repeat(101) })).toEqual({ name: "Keep your name under 100 characters." });
  });

  it("needs a phone number or an email address", () => {
    expect(errorsFor({ phone: "", email: "" })).toEqual({
      contact: "Give a phone number or an email address so John can reply.",
    });
    expect(cleanFor({ phone: "", email: "test@example.com" }).email).toBe("test@example.com");
  });

  it("keeps only the digits of a phone typed with spaces, dashes, dots or brackets", () => {
    expect(cleanFor({ phone: "(717) 555-0100" }).phone).toBe("7175550100");
    expect(cleanFor({ phone: "717.555.0100" }).phone).toBe("7175550100");
    expect(cleanFor({ phone: "+1 717 555 0100" }).phone).toBe("+17175550100");
  });

  it("refuses a phone with too few or too many digits, or with letters", () => {
    const message = { phone: "Enter a phone number with 10 to 15 digits." };
    expect(errorsFor({ phone: "717-555-010" })).toEqual(message);
    expect(errorsFor({ phone: "1234567890123456" })).toEqual(message);
    expect(errorsFor({ phone: "717-555-CALL" })).toEqual(message);
    expect(errorsFor({ phone: "717+5550100" })).toEqual(message);
  });

  it("lower-cases an email address and refuses one that is not an address", () => {
    expect(cleanFor({ email: " Test@Example.COM " }).email).toBe("test@example.com");
    const message = { email: "Enter an email address like name@example.com." };
    expect(errorsFor({ email: "test@" })).toEqual(message);
    expect(errorsFor({ email: "test example@example.com" })).toEqual(message);
    expect(errorsFor({ email: `${"a".repeat(243)}@example.com` })).toEqual(message);
  });

  it("needs a location of 3 to 200 characters", () => {
    expect(errorsFor({ location: "  " })).toEqual({ location: "Enter the town or address of the project." });
    expect(errorsFor({ location: "PA" })).toEqual({ location: "Enter the town or address of the project." });
    expect(errorsFor({ location: "a".repeat(201) })).toEqual({
      location: "Keep the location under 200 characters.",
    });
  });

  it("takes a published service or something else, and nothing more", () => {
    expect(cleanFor({ service: "something-else" }).service).toBe("something-else");
    for (const slug of SERVICE_SLUGS) {
      expect(errorsFor({ service: slug }), slug).toEqual({});
    }
    expect(errorsFor({ service: "" })).toEqual({ service: "Choose a service." });
    expect(errorsFor({ service: "pools" })).toEqual({ service: "Choose a service." });
  });

  it("counts an emoji as one character in the description", () => {
    expect(errorsFor({ description: "🔨".repeat(10) })).toEqual({});
    expect(errorsFor({ description: "🔨".repeat(4000) })).toEqual({});
    expect(errorsFor({ description: "🔨".repeat(4001) })).toEqual({
      description: "Keep the description under 4,000 characters.",
    });
  });

  it("counts an emoji built from several parts as one character", () => {
    expect(errorsFor({ description: "👨‍👩‍👧".repeat(10) })).toEqual({});
    expect(errorsFor({ description: "👨‍👩‍👧".repeat(9) })).toEqual({
      description: "Tell John a little about the project (at least 10 characters).",
    });
  });

  it("needs a description of at least 10 characters", () => {
    expect(errorsFor({ description: "Kitchen" })).toEqual({
      description: "Tell John a little about the project (at least 10 characters).",
    });
    expect(errorsFor({ description: "a".repeat(4001) })).toEqual({
      description: "Keep the description under 4,000 characters.",
    });
  });

  it("keeps a timeline and budget from the lists, and refuses others", () => {
    expect(cleanFor({ timeline: "asap", budget: "10k-25k" })).toMatchObject({ timeline: "asap", budget: "10k-25k" });
    expect(errorsFor({ timeline: "tomorrow" })).toEqual({ timeline: "Choose a timeline from the list." });
    expect(errorsFor({ budget: "1m" })).toEqual({ budget: "Choose a budget from the list." });
  });

  it("allows up to 4 photos", () => {
    expect(errorsFor({}, 4)).toEqual({});
    expect(errorsFor({}, 5)).toEqual({ photos: "Add up to 4 photos." });
    expect(errorsFor({}, -1)).toEqual({ photos: "Add up to 4 photos." });
    expect(errorsFor({}, 1.5)).toEqual({ photos: "Add up to 4 photos." });
  });

  it("reports every problem at once", () => {
    expect(Object.keys(errorsFor({ name: "", phone: "", email: "", service: "" })).sort()).toEqual([
      "contact",
      "name",
      "service",
    ]);
  });
});

describe("isDowntownHarrisburg", () => {
  it("flags downtown Harrisburg, by name or by its 17101 ZIP code", () => {
    for (const location of ["Downtown Harrisburg", "Market St, Harrisburg, PA 17101", "harrisburg 17101"]) {
      expect(isDowntownHarrisburg(location), location).toBe(true);
    }
  });

  it("leaves the rest of Harrisburg and every other town unflagged", () => {
    for (const location of [
      "Camp Hill",
      "Harrisburg Pike, Carlisle",
      "Lower Paxton Township, Harrisburg, PA 17112",
      "Harrisburg, PA 171013",
    ]) {
      expect(isDowntownHarrisburg(location), location).toBe(false);
    }
  });
});

describe("newReference", () => {
  it("makes an OR- reference of 6 characters that cannot be misread", () => {
    expect(newReference(() => 0)).toBe("OR-222222");
    expect(newReference(() => 0.999999)).toBe("OR-ZZZZZZ");
    const values = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6];
    expect(newReference(() => values.shift() ?? 0)).toMatch(/^OR-[2-9A-HJKMNP-Z]{6}$/);
  });
});
