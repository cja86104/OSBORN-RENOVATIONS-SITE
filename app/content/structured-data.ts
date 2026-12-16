import type { MetaDescriptor } from "react-router";
import type { CompanyFacts } from "./company.ts";

/** The JSON-LD value React Router accepts in a `script:ld+json` meta descriptor. */
export type LdJson = Extract<MetaDescriptor, { "script:ld+json": unknown }>["script:ld+json"];

const EVERY_DAY = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/**
 * schema.org description of the business for the home page, built only from John's confirmed
 * facts. Never add a street address (his mailing address is private), ratings or reviews. The
 * email is included only once the mailbox is verified.
 */
export function businessJsonLd(company: CompanyFacts): LdJson {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: company.name,
    legalName: company.legalName,
    telephone: company.phone.tel,
    ...(company.email.verified ? { email: company.email.address } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: company.locality,
      addressRegion: company.region,
      addressCountry: "US",
    },
    areaServed: `${company.serviceArea}, ${company.region}`,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: EVERY_DAY,
      opens: company.hours.opens,
      closes: company.hours.closes,
    },
    foundingDate: String(company.since),
  };
}
