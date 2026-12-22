import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ACCESSIBILITY } from "../../app/content/accessibility.ts";
import { COMPANY, type CompanyFacts } from "../../app/content/company.ts";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import { PRIVACY } from "../../app/content/privacy.ts";
import type { TextPageCopy } from "../../app/content/text-page.ts";
import { TextPage } from "../../app/components/content/TextPage.tsx";
import Accessibility, { meta as accessibilityMeta } from "../../app/routes/accessibility.tsx";
import Privacy, { meta as privacyMeta } from "../../app/routes/privacy.tsx";

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
}

function render(path: string, Component: () => ReactNode): string {
  const Stub = createRoutesStub([{ path, Component }]);
  return renderToString(<Stub initialEntries={[path]} />);
}

function allText(copy: TextPageCopy): string {
  return [
    copy.title,
    copy.description,
    ...copy.sections.flatMap((section) => [section.heading, ...section.body]),
    copy.contact.heading,
    copy.contact.intro,
  ].join(" ");
}

describe("privacy wording", () => {
  it("says the site collects nothing itself, names the host and the contact", () => {
    const text = allText(PRIVACY);
    expect(text).toContain("no forms");
    expect(text).toContain("no analytics");
    expect(text).toContain("cookies");
    expect(text).toContain("Vercel");
    expect(text).toContain(COMPANY.owner.name);
  });

  it("makes no promise John has not given", () => {
    expect(allText(PRIVACY)).not.toMatch(/never share|do not share|don't share|only use|sell|guarantee|compliant|GDPR|CCPA/i);
  });
});

describe("accessibility wording", () => {
  it("states aims and how to report a problem, with no conformance claim", () => {
    const text = allText(ACCESSIBILITY);
    expect(text).toContain("keyboard");
    expect(text).toContain("screen readers");
    expect(text).toContain("reduced-motion");
    expect(text).toContain("not been formally audited");
    expect(text).not.toMatch(/conform|compliant|certified|guarantee|fully accessible|WCAG/i);
  });
});

describe("privacy and accessibility pages", () => {
  it("are both published", () => {
    expect(CONTENT_PAGES.map((page) => page.path)).toEqual(
      expect.arrayContaining(["/privacy", "/accessibility"]),
    );
  });

  const PAGES: readonly { name: string; copy: TextPageCopy; Component: () => ReactNode; path: string }[] = [
    { name: "privacy", copy: PRIVACY, Component: Privacy, path: "/privacy" },
    { name: "accessibility", copy: ACCESSIBILITY, Component: Accessibility, path: "/accessibility" },
  ];
  for (const { name, copy, Component, path } of PAGES) {
    it(`${name}: shows every section, the update date and the phone contact`, () => {
      const html = render(path, Component);
      expect(html).toMatch(new RegExp(`<h1 class="[^"]*">${copy.title}</h1>`));
      for (const section of copy.sections) {
        expect(html).toContain(`>${escapeHtml(section.heading)}</h2>`);
        for (const paragraph of section.body) {
          expect(html).toContain(escapeHtml(paragraph));
        }
      }
      expect(html).toContain("Last updated 15 December 2026");
      expect(html).toContain(`href="tel:${COMPANY.phone.tel}"`);
    });
  }

  it("lists the email for contact only while the mailbox is confirmed", () => {
    const unverified: CompanyFacts = { ...COMPANY, email: { address: COMPANY.email.address, verified: false } };
    expect(render("/privacy", Privacy)).toContain('href="mailto:john@johnosbornrenovations.com"');
    expect(render("/privacy", () => <TextPage copy={PRIVACY} company={unverified} />)).not.toContain(
      "johnosbornrenovations.com",
    );
  });

  it("have their own titles and descriptions and name their public addresses", () => {
    expect(privacyMeta()).toEqual([
      { title: "Privacy | Osborn Renovations" },
      { name: "description", content: PRIVACY.description },
      { tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/privacy" },
    ]);
    expect(accessibilityMeta()).toEqual([
      { title: "Accessibility | Osborn Renovations" },
      { name: "description", content: ACCESSIBILITY.description },
      { tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/accessibility" },
    ]);
  });
});
