import { describe, expect, it } from "vitest";
import { PRIMARY_NAV, availableNavItems } from "../../app/components/navigation/nav-items.ts";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import { PROJECTS, type Project } from "../../app/content/projects.ts";
import { PRERENDERED_PATHS, prerenderedPaths } from "../../app/site-routes.ts";

const WITHOUT_PROJECTS = ["/", "/services", "/about", "/privacy", "/accessibility", "/404"];

// Test-only data: describes no real job.
function fixture(slug: string): Project {
  return {
    slug,
    title: "Test project",
    summary: "Test summary.",
    services: ["bathrooms"],
    town: "Carlisle, PA",
    story: ["Test paragraph."],
    photos: [],
    comparison: null,
    release: { owner: "Test owner release", homeowner: "Test homeowner consent" },
  };
}

function navLabels(paths: readonly string[]): string[] {
  return availableNavItems(PRIMARY_NAV, paths, { clientPortalUrl: null, phoneTel: null }).map((item) => item.label);
}

describe("PRERENDERED_PATHS", () => {
  it("lists home, every content page and the not-found page", () => {
    expect(PRERENDERED_PATHS).toEqual(WITHOUT_PROJECTS);
    expect(PRERENDERED_PATHS).toEqual(["/", ...CONTENT_PAGES.map((page) => page.path), "/404"]);
  });

  it("follows the project list", () => {
    expect(PRERENDERED_PATHS).toEqual(prerenderedPaths(PROJECTS));
  });

  it("contains no duplicates", () => {
    expect(new Set(PRERENDERED_PATHS).size).toBe(PRERENDERED_PATHS.length);
  });

  it("uses absolute paths only", () => {
    for (const path of PRERENDERED_PATHS) {
      expect(path.startsWith("/")).toBe(true);
    }
  });
});

describe("portfolio publishing", () => {
  it("publishes no portfolio page while there are no projects", () => {
    expect(prerenderedPaths([])).toEqual(WITHOUT_PROJECTS);
    expect(navLabels(prerenderedPaths([]))).not.toContain("Our Work");
  });

  it("publishes the portfolio, each project page and the Our Work link once projects exist", () => {
    expect(prerenderedPaths([fixture("a"), fixture("b")])).toEqual([
      "/",
      "/services",
      "/about",
      "/privacy",
      "/accessibility",
      "/work",
      "/work/a",
      "/work/b",
      "/404",
    ]);
    expect(navLabels(prerenderedPaths([fixture("a")]))).toContain("Our Work");
  });
});
