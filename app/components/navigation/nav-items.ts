/** Where a navigation item points. Pages are this site's routes; the portal is the separate Contractor OS app. */
export type NavDestination = { kind: "page"; path: string } | { kind: "client-portal" };

export interface NavItemDefinition {
  label: string;
  destination: NavDestination;
  emphasis: "link" | "button";
}

/** A navigation item whose destination exists, ready to render. */
export interface NavItem {
  label: string;
  href: string;
  external: boolean;
  emphasis: "link" | "button";
}

const NOT_FOUND_PATH = "/404";

/** Primary navigation, in the approved order (spec §3.7). */
export const PRIMARY_NAV: readonly NavItemDefinition[] = [
  { label: "Services", destination: { kind: "page", path: "/services" }, emphasis: "link" },
  { label: "Our Work", destination: { kind: "page", path: "/work" }, emphasis: "link" },
  { label: "About", destination: { kind: "page", path: "/about" }, emphasis: "link" },
  { label: "Client Portal", destination: { kind: "client-portal" }, emphasis: "link" },
  { label: "Request an Estimate", destination: { kind: "page", path: "/request-estimate" }, emphasis: "button" },
];

/** Legal links shown in the footer once their pages exist. */
export const FOOTER_LEGAL_NAV: readonly NavItemDefinition[] = [
  { label: "Privacy", destination: { kind: "page", path: "/privacy" }, emphasis: "link" },
  { label: "Accessibility", destination: { kind: "page", path: "/accessibility" }, emphasis: "link" },
];

function secureUrl(address: string): string {
  let url: URL;
  try {
    url = new URL(address);
  } catch (cause) {
    throw new Error(`Client portal address must be a full https URL, got "${address}".`, { cause });
  }
  if (url.protocol !== "https:") {
    throw new Error(`Client portal address must use https, got "${address}".`);
  }
  return url.href;
}

/**
 * The items whose destinations exist: published pages (never the not-found page) and the
 * Client Portal only when a verified https address is configured. Order and emphasis are kept.
 */
export function availableNavItems(
  items: readonly NavItemDefinition[],
  publishedPaths: readonly string[],
  clientPortalUrl: string | null,
): NavItem[] {
  const published = new Set(publishedPaths);
  const portalHref = clientPortalUrl === null ? null : secureUrl(clientPortalUrl);
  const available: NavItem[] = [];
  for (const { label, destination, emphasis } of items) {
    if (destination.kind === "client-portal") {
      if (portalHref !== null) {
        available.push({ label, href: portalHref, external: true, emphasis });
      }
    } else if (destination.path !== NOT_FOUND_PATH && published.has(destination.path)) {
      available.push({ label, href: destination.path, external: false, emphasis });
    }
  }
  return available;
}
