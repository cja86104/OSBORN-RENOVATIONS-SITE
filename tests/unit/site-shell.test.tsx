import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "../../app/components/navigation/SiteFooter.tsx";
import { SiteHeader } from "../../app/components/navigation/SiteHeader.tsx";
import type { NavItem } from "../../app/components/navigation/nav-items.ts";
import { showsSiteShell } from "../../app/components/navigation/site-shell.ts";
import { COMPANY, type CompanyFacts } from "../../app/content/company.ts";

const PHONE = { display: "717-701-5458", tel: "+17177015458" };
const CALL_ITEM: NavItem = { label: "Call or text", href: "tel:+17177015458", external: true, emphasis: "button", kind: "phone" };
const UNVERIFIED: CompanyFacts = { ...COMPANY, email: { address: COMPANY.email.address, verified: false } };

const TWO_ITEMS: readonly NavItem[] = [
  { label: "Services", href: "/services", external: false, emphasis: "link", kind: "page" },
  { label: "Request an Estimate", href: "/request-estimate", external: false, emphasis: "button", kind: "page" },
];

function render(element: React.ReactElement): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => element }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("SiteHeader", () => {
  it("shows only the wordmark linking home when no navigation item exists", () => {
    const html = render(<SiteHeader items={[]} phone={null} />);
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>\s*<img [^>]*alt="Osborn Renovations"/);
    expect(html).not.toContain("<nav");
    expect(html).not.toContain(">Menu<");
    expect(html).not.toContain("<dialog");
  });

  it("shows the items and a closed Menu button when items exist", () => {
    const html = render(<SiteHeader items={TWO_ITEMS} phone={null} />);
    expect(html).toContain('href="/services"');
    expect(html).toContain('href="/request-estimate"');
    expect(html).toMatch(/<button [^>]*aria-expanded="false"[^>]*>Menu<\/button>/);
    expect(html).toMatch(/<dialog [^>]*aria-label="Menu"/);
    expect(html).not.toMatch(/<dialog [^>]*\bopen\b/);
  });
});

describe("SiteHeader phone", () => {
  it("shows a compact Call link in the bar for phones", () => {
    const html = render(<SiteHeader items={[CALL_ITEM]} phone={PHONE} />);
    expect(html).toMatch(/<a [^>]*href="tel:\+17177015458"[^>]*aria-label="Call Osborn Renovations at 717-701-5458"[^>]*>Call<\/a>/);
  });

  it("has no Menu when the phone is the only item", () => {
    const html = render(<SiteHeader items={[CALL_ITEM]} phone={PHONE} />);
    expect(html).not.toContain(">Menu<");
    expect(html).not.toContain("<dialog");
    expect(html).toContain(">Call or text</a>");
  });

  it("keeps the Menu, with Call or text inside it, once pages exist", () => {
    const html = render(<SiteHeader items={[...TWO_ITEMS, CALL_ITEM]} phone={PHONE} />);
    expect(html).toContain(">Menu<");
    expect(/<dialog[\s\S]*<\/dialog>/.exec(html)?.[0]).toContain("tel:+17177015458");
  });

  it("shows no Call link without a phone", () => {
    expect(render(<SiteHeader items={TWO_ITEMS} phone={null} />)).not.toContain("tel:");
  });
});

describe("SiteFooter", () => {
  it("shows the phone, the town and the PA registration on every page", () => {
    const html = render(<SiteFooter items={[]} legal={[]} company={COMPANY} />);
    expect(html).toMatch(/<a [^>]*href="tel:\+17177015458"[^>]*>717-701-5458<\/a>/);
    expect(html).toContain("Call or text");
    expect(html).toContain("Carlisle, PA");
    expect(html).toContain("PA Home Improvement Contractor Registration PA080439 · Insured");
    expect(html).toContain("© Osborn Renovations LLC");
  });

  it("shows John's confirmed email, and hides it whenever the mailbox is unconfirmed", () => {
    expect(render(<SiteFooter items={[]} legal={[]} company={COMPANY} />)).toContain(
      'href="mailto:john@johnosbornrenovations.com"',
    );
    expect(render(<SiteFooter items={[]} legal={[]} company={UNVERIFIED} />)).not.toContain("johnosbornrenovations.com");
  });

  it("never lists the phone among the page links", () => {
    const html = render(<SiteFooter items={[...TWO_ITEMS, CALL_ITEM]} legal={[]} company={COMPANY} />);
    expect(/<nav[\s\S]*<\/nav>/.exec(html)?.[0]).not.toContain("tel:");
  });

  it("carries the copyright line and no empty navigation", () => {
    const html = render(<SiteFooter items={[]} legal={[]} company={COMPANY} />);
    expect(html).toContain("© Osborn Renovations");
    expect(html).not.toContain("<nav");
  });

  it("lists link items but not the estimate button, plus legal links", () => {
    const legal: readonly NavItem[] = [{ label: "Privacy", href: "/privacy", external: false, emphasis: "link", kind: "page" }];
    const html = render(<SiteFooter items={TWO_ITEMS} legal={legal} company={COMPANY} />);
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
