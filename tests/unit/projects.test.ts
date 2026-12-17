import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { PROJECT_RELEASES } from "../../app/content/project-releases.ts";
import {
  PROJECTS,
  type Project,
  type ProjectRelease,
  assertPublishable,
  checkProjects,
  cardPhoto,
  workPaths,
} from "../../app/content/projects.ts";
import { SERVICES } from "../../app/content/services.ts";

const SERVICE_SLUGS = SERVICES.map((service) => service.slug);
const RELEASE: ProjectRelease = { owner: "REL-2027-001", homeowner: "REL-2027-002" };

/** Release references for each fixture slug (test-only IDs). */
function releasesFor(...slugs: string[]): Record<string, ProjectRelease> {
  return Object.fromEntries(slugs.map((slug) => [slug, RELEASE]));
}

// Test-only data: describes no real job.
function fixture(slug: string, changes: Partial<Project> = {}): Project {
  return {
    slug,
    title: "Test project",
    summary: "Test summary.",
    services: ["bathrooms"],
    town: "Carlisle, PA",
    story: ["Test paragraph."],
    photos: [{ label: "After", photo: null, caption: "Test caption." }],
    comparison: null,
    ...changes,
  };
}

describe("project checks", () => {
  it("passes a complete project", () => {
    expect(checkProjects([fixture("a")], SERVICE_SLUGS, releasesFor("a"))).toEqual([]);
  });

  it("passes the real project list", () => {
    expect(checkProjects(PROJECTS, SERVICE_SLUGS, PROJECT_RELEASES)).toEqual([]);
  });

  it("rejects a duplicate slug", () => {
    expect(checkProjects([fixture("a"), fixture("a")], SERVICE_SLUGS, releasesFor("a")).join(" ")).toContain("a: duplicate slug");
  });

  it("rejects a slug that is not lower-case words joined by hyphens", () => {
    for (const slug of ["Kitchen", "kitchen remodel", "kitchen--remodel", "-kitchen", ""]) {
      expect(checkProjects([fixture(slug)], SERVICE_SLUGS, releasesFor(slug)), slug).not.toEqual([]);
    }
  });

  it("reserves the gallery segment for the approved exhibition route contract", () => {
    expect(checkProjects([fixture("gallery")], SERVICE_SLUGS, releasesFor("gallery"))).toContain(
      "gallery: gallery is reserved for the photographic exhibition",
    );
  });

  it("rejects an unknown service", () => {
    expect(checkProjects([fixture("a", { services: ["roofing-and-more"] })], SERVICE_SLUGS, releasesFor("a")).join(" ")).toContain(
      "a: unknown service roofing-and-more",
    );
  });

  it("rejects a project with no service", () => {
    expect(checkProjects([fixture("a", { services: [] })], SERVICE_SLUGS, releasesFor("a"))).not.toEqual([]);
  });

  it("accepts only a town and PA, never a street address", () => {
    for (const town of ["Carlisle, PA", "Mechanicsburg, PA", "Camp Hill, PA", "New Cumberland, PA"]) {
      expect(checkProjects([fixture("a", { town })], SERVICE_SLUGS, releasesFor("a")), town).toEqual([]);
    }
    for (const town of ["12 Main St, Carlisle, PA", "Carlisle", "Carlisle, Pennsylvania", "Carlisle, PA 17013", ""]) {
      expect(checkProjects([fixture("a", { town })], SERVICE_SLUGS, releasesFor("a")), town).not.toEqual([]);
    }
  });

  it("rejects empty words", () => {
    for (const changes of [{ title: " " }, { summary: "" }, { story: [] }, { story: ["Fine.", " "] }]) {
      expect(checkProjects([fixture("a", changes)], SERVICE_SLUGS, releasesFor("a")), JSON.stringify(changes)).not.toEqual([]);
    }
  });

  it("rejects two photos with the same label on one project", () => {
    const photos = [
      { label: "After", photo: null, caption: "One." },
      { label: "After", photo: null, caption: "Two." },
    ];
    expect(checkProjects([fixture("a", { photos })], SERVICE_SLUGS, releasesFor("a")).join(" ")).toContain('a: two photos labelled "After"');
  });

  it("rejects a photo without alt text or a caption", () => {
    const photo = { src: "/work/a/after-720.webp", width: 720, height: 480, alt: "" };
    expect(checkProjects([fixture("a", { photos: [{ label: "After", photo, caption: "Caption." }] })], SERVICE_SLUGS, releasesFor("a"))).not.toEqual([]);
    expect(checkProjects([fixture("a", { photos: [{ label: "After", photo: null, caption: "" }] })], SERVICE_SLUGS, releasesFor("a"))).not.toEqual([]);
  });

  it("rejects a comparison photo without alt text, or a comparison without a caption", () => {
    const good = { src: "/work/a/before-720.webp", width: 720, height: 480, alt: "Before" };
    const noAlt = { ...good, alt: "" };
    expect(checkProjects([fixture("a", { comparison: { before: good, after: good, caption: "Caption." } })], SERVICE_SLUGS, releasesFor("a"))).toEqual([]);
    expect(checkProjects([fixture("a", { comparison: { before: noAlt, after: good, caption: "Caption." } })], SERVICE_SLUGS, releasesFor("a"))).not.toEqual([]);
    expect(checkProjects([fixture("a", { comparison: { before: good, after: good, caption: "" } })], SERVICE_SLUGS, releasesFor("a"))).not.toEqual([]);
  });

  it("needs release references for each project, kept as opaque IDs, never names or dates", () => {
    expect(checkProjects([fixture("a")], SERVICE_SLUGS, {}).join(" ")).toContain("a: no release record");
    for (const owner of ["John Osborn, 2027-01-05", "", "REL-27-1", "rel-2027-001"]) {
      expect(checkProjects([fixture("a")], SERVICE_SLUGS, { a: { ...RELEASE, owner } }), owner).not.toEqual([]);
    }
    expect(checkProjects([fixture("a")], SERVICE_SLUGS, { a: { ...RELEASE, homeowner: "Jane Smith" } })).not.toEqual([]);
  });

  it("stops a publish with every problem listed", () => {
    expect(() => {
      assertPublishable([fixture("a", { town: "12 Main St, Carlisle, PA" }), fixture("a")], SERVICE_SLUGS, releasesFor("a"));
    }).toThrow(/Project list cannot be published:\n.*a: duplicate slug.*\n?/s);
    expect(() => {
      assertPublishable([fixture("a")], SERVICE_SLUGS, releasesFor("a"));
    }).not.toThrow();
  });
});

describe("card photo", () => {
  const supplied = { src: "/work/a/kitchen-720.webp", width: 720, height: 480, alt: "Kitchen" };
  const after = { src: "/work/a/after-720.webp", width: 720, height: 480, alt: "After" };

  it("is the first supplied photo, even when an earlier one is still waiting", () => {
    const photos = [
      { label: "Waiting", photo: null, caption: "Waiting." },
      { label: "Kitchen", photo: supplied, caption: "Kitchen." },
    ];
    expect(cardPhoto(fixture("a", { photos }))).toEqual({ label: "Kitchen", photo: supplied });
  });

  it("is the comparison's after photo when no gallery photo is supplied", () => {
    const project = fixture("a", { comparison: { before: supplied, after, caption: "Pair." } });
    expect(cardPhoto(project)).toEqual({ label: "After", photo: after });
  });

  it("is the first waiting slot, or one named after the project, when nothing is supplied", () => {
    expect(cardPhoto(fixture("a"))).toEqual({ label: "After", photo: null });
    expect(cardPhoto(fixture("a", { photos: [] }))).toEqual({ label: "Test project", photo: null });
  });
});

describe("release records", () => {
  it("are imported by no page or component code, so they never reach the browser", () => {
    const appDir = join(import.meta.dirname, "../../app");
    const files = readdirSync(appDir, { recursive: true, encoding: "utf8" }).filter(
      (file) => /\.(ts|tsx)$/.test(file) && !file.endsWith("project-releases.ts"),
    );
    expect(files.length).toBeGreaterThan(20);
    for (const file of files) {
      expect(readFileSync(join(appDir, file), "utf8"), file).not.toMatch(/(from|import)\s*\(?\s*["'][^"']*project-releases/);
    }
  });
});

describe("portfolio paths", () => {
  it("publishes no portfolio path while there are no projects", () => {
    expect(workPaths([])).toEqual([]);
  });

  it("publishes the portfolio and one page per project", () => {
    expect(workPaths([fixture("a"), fixture("b")])).toEqual(["/work", "/work/a", "/work/b"]);
  });
});
