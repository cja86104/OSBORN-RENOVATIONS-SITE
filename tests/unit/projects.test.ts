import { describe, expect, it } from "vitest";
import { PROJECTS, type Project, checkProjects, workPaths } from "../../app/content/projects.ts";
import { SERVICES } from "../../app/content/services.ts";

const SERVICE_SLUGS = SERVICES.map((service) => service.slug);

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
    release: { owner: "Test owner release", homeowner: "Test homeowner consent" },
    ...changes,
  };
}

describe("project checks", () => {
  it("passes a complete project", () => {
    expect(checkProjects([fixture("a")], SERVICE_SLUGS)).toEqual([]);
  });

  it("passes the real project list", () => {
    expect(checkProjects(PROJECTS, SERVICE_SLUGS)).toEqual([]);
  });

  it("rejects a duplicate slug", () => {
    expect(checkProjects([fixture("a"), fixture("a")], SERVICE_SLUGS).join(" ")).toContain("a: duplicate slug");
  });

  it("rejects a slug that is not lower-case words joined by hyphens", () => {
    for (const slug of ["Kitchen", "kitchen remodel", "kitchen--remodel", "-kitchen", ""]) {
      expect(checkProjects([fixture(slug)], SERVICE_SLUGS), slug).not.toEqual([]);
    }
  });

  it("rejects an unknown service", () => {
    expect(checkProjects([fixture("a", { services: ["roofing-and-more"] })], SERVICE_SLUGS).join(" ")).toContain(
      "a: unknown service roofing-and-more",
    );
  });

  it("rejects a project with no service", () => {
    expect(checkProjects([fixture("a", { services: [] })], SERVICE_SLUGS)).not.toEqual([]);
  });

  it("accepts only a town and PA, never a street address", () => {
    for (const town of ["Carlisle, PA", "Mechanicsburg, PA", "Camp Hill, PA", "New Cumberland, PA"]) {
      expect(checkProjects([fixture("a", { town })], SERVICE_SLUGS), town).toEqual([]);
    }
    for (const town of ["12 Main St, Carlisle, PA", "Carlisle", "Carlisle, Pennsylvania", "Carlisle, PA 17013", ""]) {
      expect(checkProjects([fixture("a", { town })], SERVICE_SLUGS), town).not.toEqual([]);
    }
  });

  it("rejects empty words", () => {
    for (const changes of [{ title: " " }, { summary: "" }, { story: [] }, { story: ["Fine.", " "] }]) {
      expect(checkProjects([fixture("a", changes)], SERVICE_SLUGS), JSON.stringify(changes)).not.toEqual([]);
    }
  });

  it("rejects a photo without alt text or a caption", () => {
    const photo = { src: "/work/a/after-720.webp", width: 720, height: 480, alt: "" };
    expect(checkProjects([fixture("a", { photos: [{ label: "After", photo, caption: "Caption." }] })], SERVICE_SLUGS)).not.toEqual([]);
    expect(checkProjects([fixture("a", { photos: [{ label: "After", photo: null, caption: "" }] })], SERVICE_SLUGS)).not.toEqual([]);
  });

  it("rejects a comparison photo without alt text, or a comparison without a caption", () => {
    const good = { src: "/work/a/before-720.webp", width: 720, height: 480, alt: "Before" };
    const noAlt = { ...good, alt: "" };
    expect(checkProjects([fixture("a", { comparison: { before: good, after: good, caption: "Caption." } })], SERVICE_SLUGS)).toEqual([]);
    expect(checkProjects([fixture("a", { comparison: { before: noAlt, after: good, caption: "Caption." } })], SERVICE_SLUGS)).not.toEqual([]);
    expect(checkProjects([fixture("a", { comparison: { before: good, after: good, caption: "" } })], SERVICE_SLUGS)).not.toEqual([]);
  });

  it("rejects a project without John's release or the homeowner's consent recorded", () => {
    expect(checkProjects([fixture("a", { release: { owner: "", homeowner: "Consent" } })], SERVICE_SLUGS)).not.toEqual([]);
    expect(checkProjects([fixture("a", { release: { owner: "Release", homeowner: " " } })], SERVICE_SLUGS)).not.toEqual([]);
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
