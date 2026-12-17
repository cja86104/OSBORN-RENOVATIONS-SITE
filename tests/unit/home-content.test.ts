import { describe, expect, it } from "vitest";
import { COMPANY, PUBLIC_SERVICE_AREA, SERVICE_AREA_IN_SENTENCE } from "../../app/content/company.ts";
import { HOME } from "../../app/content/home.ts";
import { SERVICES } from "../../app/content/services.ts";

const FORBIDDEN = /licen[cs]ed|fully insured|\bBBB\b|accredit|\bbest\b|#1|award|guarantee(?!d, typically)|financ/i;

function homeText(): string[] {
  return [
    HOME.intro,
    HOME.services.heading,
    HOME.services.intro,
    HOME.exhibits.heading,
    HOME.process.heading,
    ...HOME.process.steps.flatMap((step) => [step.title, step.text]),
    HOME.contact.heading,
  ];
}

describe("services list", () => {
  it("has John's 17 services, leading with bathrooms, kitchens and basements, then new homes and the systems trades", () => {
    expect(SERVICES.map((service) => service.name)).toEqual([
      "Bathroom remodels",
      "Kitchen remodels",
      "Basement finishing",
      "New home construction",
      "Plumbing",
      "Electrical",
      "Heating and air",
      "Home additions",
      "Roofing",
      "Flooring",
      "Decks and porches",
      "Siding",
      "Windows and doors",
      "Drywall and painting",
      "Carpentry and trim",
      "Small repairs and service calls",
      "Insurance or storm-damage repairs",
    ]);
    expect(SERVICES.filter((service) => service.lead).map((service) => service.slug)).toEqual([
      "bathrooms",
      "kitchens",
      "basements",
    ]);
    expect(new Set(SERVICES.map((service) => service.slug)).size).toBe(SERVICES.length);
  });
});

describe("home wording", () => {
  it("states only confirmed facts in the process", () => {
    const process = HOME.process.steps.map((step) => step.text).join(" ");
    expect(process).toContain(COMPANY.responsePromise);
    expect(process).toContain(COMPANY.estimateTurnaround);
    expect(process).toContain(COMPANY.warranty);
    expect(process).toContain("free");
    expect(HOME.process.steps).toHaveLength(5);
  });

  it("makes no claim John has not confirmed", () => {
    for (const text of homeText()) {
      expect(text, text).not.toMatch(FORBIDDEN);
    }
  });

  it("mentions the year and the service area John confirmed", () => {
    expect(HOME.intro).toContain(String(COMPANY.since));
    expect(HOME.intro).toContain(PUBLIC_SERVICE_AREA);
    expect(HOME.intro).not.toMatch(/subcontractors|our crew|within 30 miles/i);
    expect(SERVICE_AREA_IN_SENTENCE).toBe("within 30 miles of Carlisle");
  });

  it("ends the finish step on John's approved warranty wording, adding no promise of its own", () => {
    const finish = HOME.process.steps.at(-1)?.text ?? "";
    expect(finish.endsWith(COMPANY.warranty)).toBe(true);
  });

  it("describes the business for search results from confirmed facts", () => {
    expect(HOME.description).toContain(COMPANY.name);
    expect(HOME.description).toContain(String(COMPANY.since));
    expect(HOME.description).toContain(`${COMPANY.locality}, ${COMPANY.region}`);
  });
});
