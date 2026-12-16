import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { blueprintLines } from "../../app/anatomy/house/blueprint.ts";
import { HOUSE, absoluteOpenings } from "../../app/anatomy/house/dimensions.ts";
import { AnatomySection } from "../../app/components/anatomy/AnatomySection.tsx";
import { ANATOMY, BEATS, TRADE_LEGEND } from "../../app/content/anatomy.ts";
import { SERVICES } from "../../app/content/services.ts";

function escapeHtml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
}

function render(): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => <AnatomySection /> }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("anatomy section", () => {
  it("shows every stage's number, title and words", () => {
    const html = render();
    expect(html).toContain(escapeHtml(ANATOMY.heading));
    for (const beat of BEATS) {
      expect(html, beat.id).toContain(`>${beat.number}<`);
      expect(html, beat.id).toMatch(new RegExp(`<h3[^>]*>${escapeHtml(beat.title)}</h3>`));
      expect(html, beat.id).toContain(escapeHtml(beat.text));
      for (const detail of beat.details) {
        expect(html, beat.id).toContain(`<dt>${escapeHtml(detail.label)}</dt>`);
        expect(html, beat.id).toContain(`<dd>${escapeHtml(detail.text)}</dd>`);
      }
    }
  });

  it("links each stage to its services by name", () => {
    const html = render();
    for (const beat of BEATS) {
      for (const slug of beat.services) {
        const service = SERVICES.find((candidate) => candidate.slug === slug);
        expect(html, slug).toMatch(new RegExp(`<a[^>]*href="/services#${slug}"[^>]*>${escapeHtml(service?.name ?? "")}</a>`));
      }
    }
  });

  it("has six stage buttons, hidden until the page's script is running", () => {
    const buttons = [...render().matchAll(/<button[^>]*>([^<]*)<\/button>/g)];
    expect(buttons.map((match) => match[1])).toEqual(BEATS.slice(1).map((beat) => escapeHtml(beat.chip ?? "")));
    for (const [tag] of buttons) {
      expect(tag).toContain('type="button"');
      expect(tag).toContain("hidden");
    }
  });

  it("hides the Build stages navigation itself until the page's script is running", () => {
    const nav = /<nav[^>]*>/.exec(render())?.[0] ?? "";
    expect(nav).toContain('aria-label="Build stages"');
    expect(nav).toMatch(/\shidden(=""|\s|>)/);
  });

  it("has a polite status line for announcing the chosen stage, empty at first", () => {
    expect(render()).toMatch(/<p[^>]*role="status"[^>]*><\/p>/);
  });

  it("shows the four trade colours beside their names in the Systems stage", () => {
    const html = render();
    expect(TRADE_LEGEND.map((entry) => entry.token)).toEqual(["--trade-hot", "--trade-cold", "--trade-power", "--trade-air"]);
    for (const entry of TRADE_LEGEND) {
      expect(html, entry.label).toMatch(new RegExp(`var\\(${entry.token}\\)[^<]*"[^>]*></span>${escapeHtml(entry.label)}`));
    }
  });

  it("always says the house is an illustration, and starts with the blueprint drawing", () => {
    const html = render();
    expect(html).toContain(ANATOMY.caption);
    expect(html).toContain('data-anatomy="stills"');
    expect(html).toMatch(/<svg[^>]*role="img"[^>]*aria-label="Blueprint of the house"/);
    expect(html).not.toContain("<canvas");
  });
});

describe("the house blueprint", () => {
  const lines = blueprintLines();
  const inside = ([x, y, z]: readonly [number, number, number]): boolean =>
    x >= HOUSE.x0 - 0.5 && x <= HOUSE.x1 + 0.5 && y >= 0 && y <= HOUSE.ridge + 0.2 && z >= HOUSE.z0 - 0.5 && z <= HOUSE.z1 + 2.1;

  it("stays inside the house, its roof overhang and the porch", () => {
    expect(lines.length).toBeGreaterThan(40);
    for (const [a, b] of lines) {
      expect(inside(a), a.join()).toBe(true);
      expect(inside(b), b.join()).toBe(true);
    }
  });

  it("draws every window and door outline", () => {
    const openings = absoluteOpenings();
    // Front 3 + 3, back 2 + 2, each side 1 + 1.
    expect(openings.length).toBe(14);
    expect(lines.length).toBeGreaterThanOrEqual(openings.length * 4 + 12);
  });
});
