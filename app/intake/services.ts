/**
 * The service slugs a request may name, for the server: kept free of imports so a Vercel function
 * can load it. Must equal the slugs in app/content/services.ts (a unit test checks).
 */
export const SERVICE_SLUGS: readonly string[] = [
  "bathrooms",
  "kitchens",
  "basements",
  "new-homes",
  "plumbing",
  "electrical",
  "heating-and-air",
  "additions",
  "roofing",
  "flooring",
  "decks-and-porches",
  "siding",
  "windows-and-doors",
  "drywall-and-painting",
  "carpentry-and-trim",
  "repairs-and-service-calls",
  "storm-damage-repairs",
];
