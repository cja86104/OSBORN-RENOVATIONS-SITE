import { afterEach, describe, expect, it, vi } from "vitest";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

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
});

describe("build mode", () => {
  it("the production build has no review page and builds into build/", async () => {
    const { routePaths, config } = await loadBuildSetup(undefined);
    expect(routePaths.filter((path) => path?.startsWith("review") === true)).toEqual([]);
    expect(config.prerender).toEqual(["/", "/services", "/about", "/privacy", "/accessibility", "/404"]);
    expect(config.prerender).toEqual([...PRERENDERED_PATHS]);
    expect(config.buildDirectory).toBe("build");
  });

  it("the review build adds the navigation, anatomy and portfolio review pages and builds into build-review/", async () => {
    const { routePaths, config } = await loadBuildSetup("1");
    expect(routePaths.filter((path) => path?.startsWith("review") === true)).toEqual(["review/navigation", "review/anatomy", "review/work"]);
    expect(config.prerender).toEqual([
      "/",
      "/services",
      "/about",
      "/privacy",
      "/accessibility",
      "/404",
      "/review/navigation",
      "/review/anatomy",
      "/review/work",
    ]);
    expect(config.buildDirectory).toBe("build-review");
  });

  it("only the exact value 1 turns the review build on", async () => {
    const { routePaths, config } = await loadBuildSetup("true");
    expect(routePaths).not.toContain("review/navigation");
    expect(config.buildDirectory).toBe("build");
  });
});
