import { describe, expect, it } from "vitest";
import {
  FOOTER_LEGAL_NAV,
  PRIMARY_NAV,
  availableNavItems,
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
    ]);
    expect(PRIMARY_NAV.map((item) => item.destination)).toEqual([
      { kind: "page", path: "/services" },
      { kind: "page", path: "/work" },
      { kind: "page", path: "/about" },
      { kind: "client-portal" },
      { kind: "page", path: "/request-estimate" },
    ]);
    expect(PRIMARY_NAV.filter((item) => item.emphasis === "button").map((item) => item.label)).toEqual([
      "Request an Estimate",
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
    expect(availableNavItems(PRIMARY_NAV, ["/", "/404"], null)).toEqual([]);
  });

  it("shows only items whose page is published, keeping order and emphasis", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/", "/services", "/request-estimate"], null)).toEqual([
      { label: "Services", href: "/services", external: false, emphasis: "link" },
      { label: "Request an Estimate", href: "/request-estimate", external: false, emphasis: "button" },
    ]);
  });

  it("shows the Client Portal as an external link when a secure portal address is configured", () => {
    expect(availableNavItems(PRIMARY_NAV, ["/"], "https://portal.example.com")).toEqual([
      { label: "Client Portal", href: "https://portal.example.com/", external: true, emphasis: "link" },
    ]);
  });

  it("refuses a portal address that is not https", () => {
    expect(() => availableNavItems(PRIMARY_NAV, ["/"], "http://portal.example.com")).toThrow("https");
    expect(() => availableNavItems(PRIMARY_NAV, ["/"], "not a url")).toThrow("https");
  });

  it("never links to the not-found page, even if asked to", () => {
    const definitions: NavItemDefinition[] = [
      { label: "Missing", destination: { kind: "page", path: "/404" }, emphasis: "link" },
    ];
    expect(availableNavItems(definitions, ["/", "/404"], null)).toEqual([]);
  });
});
