import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { PhotoExhibition } from "../../app/components/work/PhotoExhibition.tsx";
import { EXHIBITION, exhibitionCategory, type ExhibitionCategory } from "../../app/content/exhibition.ts";
import { GALLERY, galleryPosition } from "../../app/content/work.ts";

function renderCollection(slug: string, change: Partial<ExhibitionCategory> = {}): string {
  const found = exhibitionCategory(slug);
  if (found === undefined) throw new Error("collection missing: " + slug);
  const category = { ...found, ...change };
  const path = "/work/gallery/" + slug;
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
      // No aria-label: the link's name keeps its photo description, title and caption, plus its position.
      expect(link).not.toContain("aria-label=");
    });
    const html = renderCollection("bathrooms");
    category.photos.forEach((photo, index) => {
      expect(html).toContain(">, " + galleryPosition(index + 1, category.photos.length) + "</span>");
    });
  });

  it("marks only the featured photo as current in the strip and on the mount", () => {
    const html = renderCollection("bathrooms");
    const current = stripLinks(html).filter((link) => link.includes('aria-current="true"'));
    expect(current).toHaveLength(1);
    expect(current[0]).toContain('data-photo-id="freestanding-tub"');
    expect(html).toContain('data-displayed-photo="freestanding-tub"');
  });

  it("heads a collection with its own name and links its service only when it has one", () => {
    const linked = renderCollection("bathrooms");
    expect(linked).toMatch(/<h1[^>]*>Bathrooms<\/h1>/);
    expect(linked).toContain('href="/services#bathrooms"');
    const unlinked = renderCollection("bathrooms", { name: "Other work", service: null });
    expect(unlinked).toMatch(/<h1[^>]*>Other work<\/h1>/);
    expect(unlinked).not.toContain("/services#");
    expect(unlinked).not.toContain(">" + GALLERY.exploreService);
  });

  it("frames every photo of a mixed collection in the same shape, from the first render", () => {
    // Basements and Other work each lead with a landscape photo but also hold a portrait one.
    expect(renderCollection("basements")).toMatch(/data-orientation="portrait"/);
    expect(renderCollection("other-work")).toMatch(/data-orientation="portrait"/);
    const landscapes = exhibitionCategory("other-work")?.photos.filter((entry) => entry.photo.width > entry.photo.height) ?? [];
    expect(landscapes.length).toBeGreaterThan(0);
    expect(renderCollection("other-work", { photos: landscapes })).toMatch(/data-orientation="landscape"/);
  });

  it("shows the open-in-place arrow on strip titles before the script runs, as they open the photograph", () => {
    expect(renderCollection("bathrooms")).toMatch(/<span aria-hidden="true">↗<\/span><\/span>/);
  });

  it("leaves Previous, Next and the count out of the prerendered page, with an empty polite status", () => {
    const html = renderCollection("bathrooms");
    expect(html).not.toContain(">" + GALLERY.previous + "<");
    expect(html).not.toContain(">" + GALLERY.next + "<");
    expect(html).not.toContain("data-viewer-controls");
    // The count between Previous and Next (strip links carry their own hidden position instead).
    expect(html).not.toMatch(/<p [^>]*>Photo 1 of 5<\/p>/);
    expect(html).toMatch(/<p [^>]*role="status"[^>]*><\/p>/);
    expect(html).toContain(">" + GALLERY.moreViews + "<");
  });
});
