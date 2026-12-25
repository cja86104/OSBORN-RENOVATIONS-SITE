/**
 * Where a navigation item points. Pages are this site's routes; the portal is the separate
 * Contractor OS app; the phone is the company number (a tel: link).
 */
export type NavDestination = { kind: "page"; path: string } | { kind: "client-portal" } | { kind: "phone" };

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
  /** What the item points at, so the header and footer can place the phone item by kind. */
  kind: NavDestination["kind"];
}

const NOT_FOUND_PATH = "/404";

/** Primary navigation, shared by the header and footer, in the approved order (spec §3.7). */
export const PRIMARY_NAV: readonly NavItemDefinition[] = [
  { label: "Services", destination: { kind: "page", path: "/services" }, emphasis: "link" },
  { label: "Our Work", destination: { kind: "page", path: "/work" }, emphasis: "link" },
  { label: "About", destination: { kind: "page", path: "/about" }, emphasis: "link" },
  { label: "Client Portal", destination: { kind: "client-portal" }, emphasis: "link" },
  { label: "Request an Estimate", destination: { kind: "page", path: "/request-estimate" }, emphasis: "button" },
  // Until the estimate form exists (Phase 6), calling or texting John is how a visitor gets in touch.
  { label: "Call or text", destination: { kind: "phone" }, emphasis: "button" },
];

/** The header and phone menu: Home first, because not every visitor knows the wordmark leads there (Chris, 2026-12-25). */
export const HEADER_NAV: readonly NavItemDefinition[] = [
  { label: "Home", destination: { kind: "page", path: "/" }, emphasis: "link" },
  ...PRIMARY_NAV,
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

export interface NavOptions {
  /** A verified https Contractor OS portal address, or null until Phase 7. */
  clientPortalUrl: string | null;
  /** The company phone in dialling form (e.g. +17177015458), or null for no phone item. */
  phoneTel: string | null;
}

const TEL_PREFIX = "tel:";

/** True for the phone item, which the header and footer place differently. */
export function isPhoneItem(item: NavItem): boolean {
  return item.kind === "phone";
}

/**
 * The items whose destinations exist: published pages (never the not-found page), the
 * Client Portal only when a verified https address is configured, and the phone when one is
 * given. Order and emphasis are kept.
 */
export function availableNavItems(
  items: readonly NavItemDefinition[],
  publishedPaths: readonly string[],
  { clientPortalUrl, phoneTel }: NavOptions,
): NavItem[] {
  const published = new Set(publishedPaths);
  const portalHref = clientPortalUrl === null ? null : secureUrl(clientPortalUrl);
  const available: NavItem[] = [];
  for (const { label, destination, emphasis } of items) {
    if (destination.kind === "client-portal") {
      if (portalHref !== null) {
        available.push({ label, href: portalHref, external: true, emphasis, kind: destination.kind });
      }
    } else if (destination.kind === "phone") {
      if (phoneTel !== null) {
        available.push({ label, href: `${TEL_PREFIX}${phoneTel}`, external: true, emphasis, kind: destination.kind });
      }
    } else if (destination.path !== NOT_FOUND_PATH && published.has(destination.path)) {
      available.push({ label, href: destination.path, external: false, emphasis, kind: destination.kind });
    }
  }
  return available;
}
