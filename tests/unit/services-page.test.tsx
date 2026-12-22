import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { COMPANY, PUBLIC_SERVICE_AREA } from "../../app/content/company.ts";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import { SERVICES, SERVICES_PAGE } from "../../app/content/services.ts";
import Services, { meta } from "../../app/routes/services.tsx";

const FORBIDDEN = /licen[cs]ed|fully insured|\bBBB\b|accredit|\bbest\b|#1|award|guarantee|warrant|financ|cheap|lowest|price/i;

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
}

function render(): string {
  const Stub = createRoutesStub([{ path: "/services", Component: Services }]);
  return renderToString(<Stub initialEntries={["/services"]} />);
}

describe("services wording", () => {
  it("describes every service in a sentence or two, with no unconfirmed claim", () => {
    for (const service of SERVICES) {
      expect(service.summary.length, service.name).toBeGreaterThan(20);
      expect(service.summary.split(/[.!?](\s|$)/).filter((part) => part.trim().length > 1).length, service.name).toBeLessThanOrEqual(2);
      expect(service.summary, service.name).not.toMatch(FORBIDDEN);
    }
    for (const text of [SERVICES_PAGE.description, SERVICES_PAGE.intro, SERVICES_PAGE.contactHeading]) {
      expect(text).not.toMatch(FORBIDDEN);
    }
  });

  it("introduces the services with John's confirmed facts", () => {
    expect(SERVICES_PAGE.intro).toContain("smaller repairs");
    expect(SERVICES_PAGE.intro).toContain("new construction");
    expect(SERVICES_PAGE.intro).toContain("permits and inspections");
    expect(SERVICES_PAGE.intro).toContain(PUBLIC_SERVICE_AREA);
    expect(SERVICES_PAGE.description).toContain(PUBLIC_SERVICE_AREA);
    expect(SERVICES_PAGE.intro).not.toMatch(/subcontractors|our crew|within 30 miles/i);
  });
});

describe("services page", () => {
  it("is published as /services", () => {
    expect(CONTENT_PAGES.map((page) => page.path)).toContain("/services");
  });

  it("shows the Detail Room opening and all five divisions with every service and existing anchor", () => {
    const html = render();
    expect(html).toMatch(/<h1 class="[^"]*">Every part\.\s+Every trade\.\s+Built with purpose\.<\/h1>/);
    const divisions = ["transform", "build", "protect", "power-and-connect", "finish-and-restore"];
    const positions = divisions.map((id) => html.indexOf(`id="division-${id}"`));
    expect(positions.every((position) => position > 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    for (const id of divisions) {
      expect(html).toContain(`href="#division-${id}"`);
    }
    for (const service of SERVICES) {
      expect(html, service.name).toContain(`href="#${service.slug}"`);
      expect(html, service.name).toContain(`>${escapeHtml(service.name)}</span>`);
      expect(html, service.name).toContain(escapeHtml(service.summary));
      expect(html, service.slug).toContain(`id="${service.slug}"`);
    }
  });

  it("prerenders one complete lead board and all service reading alternatives", () => {
    const html = render();
    expect(html.match(/data-specimen-board=""/g)).toHaveLength(1);
    expect(html).toContain('data-specimen="bathrooms"');
    expect(html.match(/data-detail-for="/g)).toHaveLength(17);
    expect(html).toContain("Roof and envelope");
    expect(html).toContain("Shower and tile");
  });

  it("gives new homes and the three systems trades their own section to link to", () => {
    const html = render();
    for (const slug of ["new-homes", "plumbing", "electrical", "heating-and-air"]) {
      expect(html, slug).toMatch(new RegExp(`<article[^>]*id="${slug}"`));
    }
  });

  it("ends with how to reach John", () => {
    const html = render();
    expect(html).toContain(escapeHtml(SERVICES_PAGE.contactHeading));
    expect(html).toContain(`href="tel:${COMPANY.phone.tel}"`);
  });

  it("has its own title and description and names its public address", () => {
    expect(meta()).toEqual([
      { title: "Services | Osborn Renovations" },
      { name: "description", content: SERVICES_PAGE.description },
      { tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/services" },
    ]);
  });
});
