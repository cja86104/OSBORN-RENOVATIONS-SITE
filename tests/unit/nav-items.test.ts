import { describe, expect, it } from "vitest";
import {
  FOOTER_LEGAL_NAV,
  HEADER_NAV,
  PRIMARY_NAV,
  availableNavItems,
  isPhoneItem,
  type NavItemDefinition,
} from "../../app/components/navigation/nav-items.ts";
import { CLIENT_PORTAL_URL } from "../../app/site-config.ts";

describe("navigation definitions", () => {
  it("lists the primary items in the approved order", () => {
    expect(PRIMARY_NAV.map((item) => item.label)).toEqual([
      "Services",
      "Our Work",
      "About",
      "Client Portal",
      "Request an Estimate",
      "Call or text",
    ]);
    expect(PRIMARY_NAV.map((item) => item.destination)).toEqual([
      { kind: "page", path: "/services" },
      { kind: "page", path: "/work" },
      { kind: "page", path: "/about" },
      { kind: "client-portal" },
      { kind: "page", path: "/request-estimate" },
      { kind: "phone" },
    ]);
    expect(PRIMARY_NAV.filter((item) => item.emphasis === "button").map((item) => item.label)).toEqual([
      "Request an Estimate",
      "Call or text",
    ]);
  });

  it("starts the header with Home, then the primary items", () => {
    expect(HEADER_NAV).toEqual([
      { label: "Home", destination: { kind: "page", path: "/" }, emphasis: "link" },
      ...PRIMARY_NAV,
    ]);
    expect(availableNavItems(HEADER_NAV, ["/", "/404"], { clientPortalUrl: null, phoneTel: null })).toEqual([
      { label: "Home", href: "/", external: false, emphasis: "link", kind: "page" },
    ]);
  });

  it("lists the legal footer items", () => {
    expect(FOOTER_LEGAL_NAV.map((item) => [item.label, item.destination])).toEqual([
      ["Privacy", { kind: "page", path: "/privacy" }],
      ["Accessibility", { kind: "page", path: "/accessibility" }],
    ]);
  });

  it("has no Client Portal configured until Phase 7", () => {
    expect(CLIENT_PORTAL_URL).toBeNull();
  });
});

describe("availableNavItems", () => {
  it("shows nothing when only the home and not-found pages exist and no portal is configured", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/", "/404"], { clientPortalUrl: null, phoneTel: null })).toEqual([]);
  });

  it("shows only items whose page is published, keeping order and emphasis", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/", "/services", "/request-estimate"], { clientPortalUrl: null, phoneTel: null })).toEqual([
      { label: "Services", href: "/services", external: false, emphasis: "link", kind: "page" },
      { label: "Request an Estimate", href: "/request-estimate", external: false, emphasis: "button", kind: "page" },
    ]);
  });

  it("shows the Client Portal as an external link when a secure portal address is configured", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/"], { clientPortalUrl: "https://portal.example.com", phoneTel: null })).toEqual([
      { label: "Client Portal", href: "https://portal.example.com/", external: true, emphasis: "link", kind: "client-portal" },
    ]);
  });

  it("refuses a portal address that is not https", () => {
    expect(() => availableNavItems(PRIMARY_NAV, ["/"], { clientPortalUrl: "http://portal.example.com", phoneTel: null })).toThrow("https");
    expect(() => availableNavItems(PRIMARY_NAV, ["/"], { clientPortalUrl: "not a url", phoneTel: null })).toThrow("https");
  });

  it("adds the phone as a tel: link when a phone number is configured", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/"], { clientPortalUrl: null, phoneTel: "+17177015458" })).toEqual([
      { label: "Call or text", href: "tel:+17177015458", external: true, emphasis: "button", kind: "phone" },
    ]);
  });

  it("recognises the phone item", () => {
    expect(
      isPhoneItem({ label: "Call or text", href: "tel:+17177015458", external: true, emphasis: "button", kind: "phone" }),
    ).toBe(true);
    // Decided by the item's kind, not its address: the review build points the phone item at a section.
    expect(
      isPhoneItem({ label: "Call or text", href: "#review-call-or-text", external: true, emphasis: "button", kind: "phone" }),
    ).toBe(true);
    expect(isPhoneItem({ label: "Services", href: "/services", external: false, emphasis: "link", kind: "page" })).toBe(
      false,
    );
  });

  it("never links to the not-found page, even if asked to", () => {
    const definitions: NavItemDefinition[] = [
      { label: "Missing", destination: { kind: "page", path: "/404" }, emphasis: "link" },
    ];
    expect(availableNavItems(definitions, ["/", "/404"], { clientPortalUrl: null, phoneTel: null })).toEqual([]);
  });
});
