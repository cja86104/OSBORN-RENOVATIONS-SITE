/** Public route registry: intentionally only collection slugs, so the shared site shell
 * never needs the photograph catalog. The build checks this ordered list against
 * the exact release-validated, nonempty collections before publishing anything. */
export const EXHIBITION_SLUGS: readonly string[] = ["kitchens", "bathrooms", "basements", "other-work"];

export function galleryPath(slug: string): string {
  return "/work/gallery/" + slug;
}

export function exhibitionRouteProblems(slugs: readonly string[], catalogSlugs: readonly string[]): string[] {
  return slugs.length === catalogSlugs.length &&
    slugs.every((slug, index) => slug === catalogSlugs[index])
    ? []
    : ["Exhibition route registry must exactly match the ordered, nonempty photo catalog"];
}
