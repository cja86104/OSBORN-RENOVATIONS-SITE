import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { EXHIBITION, exhibitionCategory } from "../../app/content/exhibition.ts";
import { PROJECTS } from "../../app/content/projects.ts";
import { WORK_PAGE } from "../../app/content/work.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

describe("P2 exhibition catalog", () => {
  it("uses three ordered, nonempty service collections with explicit leads", () => {
    expect(EXHIBITION.map((category) => category.service)).toEqual(["kitchens", "bathrooms", "basements"]);
    expect(EXHIBITION.map((category) => category.photos.length)).toEqual([4, 5, 4]);
    expect(EXHIBITION.map((category) => category.featuredPhotoId)).toEqual(["blue-island", "freestanding-tub", "daylight-and-stairs"]);
    expect(exhibitionCategory("bathrooms")?.photos[0]?.id).toBe("freestanding-tub");
    expect(exhibitionCategory("unknown-service")).toBeUndefined();
    expect(exhibitionCategory("Kitchens")).toBeUndefined();
    // The /work description names the published collections: withdrawing or adding one means updating both.
    expect(WORK_PAGE.galleryDescription).toBe(
      "Explore real kitchen, bathroom and basement renovation photography from Osborn Renovations.",
    );
  });

  it("activates only the approved gallery paths, without inventing projects", () => {
    expect(PROJECTS).toEqual([]);
    expect(PRERENDERED_PATHS.filter((path) => path.startsWith("/work"))).toEqual([
      "/work", "/work/gallery/kitchens", "/work/gallery/bathrooms", "/work/gallery/basements",
    ]);
  });

  it("keeps release records and staged paths out of browser modules", () => {
    const files = readdirSync("app", { recursive: true, withFileTypes: true });
    for (const entry of files) {
      if (!entry.isFile() || !/\.tsx?$/.test(entry.name)) continue;
      const path = join(entry.parentPath, entry.name);
      const source = readFileSync(path, "utf8");
      expect(source, path).not.toMatch(/exhibition-releases|exhibition-ready|REL-2026-0(?:0[4-9]|1[0-6])/);
      if (!["exhibition.ts", "work.tsx", "work-gallery.tsx", "PhotoExhibition.tsx", "filmstrip.ts"].includes(entry.name)) {
        expect(source, path).not.toMatch(/(?:content\/exhibition|from ["']\.\/exhibition)\.ts/);
      }
    }
  });
});
