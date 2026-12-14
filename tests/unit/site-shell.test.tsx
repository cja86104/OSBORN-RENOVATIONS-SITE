import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "../../app/components/navigation/SiteFooter.tsx";
import { SiteHeader } from "../../app/components/navigation/SiteHeader.tsx";
import type { NavItem } from "../../app/components/navigation/nav-items.ts";
import { showsSiteShell } from "../../app/components/navigation/site-shell.ts";

const TWO_ITEMS: readonly NavItem[] = [
  { label: "Services", href: "/services", external: false, emphasis: "link" },
  { label: "Request an Estimate", href: "/request-estimate", external: false, emphasis: "button" },
];

function render(element: React.ReactElement): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => element }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("SiteHeader", () => {
  it("shows only the wordmark linking home when no navigation item exists", () => {
    const html = render(<SiteHeader items={[]} />);
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>\s*<img [^>]*alt="Osborn Renovations"/);
    expect(html).not.toContain("<nav");
    expect(html).not.toContain(">Menu<");
    expect(html).not.toContain("<dialog");
  });

  it("shows the items and a closed Menu button when items exist", () => {
    const html = render(<SiteHeader items={TWO_ITEMS} />);
    expect(html).toContain('href="/services"');
    expect(html).toContain('href="/request-estimate"');
    expect(html).toMatch(/<button [^>]*aria-expanded="false"[^>]*>Menu<\/button>/);
    expect(html).toMatch(/<dialog [^>]*aria-label="Menu"/);
    expect(html).not.toMatch(/<dialog [^>]*\bopen\b/);
  });
});

describe("SiteFooter", () => {
  it("carries the copyright line and no empty navigation", () => {
    const html = render(<SiteFooter items={[]} legal={[]} />);
    expect(html).toContain("© Osborn Renovations");
    expect(html).not.toContain("<nav");
  });

  it("lists link items but not the estimate button, plus legal links", () => {
    const legal: readonly NavItem[] = [{ label: "Privacy", href: "/privacy", external: false, emphasis: "link" }];
    const html = render(<SiteFooter items={TWO_ITEMS} legal={legal} />);
    expect(html).toContain('href="/services"');
    expect(html).not.toContain('href="/request-estimate"');
    expect(html).toContain('href="/privacy"');
  });
});

describe("showsSiteShell", () => {
  it("hides the shell only for a route handle that opts out", () => {
    expect(showsSiteShell(undefined)).toBe(true);
    expect(showsSiteShell({ siteShell: true })).toBe(true);
    expect(showsSiteShell("x")).toBe(true);
    expect(showsSiteShell({ siteShell: false })).toBe(false);
  });
});
