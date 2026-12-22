import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ABOUT } from "../../app/content/about.ts";
import { COMPANY } from "../../app/content/company.ts";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import About, { meta } from "../../app/routes/about.tsx";

const FORBIDDEN = /licen[cs]ed|fully insured|\bBBB\b|accredit|\bbest\b|#1|award|financ|decades|hundreds|thousands|family[- ]owned/i;

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
}

function render(): string {
  const Stub = createRoutesStub([{ path: "/about", Component: About }]);
  return renderToString(<Stub initialEntries={["/about"]} />);
}

describe("about portrait", () => {
  it("has John's portrait slot, waiting for his photo", () => {
    expect(ABOUT.portrait.label).toBe("Photo of John Osborn");
    expect(ABOUT.portrait.photo).toBeNull();
    const html = render();
    expect(html).toContain('data-image-pending="Photo of John Osborn"');
    expect(html).toContain(">Image coming soon<");
  });
});

describe("about wording", () => {
  it("tells John's story from his own answers", () => {
    const story = ABOUT.story.join(" ");
    expect(story).toContain("high school");
    expect(story).toContain("Air Force");
    expect(story).toContain("jet mechanic");
    expect(story).toContain("eight years");
    expect(story).toContain("accounting");
    expect(story).toContain("shoe business");
    expect(story).toContain(String(COMPANY.since));
  });

  it("states the registration and insurance, never a licence", () => {
    expect(ABOUT.credentials).toBe(
      `Registered as a Pennsylvania Home Improvement Contractor (${COMPANY.registration}) and insured.`,
    );
  });

  it("makes no claim John has not confirmed", () => {
    for (const text of [...ABOUT.story, ABOUT.description, ABOUT.credentials, ABOUT.contactHeading]) {
      expect(text, text).not.toMatch(FORBIDDEN);
    }
  });
});

describe("about page", () => {
  it("is published as /about", () => {
    expect(CONTENT_PAGES.map((page) => page.path)).toContain("/about");
  });

  it("shows John's name and title, his story, his promise and the credentials", () => {
    const html = render();
    expect(html).toMatch(/<h1 class="[^"]*">About<\/h1>/);
    expect(html).toContain(`${COMPANY.owner.name}, ${COMPANY.owner.title}`);
    for (const paragraph of ABOUT.story) {
      expect(html).toContain(escapeHtml(paragraph));
    }
    expect(html).toContain(escapeHtml(COMPANY.promise));
    expect(html).toContain(escapeHtml(ABOUT.credentials));
  });

  it("ends with how to reach John", () => {
    const html = render();
    expect(html).toContain(escapeHtml(ABOUT.contactHeading));
    expect(html).toContain(`href="tel:${COMPANY.phone.tel}"`);
  });

  it("has its own title and description and names its public address", () => {
    expect(meta()).toEqual([
      { title: "About | Osborn Renovations" },
      { name: "description", content: ABOUT.description },
      { tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/about" },
    ]);
  });
});
