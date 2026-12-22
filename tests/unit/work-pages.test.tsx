import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ProjectPage } from "../../app/components/work/ProjectPage.tsx";
import { WorkGrid } from "../../app/components/work/WorkGrid.tsx";
import type { Photo } from "../../app/content/photos.ts";
import type { Project } from "../../app/content/projects.ts";
import WorkProject, { meta as projectMeta } from "../../app/routes/work-project.tsx";
import Work, { meta as workMeta } from "../../app/routes/work.tsx";
import WorkGallery, { meta as galleryMeta } from "../../app/routes/work-gallery.tsx";
import { EXHIBITION } from "../../app/content/exhibition.ts";
import { GALLERY } from "../../app/content/work.ts";

// Test-only data: describes no real job.
const PHOTO: Photo = { src: "/work/test/after-720.webp", width: 720, height: 480, alt: "Test after photo" };
const BEFORE: Photo = { src: "/work/test/before-720.webp", width: 720, height: 480, alt: "Test before photo" };

function fixture(slug: string, changes: Partial<Project> = {}): Project {
  return {
    slug,
    title: `Test project ${slug}`,
    summary: `Test summary ${slug}.`,
    services: ["kitchens", "plumbing"],
    town: "Mechanicsburg, PA",
    story: ["First test paragraph.", "Second test paragraph."],
    photos: [
      { label: "Test finished room", photo: PHOTO, caption: "Test caption one." },
      { label: "Test detail", photo: null, caption: "Test caption two." },
    ],
    comparison: null,
    ...changes,
  };
}

function render(element: React.ReactElement, path = "/"): string {
  const Stub = createRoutesStub([{ path, Component: () => element }]);
  return renderToString(<Stub initialEntries={[path]} />);
}

describe("portfolio grid", () => {
  it("shows each project's title, town, summary and link", () => {
    const html = render(<WorkGrid headingLevel={2} projects={[fixture("a"), fixture("b")]} />);
    for (const slug of ["a", "b"]) {
      expect(html).toContain(`Test project ${slug}`);
      expect(html).toContain(`Test summary ${slug}.`);
      expect(html).toContain(`href="/work/${slug}"`);
    }
    expect(html).toContain("Mechanicsburg, PA");
  });

  it("titles cards at the level it is given: h2 on the portfolio page, h3 under a chapter heading", () => {
    expect(render(<WorkGrid projects={[fixture("a")]} headingLevel={2} />)).toMatch(/<h2[^>]*>.*Test project a.*<\/h2>/s);
    const nested = render(<WorkGrid projects={[fixture("a")]} headingLevel={3} />);
    expect(nested).toMatch(/<h3[^>]*>.*Test project a.*<\/h3>/s);
    expect(nested).not.toContain("<h2");
  });

  it("links each card to its project page, or wherever it is told to", () => {
    expect(render(<WorkGrid projects={[fixture("a")]} headingLevel={2} />)).toContain('href="/work/a"');
    const elsewhere = render(<WorkGrid projects={[fixture("a")]} headingLevel={2} hrefFor={() => "#project-page"} />);
    expect(elsewhere).toContain('href="/#project-page"');
    expect(elsewhere).not.toContain('href="/work/a"');
  });

  it("shows the first photo, or Image coming soon when the project has none yet", () => {
    expect(render(<WorkGrid headingLevel={2} projects={[fixture("a")]} />)).toContain('src="/work/test/after-720.webp"');
    const waiting = render(<WorkGrid headingLevel={2} projects={[fixture("a", { photos: [] })]} />);
    expect(waiting).toContain(">Image coming soon<");
    expect(waiting).toContain('data-image-pending="Test project a"');
  });
});

describe("project page", () => {
  it("shows the title, town, services by name with links, and the whole story", () => {
    const html = render(<ProjectPage project={fixture("a")} />);
    expect(html).toMatch(/<h1[^>]*>.*Test project a.*<\/h1>/s);
    expect(html).toContain("Mechanicsburg, PA");
    expect(html).toMatch(/href="\/services#kitchens"[^>]*>Kitchen remodels</);
    expect(html).toMatch(/href="\/services#plumbing"[^>]*>Plumbing</);
    expect(html).toContain("First test paragraph.");
    expect(html).toContain("Second test paragraph.");
  });

  it("shows every photo with its caption, and Image coming soon for one not supplied yet (Review Focus 1)", () => {
    const html = render(<ProjectPage project={fixture("a")} />);
    expect(html).toContain('alt="Test after photo"');
    expect(html).toContain("Test caption one.");
    expect(html).toContain("Test caption two.");
    expect(html).toContain('data-image-pending="Test detail"');
  });

  it("shows the before/after slider when the project has a real pair", () => {
    const html = render(<ProjectPage project={fixture("a", { comparison: { before: BEFORE, after: PHOTO, caption: "Test pair." } })} />);
    expect(html).toContain('role="slider"');
    expect(html).toContain('alt="Test before photo"');
    expect(html).toContain("Test pair.");
  });

  it("shows no comparison without a real pair (Review Focus 2)", () => {
    const html = render(<ProjectPage project={fixture("a")} />);
    expect(html).not.toContain('role="slider"');
    expect(html).not.toContain(BEFORE.src);
  });
});

describe("portfolio routes", () => {
  it("give the portfolio its own title, description and public address", () => {
    const tags = workMeta();
    expect(tags).toContainEqual({ title: "Our Work | Osborn Renovations" });
    expect(tags).toContainEqual({ tagName: "link", rel: "canonical", href: "https://www.johnosbornrenovations.com/work" });
    expect(tags.some((tag) => "name" in tag && tag.name === "description")).toBe(true);
  });

  it("render the portfolio page with its heading", () => {
    const Stub = createRoutesStub([{ path: "/work", Component: Work }]);
    expect(renderToString(<Stub initialEntries={["/work"]} />)).toMatch(/<h1[^>]*>Our Work<\/h1>/);
  });

  it("renders only the explicit feature and full-photo links for each native collection route", () => {
    for (const category of EXHIBITION) {
      const path = "/work/gallery/" + category.slug;
      const html = render(<WorkGallery />, path);
      const featured = category.photos.find((photo) => photo.id === category.featuredPhotoId);
      const name = category.name;
      if (featured === undefined) throw new Error("Missing released collection");
      expect(html).toContain('data-displayed-photo="' + featured.id + '"');
      if (category.service !== null) expect(html).toContain('href="/services#' + category.service + '"');
      expect(html).toContain('href="' + featured.large.src + '"');
      expect(html).toContain(featured.caption);
      expect(galleryMeta({ location: { pathname: path } })).toContainEqual({ title: name + " | Our Work | Osborn Renovations" });
      // The strip lists every photo, the featured one included; no full-size file is shown inline
      // (a photo from a small original has one file, which is both its display and its full photo).
      // A collection of one photo has no strip: the photo is the feature.
      if (category.photos.length === 1) {
        expect(html).not.toContain(GALLERY.moreViews);
        continue;
      }
      for (const photo of category.photos) {
        expect(html).toContain('src="' + photo.thumbnail.src + '"');
        expect(html).toContain('href="' + photo.large.src + '"');
        if (photo.large.src !== photo.photo.src) expect(html).not.toContain('src="' + photo.large.src + '"');
      }
    }
    expect(render(<WorkGallery />, "/work/gallery/unknown")).toContain("Page not found");
    expect(galleryMeta({ location: { pathname: "/work/gallery/unknown" } })).toContainEqual({ title: "Page not found" });
  });

  it("show the not-found page for an unknown project", () => {
    const Stub = createRoutesStub([{ path: "/work/:slug", Component: WorkProject }]);
    expect(renderToString(<Stub initialEntries={["/work/no-such-project"]} />)).toContain("Page not found");
    expect(projectMeta({ location: { pathname: "/work/no-such-project" } })).toContainEqual({ title: "Page not found" });
  });
});
