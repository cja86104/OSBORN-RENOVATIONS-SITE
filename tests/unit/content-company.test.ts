import { describe, expect, it } from "vitest";
import { type Approval, isApproved } from "../../app/content/approval.ts";
import { APPROVALS, CONTENT_KEYS } from "../../app/content/approvals.ts";
import { COMPANY } from "../../app/content/company.ts";

const STREET_ADDRESS = /\d+\s+\w+\.?\s+(dr|drive|rd|road|st|street|ave|avenue|ln|lane)\b/i;

function allStrings(value: unknown): string[] {
  if (typeof value === "string") {
    return [value];
  }
  if (typeof value === "object" && value !== null) {
    return Object.values(value).flatMap(allStrings);
  }
  return [];
}

describe("COMPANY (John's confirmed facts, 15 December 2026)", () => {
  it("names the business and its owner exactly as confirmed", () => {
    expect(COMPANY.name).toBe("Osborn Renovations");
    expect(COMPANY.legalName).toBe("Osborn Renovations LLC");
    expect(COMPANY.owner).toEqual({ name: "John Osborn", title: "Owner" });
  });

  it("carries the PA registration, insurance and founding year", () => {
    expect(COMPANY.registration).toBe("PA080439");
    expect(COMPANY.insured).toBe(true);
    expect(COMPANY.since).toBe(2006);
  });

  it("has the phone in display and dialling forms, textable", () => {
    expect(COMPANY.phone).toEqual({ display: "717-701-5458", tel: "+17177015458", text: true });
  });

  it("keeps the email unverified until the mailbox is confirmed", () => {
    expect(COMPANY.email).toEqual({ address: "john@johnosbornrenovations.com", verified: false });
  });

  it("shows the location as city and state only, with confirmed hours and area", () => {
    expect(COMPANY.locality).toBe("Carlisle");
    expect(COMPANY.region).toBe("PA");
    expect(COMPANY.hours).toEqual({ display: "8 a.m.–5 p.m., Monday to Sunday", opens: "08:00", closes: "17:00" });
    expect(COMPANY.serviceArea).toBe("Within 30 miles of Carlisle");
    expect(COMPANY.clients).toBe("Homes and commercial");
  });

  it("uses John's approved words exactly", () => {
    expect(COMPANY.headline).toBe("TEAMWORK MAKES THE DREAM WORK.");
    expect(COMPANY.promise).toBe(
      "I show up. I will return your call, I will follow up. If it's not right, we make it right.",
    );
    expect(COMPANY.warranty).toBe(
      "Our workmanship is guaranteed, typically for one year; your contract states the exact terms.",
    );
    expect(COMPANY.responsePromise).toBe("We'll get back to you within 2 days.");
    expect(COMPANY.estimateTurnaround).toBe("3–5 days");
  });

  it("contains no street address", () => {
    for (const text of allStrings(COMPANY)) {
      expect(text, text).not.toMatch(STREET_ADDRESS);
    }
  });
});

describe("approvals", () => {
  const approved: Approval = { status: "approved", approvedOn: "2026-12-15", by: "John Osborn" };

  it("treats only approved wording as approved", () => {
    expect(isApproved(approved)).toBe(true);
    expect(isApproved({ status: "draft" })).toBe(false);
  });

  it("tracks exactly the nine content blocks", () => {
    expect(CONTENT_KEYS).toEqual([
      "home.opening",
      "home.promise",
      "home.services",
      "home.process",
      "home.contact",
      "services",
      "about",
      "privacy",
      "accessibility",
    ]);
    expect(Object.keys(APPROVALS).sort()).toEqual([...CONTENT_KEYS].sort());
  });

  it("starts with only John's own words approved", () => {
    expect(APPROVALS["home.opening"]).toEqual(approved);
    expect(APPROVALS["home.promise"]).toEqual(approved);
    const drafts = CONTENT_KEYS.filter((key) => key !== "home.opening" && key !== "home.promise");
    for (const key of drafts) {
      expect(APPROVALS[key], key).toEqual({ status: "draft" });
    }
  });
});
