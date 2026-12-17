import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { EXHIBITION, exhibitionCategory } from "../../app/content/exhibition.ts";
import { EXHIBITION_RELEASES } from "../../config/exhibition-releases.ts";
import { PROJECTS } from "../../app/content/projects.ts";
import { WORK_PAGE } from "../../app/content/work.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

describe("P2 exhibition catalog", () => {
  it("uses four ordered, nonempty collections with explicit leads", () => {
    expect(EXHIBITION.map((category) => category.slug)).toEqual(["kitchens", "bathrooms", "basements", "other-work"]);
    expect(EXHIBITION.map((category) => category.name)).toEqual(["Kitchens", "Bathrooms", "Basements", "Other work"]);
    expect(EXHIBITION.map((category) => category.service)).toEqual(["kitchens", "bathrooms", "basements", null]);
    expect(EXHIBITION.map((category) => category.photos.length)).toEqual([43, 33, 25, 1]);
    expect(EXHIBITION.map((category) => category.featuredPhotoId)).toEqual(["blue-island", "freestanding-tub", "daylight-and-stairs", "living-area"]);
    for (const category of EXHIBITION) {
      expect(category.photos.some((photo) => photo.id === category.featuredPhotoId), category.slug).toBe(true);
    }
    const ids = EXHIBITION.flatMap((category) => category.photos.map((photo) => photo.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(exhibitionCategory("bathrooms")?.photos[0]?.id).toBe("freestanding-tub");
    expect(exhibitionCategory("unknown-service")).toBeUndefined();
    expect(exhibitionCategory("Kitchens")).toBeUndefined();
    // The /work description names the published collections: withdrawing or adding one means updating both.
    expect(WORK_PAGE.galleryDescription).toBe(
      "Explore real kitchen, bathroom, basement and other renovation photography from Osborn Renovations.",
    );
  });

  it("activates only the approved gallery paths, without inventing projects", () => {
    expect(PROJECTS).toEqual([]);
    expect(PRERENDERED_PATHS.filter((path) => path.startsWith("/work"))).toEqual([
      "/work", "/work/gallery/kitchens", "/work/gallery/bathrooms", "/work/gallery/basements", "/work/gallery/other-work",
    ]);
  });

  it("keeps release records and staged paths out of browser modules", () => {
    const authorizations = Object.values(EXHIBITION_RELEASES).map((release) => release.authorization);
    expect(authorizations.length).toBeGreaterThan(0);
    const files = readdirSync("app", { recursive: true, withFileTypes: true });
    for (const entry of files) {
      if (!entry.isFile() || !/\.tsx?$/.test(entry.name)) continue;
      const path = join(entry.parentPath, entry.name);
      const source = readFileSync(path, "utf8");
      expect(source, path).not.toMatch(/exhibition-releases|exhibition-ready/);
      for (const authorization of authorizations) expect(source, path).not.toContain(authorization);
      if (!["exhibition.ts", "work.tsx", "work-gallery.tsx", "PhotoExhibition.tsx", "GalleryWall.tsx", "filmstrip.ts", "engine.ts"].includes(entry.name)) {
        expect(source, path).not.toMatch(/(?:content\/exhibition|from ["']\.\/exhibition)\.ts/);
      }
    }
  });
});
