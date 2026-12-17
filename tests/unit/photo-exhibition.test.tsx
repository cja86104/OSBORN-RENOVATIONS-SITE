import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { PhotoExhibition } from "../../app/components/work/PhotoExhibition.tsx";
import { EXHIBITION, exhibitionCategory } from "../../app/content/exhibition.ts";
import { GALLERY, galleryPosition } from "../../app/content/work.ts";

function renderCollection(service: string): string {
  const category = exhibitionCategory(service);
  if (category === undefined) throw new Error("collection missing: " + service);
  const path = "/work/gallery/" + service;
  const Stub = createRoutesStub([{ path, Component: () => <PhotoExhibition category={category} categories={EXHIBITION} indexPage={false} /> }]);
  return renderToString(<Stub initialEntries={[path]} />);
}

/** The opening tag of every strip link, in document order. */
function stripLinks(html: string): string[] {
  return [...html.matchAll(/<a [^>]*data-photo-id="[^"]+"[^>]*>/g)].map((match) => match[0]);
}

describe("prerendered photo strip", () => {
  it("lists every photo of the collection in curated order, each a native link to its full photograph", () => {
    const category = exhibitionCategory("bathrooms");
    if (category === undefined) throw new Error("bathrooms missing");
    const links = stripLinks(renderCollection("bathrooms"));
    expect(links).toHaveLength(category.photos.length);
    category.photos.forEach((photo, index) => {
      const link = links[index] ?? "";
      expect(link).toContain('data-photo-id="' + photo.id + '"');
      expect(link).toContain('href="' + photo.large.src + '"');
      expect(link).toContain('aria-label="' + photo.label + ", " + galleryPosition(index + 1, category.photos.length) + '"');
    });
  });

  it("marks only the featured photo as current in the strip and on the mount", () => {
    const html = renderCollection("bathrooms");
    const current = stripLinks(html).filter((link) => link.includes('aria-current="true"'));
    expect(current).toHaveLength(1);
    expect(current[0]).toContain('data-photo-id="freestanding-tub"');
    expect(html).toContain('data-displayed-photo="freestanding-tub"');
  });

  it("leaves Previous, Next and the count out of the prerendered page, with an empty polite status", () => {
    const html = renderCollection("bathrooms");
    expect(html).not.toContain(">" + GALLERY.previous + "<");
    expect(html).not.toContain(">" + GALLERY.next + "<");
    expect(html).not.toContain("data-viewer-controls");
    expect(html).not.toContain("Photo 1 of 5<");
    expect(html).toMatch(/<p [^>]*role="status"[^>]*><\/p>/);
    expect(html).toContain(">" + GALLERY.moreViews + "<");
  });
});
