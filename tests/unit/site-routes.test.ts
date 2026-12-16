import { describe, expect, it } from "vitest";
import { CONTENT_PAGES } from "../../app/content/pages.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

describe("PRERENDERED_PATHS", () => {
  it("lists home, every content page and the not-found page", () => {
    expect(PRERENDERED_PATHS).toEqual(["/", "/services", "/about", "/privacy", "/accessibility", "/404"]);
    expect(PRERENDERED_PATHS).toEqual(["/", ...CONTENT_PAGES.map((page) => page.path), "/404"]);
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
