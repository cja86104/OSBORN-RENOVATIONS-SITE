import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { COMPANY } from "../../app/content/company.ts";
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
    expect(SERVICES_PAGE.intro).toContain("every size");
    expect(SERVICES_PAGE.intro).toContain("permits and inspections");
    expect(SERVICES_PAGE.intro).toContain("Carlisle");
  });
});

describe("services page", () => {
  it("is published as /services", () => {
    expect(CONTENT_PAGES.map((page) => page.path)).toContain("/services");
  });

  it("shows every service as a heading with its description, leads first", () => {
    const html = render();
    expect(html).toMatch(/<h1 class="[^"]*">Services<\/h1>/);
    const positions = SERVICES.map((service) => html.indexOf(`>${escapeHtml(service.name)}</h2>`));
    expect(positions.every((position) => position > 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    for (const service of SERVICES) {
      expect(html, service.name).toContain(escapeHtml(service.summary));
      expect(html, service.slug).toContain(`id="${service.slug}"`);
    }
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

  it("has its own title and description and is never indexed", () => {
    expect(meta()).toEqual([
      { title: "Services | Osborn Renovations" },
      { name: "description", content: SERVICES_PAGE.description },
      { name: "robots", content: "noindex, nofollow" },
    ]);
  });
});
