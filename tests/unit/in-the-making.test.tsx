import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { InTheMaking } from "../../app/components/work/InTheMaking.tsx";
import { HOME } from "../../app/content/home.ts";
import type { Project } from "../../app/content/projects.ts";

// Test-only data: describes no real job.
function fixture(slug: string): Project {
  return {
    slug,
    title: `Test project ${slug}`,
    summary: `Test summary ${slug}.`,
    services: ["bathrooms"],
    town: "Carlisle, PA",
    story: ["Test paragraph."],
    photos: [],
    comparison: null,
  };
}

function render(projects: readonly Project[]): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => <InTheMaking projects={projects} /> }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("In the Making on the home page", () => {
  it("shows nothing while there are no projects", () => {
    expect(render([])).toBe("");
  });

  it("shows the three newest projects and a link to all of them", () => {
    const html = render([fixture("a"), fixture("b"), fixture("c"), fixture("d")]);
    expect(html).toContain(HOME.inTheMaking.kicker);
    expect(html).toContain(HOME.inTheMaking.heading);
    for (const slug of ["a", "b", "c"]) {
      expect(html).toContain(`href="/work/${slug}"`);
    }
    expect(html).not.toContain('href="/work/d"');
    // The chapter heading is an h2, so the cards sit under it as h3s.
    expect(html).toMatch(/<h3[^>]*>.*Test project a.*<\/h3>/s);
    expect((html.match(/<h2/g) ?? []).length).toBe(1);
    expect(html).toMatch(new RegExp(`href="/work"[^>]*>${HOME.inTheMaking.linkLabel}<`));
  });

  it("uses the approved kicker and the menu's name for the portfolio", () => {
    expect(HOME.inTheMaking.kicker).toBe("In the Making");
    expect(HOME.inTheMaking.linkLabel).toBe("See all our work");
  });
});
