/**
 * Public site configuration that is safe to ship to the browser.
 *
 * CLIENT_PORTAL_URL: the verified https address of Osborn's Contractor OS customer portal.
 * Stays null until Phase 7 confirms the real installation; while null, no Client Portal link shows.
 */
export const CLIENT_PORTAL_URL: string | null = null;

/** The public site's one address. The bare domain redirects to it (Vercel, Settings > Domains). */
export const SITE_ORIGIN = "https://www.johnosbornrenovations.com";

/** The canonical link for a page, without a trailing slash (Vercel redirects those). */
export function canonicalLink(pathname: string): { tagName: "link"; rel: "canonical"; href: string } {
  const path = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
  return { tagName: "link", rel: "canonical", href: `${SITE_ORIGIN}${path}` };
}
