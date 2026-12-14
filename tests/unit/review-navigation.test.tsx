import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { FOOTER_LEGAL_NAV, PRIMARY_NAV } from "../../app/components/navigation/nav-items.ts";
import { showsSiteShell } from "../../app/components/navigation/site-shell.ts";
import buttonStyles from "../../app/components/ui/ButtonLink.module.css";
import type { Material } from "../../app/components/ui/Surface.tsx";
import ReviewNavigation, { handle, meta } from "../../app/routes/review-navigation.tsx";

function renderReviewPage(): string {
  const Stub = createRoutesStub([{ path: "/review/navigation", Component: ReviewNavigation }]);
  return renderToString(<Stub initialEntries={["/review/navigation"]} />);
}

function anchorFor(label: string): string {
  return `review-${label.toLowerCase().replaceAll(" ", "-")}`;
}

function sectionFor(html: string, material: string): string {
  const match = new RegExp(`<section class="material-${material}[^"]*"[\\s\\S]*?</section>`).exec(html);
  if (match === null) {
    throw new Error(`No ${material} section rendered.`);
  }
  return match[0];
}

describe("navigation review page", () => {
  it("draws its own header and footer and is never indexed", () => {
    expect(showsSiteShell(handle)).toBe(false);
    expect(meta()).toEqual([{ title: "Navigation review" }, { name: "robots", content: "noindex, nofollow" }]);
  });

  it("points every header and footer item at an anchor that exists on the page", () => {
    const html = renderReviewPage();
    for (const { label } of [...PRIMARY_NAV, ...FOOTER_LEGAL_NAV]) {
      const anchor = anchorFor(label);
      expect(html, `${label} link`).toMatch(new RegExp(`href="[^"]*#${anchor}"`));
      expect(html.split(`id="${anchor}"`).length - 1, `${label} anchor`).toBe(1);
    }
  });

  it("shows each material once, with a heading naming it and a button in the matching tone", () => {
    const html = renderReviewPage();
    const tones: readonly (readonly [Material, "onDark" | "onLight"])[] = [
      ["granite", "onDark"],
      ["steel", "onDark"],
      ["concrete", "onLight"],
      ["paper", "onLight"],
      ["graphite", "onDark"],
    ];
    for (const [material, tone] of tones) {
      expect(html.split(`<section class="material-${material}`).length - 1, material).toBe(1);
      const section = sectionFor(html, material);
      expect(section).toMatch(new RegExp(`<h2 class="[^"]*">${material}</h2>`, "i"));
      expect(section).toContain(buttonStyles[tone]);
    }
  });
});
