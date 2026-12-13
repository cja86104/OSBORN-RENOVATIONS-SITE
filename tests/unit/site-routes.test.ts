import { describe, expect, it } from "vitest";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

describe("PRERENDERED_PATHS", () => {
  it("lists exactly the Phase 1 public paths and the not-found page", () => {
    expect(PRERENDERED_PATHS).toEqual(["/", "/404"]);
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
