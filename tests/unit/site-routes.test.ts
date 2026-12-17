import { describe, expect, it } from "vitest";
import { PRIMARY_NAV, availableNavItems } from "../../app/components/navigation/nav-items.ts";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import { EXHIBITION_SERVICE_SLUGS, galleryPath, exhibitionRouteProblems } from "../../app/content/exhibition-routes.ts";
import { EXHIBITION } from "../../app/content/exhibition.ts";
import { PROJECTS, type Project, workPaths } from "../../app/content/projects.ts";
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
  };
}

function navLabels(paths: readonly string[]): string[] {
  return availableNavItems(PRIMARY_NAV, paths, { clientPortalUrl: null, phoneTel: null }).map((item) => item.label);
}

describe("PRERENDERED_PATHS", () => {
  it("lists home, every content page, the approved portfolio and collection pages and the not-found page", () => {
    expect(PRERENDERED_PATHS).toEqual(["/", ...CONTENT_PAGES.map((page) => page.path), "/work", ...workPaths(PROJECTS).slice(1), ...EXHIBITION_SERVICE_SLUGS.map(galleryPath), "/404"]);
  });

  it("follows the project list", () => {
    expect(PRERENDERED_PATHS).toEqual(prerenderedPaths(PROJECTS, EXHIBITION_SERVICE_SLUGS));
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

  it("publishes standalone gallery collections without inventing projects", () => {
    expect(prerenderedPaths([], EXHIBITION_SERVICE_SLUGS)).toEqual([
      ...WITHOUT_PROJECTS.slice(0, -1), "/work", ...EXHIBITION_SERVICE_SLUGS.map(galleryPath), "/404",
    ]);
    expect(navLabels(prerenderedPaths([], EXHIBITION_SERVICE_SLUGS))).toContain("Our Work");
    const combined = prerenderedPaths([fixture("a")], EXHIBITION_SERVICE_SLUGS);
    expect(combined.filter((path) => path === "/work")).toHaveLength(1);
    expect(combined).toContain("/work/a");
    expect(combined).toContain("/work/gallery/kitchens");
  });

  it("refuses missing, extra, or reordered gallery route slugs", () => {
    const services = EXHIBITION.map((category) => category.service);
    expect(exhibitionRouteProblems(EXHIBITION_SERVICE_SLUGS, services)).toEqual([]);
    for (const wrong of [[], ["unknown", ...services], services.slice(1), [...services].reverse()]) {
      expect(exhibitionRouteProblems(wrong, services)).not.toEqual([]);
    }
  });
});
