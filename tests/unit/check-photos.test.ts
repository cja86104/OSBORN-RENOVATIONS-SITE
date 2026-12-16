import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { photoFileProblems } from "../../config/check-photos.ts";
import type { Project } from "../../app/content/projects.ts";

// Test-only data: describes no real job.
const KITCHEN = { src: "/work/a/kitchen-720.webp", srcSet: "/work/a/kitchen-720.webp 720w, /work/a/kitchen-1440.webp 1440w", width: 720, height: 480, alt: "Kitchen" };

function project(changes: Partial<Project> = {}): Project {
  return {
    slug: "a",
    title: "Test project",
    summary: "Test summary.",
    services: ["kitchens"],
    town: "Carlisle, PA",
    story: ["Test paragraph."],
    photos: [{ label: "Kitchen", photo: KITCHEN, caption: "Test caption." }],
    comparison: null,
    ...changes,
  };
}

function publicDirWith(...files: string[]): string {
  const dir = mkdtempSync(join(tmpdir(), "osborn-photos-"));
  for (const file of files) {
    mkdirSync(join(dir, file, ".."), { recursive: true });
    writeFileSync(join(dir, file), "");
  }
  return dir;
}

const REGISTER = "| Kitchen | ... | `public/work/a/kitchen-720.webp`, `public/work/a/kitchen-1440.webp` | ... |";

describe("photo files", () => {
  it("passes when every supplied photo file exists and is in the asset register", () => {
    expect(photoFileProblems([project()], publicDirWith("work/a/kitchen-720.webp", "work/a/kitchen-1440.webp"), REGISTER)).toEqual([]);
  });

  it("names a photo file that is missing", () => {
    expect(photoFileProblems([project()], publicDirWith("work/a/kitchen-720.webp"), REGISTER)).toEqual([
      "a: photo file /work/a/kitchen-1440.webp is missing from public/",
    ]);
  });

  it("names a photo file the asset register does not list", () => {
    const register = "| Kitchen | ... | `public/work/a/kitchen-720.webp` | ... |";
    expect(photoFileProblems([project()], publicDirWith("work/a/kitchen-720.webp", "work/a/kitchen-1440.webp"), register)).toEqual([
      "a: photo file /work/a/kitchen-1440.webp has no row in docs/ASSET-REGISTER.md",
    ]);
  });

  it("checks the before/after pair too, and ignores slots still waiting", () => {
    const before = { src: "/work/a/before-720.webp", width: 720, height: 480, alt: "Before" };
    const problems = photoFileProblems(
      [project({ photos: [{ label: "Waiting", photo: null, caption: "Waiting." }], comparison: { before, after: before, caption: "Pair." } })],
      publicDirWith(),
      "",
    );
    expect(problems).toContain("a: photo file /work/a/before-720.webp is missing from public/");
    expect(problems).toContain("a: photo file /work/a/before-720.webp has no row in docs/ASSET-REGISTER.md");
  });
});
