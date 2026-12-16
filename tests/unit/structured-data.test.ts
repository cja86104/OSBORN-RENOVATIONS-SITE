import { describe, expect, it } from "vitest";
import { COMPANY } from "../../app/content/company.ts";
import { businessJsonLd } from "../../app/content/structured-data.ts";

describe("business structured data", () => {
  it("describes the business with verified facts only", () => {
    expect(businessJsonLd(COMPANY)).toEqual({
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: "Osborn Renovations",
      legalName: "Osborn Renovations LLC",
      telephone: "+17177015458",
      email: "john@johnosbornrenovations.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Carlisle",
        addressRegion: "PA",
        addressCountry: "US",
      },
      areaServed: "Within 30 miles of Carlisle, PA",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "17:00",
      },
      foundingDate: "2006",
    });
  });

  it("never carries a street address, ratings or reviews", () => {
    const json = JSON.stringify(businessJsonLd(COMPANY));
    for (const key of ["streetAddress", "postalCode", "aggregateRating", "review"]) {
      expect(json, key).not.toContain(key);
    }
  });

  it("leaves the email out while the mailbox is unconfirmed", () => {
    const unverified = { ...COMPANY, email: { ...COMPANY.email, verified: false } };
    expect(JSON.stringify(businessJsonLd(unverified))).not.toContain("@johnosbornrenovations.com");
  });
});
