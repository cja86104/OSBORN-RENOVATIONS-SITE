import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ANATOMY } from "../../app/content/anatomy.ts";
import { ABOUT } from "../../app/content/about.ts";
import { COMPANY } from "../../app/content/company.ts";
import { HOME } from "../../app/content/home.ts";
import { PROJECTS } from "../../app/content/projects.ts";
import { SERVICES } from "../../app/content/services.ts";
import { businessJsonLd } from "../../app/content/structured-data.ts";
import Home, { meta as homeMeta } from "../../app/routes/home.tsx";
import NotFound, { meta as notFoundMeta } from "../../app/routes/not-found.tsx";

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
}

// Mirrors app/routes.ts by hand to render components in isolation; it does not guard the real route
// table. The build-output and e2e tests check the actual routes.
function renderAt(path: string): string {
  const Stub = createRoutesStub([
    { path: "/", Component: Home },
    { path: "*", Component: NotFound },
  ]);
  return renderToString(<Stub initialEntries={[path]} />);
}

describe("home route", () => {
  it("introduces the actual completed model with a disclosed responsive color still and direct wayfinding", () => {
    const html = renderAt("/");
    const opening = html.indexOf('id="opening"');
    const anatomy = html.indexOf('id="anatomy-of-a-build"');
    expect(opening).toBeGreaterThanOrEqual(0);
    expect(anatomy).toBeGreaterThan(opening);
    const hero = html.slice(opening, anatomy);
    expect(hero).toContain('alt="Illustration of the completed Anatomy house with lit windows and porch light"');
    expect(hero).toContain('src="/anatomy/opening-720.webp"');
    expect(hero).toContain('/anatomy/opening-720.webp 720w, /anatomy/opening-1440.webp 1440w');
    expect(hero).toContain('width="720" height="600"');
    expect(hero).toContain("Architectural illustration, not an actual Osborn project.</figcaption></figure>");
    expect(hero).toContain('href="#anatomy-of-a-build"');
    expect(hero).toContain(`href="tel:${COMPANY.phone.tel}"`);
    expect(hero).toContain(escapeHtml(COMPANY.headline));
    expect(hero).toContain(escapeHtml(HOME.intro));
    expect(hero).not.toContain("<canvas");
    expect(hero.match(/<img\b/g)).toHaveLength(1);
  });

  it("renders John's headline as the page heading and a Call or text button", () => {
    const html = renderAt("/");
    expect(html).toMatch(/<h1 class="[^"]*">TEAMWORK MAKES THE DREAM WORK\.<\/h1>/);
    expect(html).toMatch(/<a [^>]*href="tel:\+17177015458"[^>]*>Call or text 717-701-5458<\/a>/);
  });

  it("puts the Anatomy of a Build right after the opening, before John's promise", () => {
    const html = renderAt("/");
    const opening = html.indexOf("TEAMWORK MAKES THE DREAM WORK.");
    const anatomy = html.indexOf(escapeHtml(ANATOMY.heading));
    const promise = html.indexOf(escapeHtml(COMPANY.promise));
    expect(opening).toBeGreaterThan(0);
    expect(anatomy).toBeGreaterThan(opening);
    expect(promise).toBeGreaterThan(anatomy);
    const explorer = html.indexOf('id="explore-services"');
    expect(explorer).toBeGreaterThan(anatomy);
    expect(explorer).toBeLessThan(promise);
    const exhibits = html.indexOf('id="service-exhibits"');
    expect(exhibits).toBeGreaterThan(explorer);
    expect(exhibits).toBeLessThan(promise);
  });

  it("shows the In the Making chapter only once there are projects", () => {
    const html = renderAt("/");
    expect(html.includes(HOME.inTheMaking.kicker)).toBe(PROJECTS.length > 0);
    expect(html.includes('href="/work"')).toBe(PROJECTS.length > 0);
  });

  it("shows John's promise, attributed to him", () => {
    const html = renderAt("/");
    expect(html).toContain(escapeHtml(COMPANY.promise));
    expect(html).toContain("John Osborn, Owner");
  });

  it("ends the narrative with an ordered process, then John's promise and real contact options", () => {
    const html = renderAt("/");
    const exhibits = html.indexOf('id="service-exhibits"');
    const process = html.indexOf('id="construction-process"');
    const closing = html.indexOf('id="owner-and-contact"');
    expect(process).toBeGreaterThan(exhibits);
    expect(closing).toBeGreaterThan(process);
    const timeline = html.slice(process, closing);
    expect(timeline).toMatch(/<ol[^>]*>/);
    expect(timeline.match(/<li\b/g)).toHaveLength(HOME.process.steps.length);
    let previous = 0;
    HOME.process.steps.forEach((step, index) => {
      const title = timeline.indexOf(escapeHtml(step.title), previous);
      expect(title).toBeGreaterThan(previous);
      expect(timeline.indexOf(escapeHtml(step.text), title)).toBeGreaterThan(title);
      expect(timeline).toContain(`>${String(index + 1).padStart(2, "0")}</span>`);
      previous = title;
    });
    const owner = html.slice(closing);
    expect(owner).toContain(escapeHtml(COMPANY.promise));
    expect(owner).toContain(`${COMPANY.owner.name}, ${COMPANY.owner.title}`);
    expect(owner).toContain(escapeHtml(ABOUT.credentials));
    expect(owner).toContain('href="/about"');
    expect(owner).toContain(`href="tel:${COMPANY.phone.tel}"`);
    expect(owner.includes(`href="mailto:${COMPANY.email.address}"`)).toBe(COMPANY.email.verified);
    expect(owner).toContain(escapeHtml(HOME.contact.heading));
    expect(owner).not.toContain("data-image-pending");
  });

  it("shows the introduction, services, process and contact sections", () => {
    const html = renderAt("/");
    for (const text of [HOME.intro, HOME.services.heading, HOME.process.heading, HOME.contact.heading]) {
      expect(html, text).toContain(escapeHtml(text));
    }
  });

  it("lists every service, the process steps and the contact details", () => {
    const html = renderAt("/");
    for (const service of SERVICES) {
      expect(html, service.name).toContain(escapeHtml(service.name));
    }
    for (const step of HOME.process.steps) {
      expect(html, step.title).toContain(escapeHtml(step.title));
    }
    expect(html).toContain(escapeHtml(COMPANY.responsePromise));
    expect(html).toContain(COMPANY.hours.display);
    expect(html).toContain("Carlisle, PA and surrounding areas");
    expect(html).not.toContain(COMPANY.serviceArea);
  });

  it("titles the page with the company name and names its public address", () => {
    expect(homeMeta()).toEqual([
      { title: "Osborn Renovations" },
      { name: "description", content: HOME.description },
      { tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/" },
      { "script:ld+json": businessJsonLd(COMPANY) },
    ]);
  });
});

describe("not-found route", () => {
  it("renders the not-found heading and a link home for unknown paths", () => {
    const html = renderAt("/does-not-exist");
    expect(html).toMatch(/<h1 class="[^"]*">Page not found<\/h1>/);
    expect(html).toContain('href="/"');
    expect(html).toContain("Go to the home page");
  });

  it("titles the page Page not found and is never indexed", () => {
    expect(notFoundMeta()).toEqual([{ title: "Page not found" }, { name: "robots", content: "noindex, nofollow" }]);
  });
});
