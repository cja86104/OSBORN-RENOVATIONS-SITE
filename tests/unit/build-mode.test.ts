import { afterEach, describe, expect, it, vi } from "vitest";
import type { Project } from "../../app/content/projects.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

// Test-only data: describes no real job.
const VALID: Project = {
  slug: "a",
  title: "Test project",
  summary: "Test summary.",
  services: ["bathrooms"],
  town: "Carlisle, PA",
  story: ["Test paragraph."],
  photos: [],
  comparison: null,
};

/** Replaces the project list and its release records for the next fresh load. */
function useProjects(projects: readonly Project[], releases: Record<string, { owner: string; homeowner: string }>): void {
  vi.doMock("../../app/content/projects.ts", async (original) => ({
    ...(await original<typeof import("../../app/content/projects.ts")>()),
    PROJECTS: projects,
  }));
  vi.doMock("../../app/content/project-releases.ts", () => ({ PROJECT_RELEASES: releases }));
}

/** Loads the route table and build config fresh, as a build started with this environment would. */
async function loadBuildSetup(reviewFlag: string | undefined) {
  vi.resetModules();
  vi.stubEnv("OSBORN_REVIEW_BUILD", reviewFlag);
  const routes = (await import("../../app/routes.ts")).default;
  const config = (await import("../../react-router.config.ts")).default;
  return { routePaths: routes.map((route) => route.path), config };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.doUnmock("../../app/content/projects.ts");
  vi.doUnmock("../../app/content/project-releases.ts");
});

describe("build mode", () => {
  it("the production build has no review page and builds into build/", async () => {
    const { routePaths, config } = await loadBuildSetup(undefined);
    expect(routePaths.filter((path) => path?.startsWith("review") === true)).toEqual([]);
    expect(config.prerender).toEqual([...PRERENDERED_PATHS]);
    expect(config.buildDirectory).toBe("build");
  });

  it("the review build adds the navigation, anatomy, portfolio and Detail Room review pages and builds into build-review/", async () => {
    const { routePaths, config } = await loadBuildSetup("1");
    expect(routePaths.filter((path) => path?.startsWith("review") === true)).toEqual(["review/navigation", "review/anatomy", "review/work", "review/detail-room"]);
    expect(config.prerender).toEqual([...PRERENDERED_PATHS, "/review/navigation", "/review/anatomy", "/review/work", "/review/detail-room"]);
    expect(config.buildDirectory).toBe("build-review");
  });

  it("refuses to build a project list that cannot be published", async () => {
    useProjects([{ ...VALID, town: "12 Main St, Carlisle, PA" }, VALID], { a: { owner: "John Osborn, 2027-01-05", homeowner: "" } });
    await expect(loadBuildSetup(undefined)).rejects.toThrow(/Project list cannot be published/);
  });

  it("gives each published project its own route, so an unknown project address is the site's 404", async () => {
    useProjects([VALID, { ...VALID, slug: "b" }], {
      a: { owner: "REL-2027-001", homeowner: "REL-2027-002" },
      b: { owner: "REL-2027-003", homeowner: "REL-2027-004" },
    });
    const { routePaths, config } = await loadBuildSetup(undefined);
    // The released gallery collections keep their own exact routes beside the project pages.
    expect(routePaths.filter((path) => path?.startsWith("work") === true)).toEqual([
      "work",
      "work/gallery/kitchens",
      "work/gallery/bathrooms",
      "work/gallery/basements",
      "work/gallery/other-work",
      "work/a",
      "work/b",
    ]);
    expect(config.prerender).toEqual([
      "/",
      "/services",
      "/about",
      "/privacy",
      "/accessibility",
      "/work",
      "/work/a",
      "/work/b",
      "/work/gallery/kitchens",
      "/work/gallery/bathrooms",
      "/work/gallery/basements",
      "/work/gallery/other-work",
      "/404",
    ]);
  });

  it("only the exact value 1 turns the review build on", async () => {
    const { routePaths, config } = await loadBuildSetup("true");
    expect(routePaths).not.toContain("review/navigation");
    expect(config.buildDirectory).toBe("build");
  });
});
