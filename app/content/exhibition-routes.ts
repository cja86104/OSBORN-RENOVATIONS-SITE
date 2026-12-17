/** Public route registry: intentionally only service slugs, so the shared site shell
 * never needs the photograph catalog. The build checks this ordered list against
 * the exact release-validated, nonempty collections before publishing anything. */
export const EXHIBITION_SERVICE_SLUGS: readonly string[] = ["kitchens", "bathrooms", "basements"];

export function galleryPath(service: string): string {
  return "/work/gallery/" + service;
}

export function exhibitionRouteProblems(services: readonly string[], catalogServices: readonly string[]): string[] {
  return services.length === catalogServices.length &&
    services.every((service, index) => service === catalogServices[index])
    ? []
    : ["Exhibition route registry must exactly match the ordered, nonempty photo catalog"];
}
