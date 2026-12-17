import { createHash } from "node:crypto";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import { EXHIBITION, type ExhibitionCategory } from "../../app/content/exhibition.ts";
import { SERVICES } from "../../app/content/services.ts";
import { exhibitionPhotoProblems, webpDimensions } from "../../config/check-exhibition-photos.ts";
import { EXHIBITION_RELEASES, type ExhibitionRelease } from "../../config/exhibition-releases.ts";

const register = readFileSync("docs/ASSET-REGISTER.md", "utf8");
const services = SERVICES.map((service) => service.slug);
const first = EXHIBITION[0];
const entry = first?.photos[0];
const release = entry === undefined ? undefined : EXHIBITION_RELEASES[entry.id];
if (first === undefined || entry === undefined || release === undefined) throw new Error("P1 first photograph missing");

function check(
  categories = EXHIBITION,
  releases = EXHIBITION_RELEASES,
  publicDir = "public",
  assetRegister = register,
): string[] {
  return exhibitionPhotoProblems(categories, releases, services, publicDir, assetRegister);
}

function inTemp(run: (publicDir: string) => void): void {
  const folder = mkdtempSync(join(tmpdir(), "osborn-gallery-"));
  try {
    const publicDir = join(folder, "public");
    cpSync("public/work/gallery", join(publicDir, "work/gallery"), { recursive: true });
    run(publicDir);
  } finally {
    rmSync(folder, { recursive: true });
  }
}

describe("P2 exhibition release gate", () => {
  it("verifies every actual public derivative, dimension, byte limit and register entry", () => {
    expect(check()).toEqual([]);
  });

  it("rejects invalid, duplicate and empty categories and featured IDs", () => {
    const invalid: readonly ExhibitionCategory[] = [
      ...EXHIBITION, { ...first, service: "../bathrooms" }, { ...first },
      { service: "plumbing", featuredPhotoId: "", photos: [] },
    ];
    expect(check(invalid)).toEqual(expect.arrayContaining([
      "Invalid or duplicate exhibition service: ../bathrooms",
      "Invalid or duplicate exhibition service: kitchens",
      "plumbing: empty collection or missing featured photograph",
    ]));
    expect(check([{ ...first, featuredPhotoId: "unreleased" }])).toContain("kitchens: empty collection or missing featured photograph");
  });

  it("rejects duplicate IDs, bad paths, captions and responsive metadata", () => {
    const changed = {
      ...entry, caption: "", photo: { ...entry.photo, src: "/private/photo.jpg", height: 1, srcSet: "" },
    };
    const problems = check([{ ...first, photos: [changed, changed] }]);
    expect(problems).toEqual(expect.arrayContaining([
      entry.id + ": missing or inconsistent accessible photo description",
      entry.id + ": invalid responsive dimensions or source set",
      entry.id + ": invalid variant path /private/photo.jpg",
      "Invalid or duplicate exhibition photograph: " + entry.id,
    ]));
  });

  it("rejects absent approval, missing register, and reused authorization", () => {
    expect(check(EXHIBITION, {}, "public", "")).toEqual(expect.arrayContaining([
      entry.id + ": missing, duplicate or invalid gallery authorization",
      "Exhibition derivative not registered: " + entry.photo.src,
    ]));
    const second = first.photos[1];
    if (second === undefined) throw new Error("P1 second photograph missing");
    const secondRelease = EXHIBITION_RELEASES[second.id];
    if (secondRelease === undefined) throw new Error("P1 second release missing");
    expect(check(EXHIBITION, {
      ...EXHIBITION_RELEASES, [second.id]: { ...secondRelease, authorization: release.authorization },
    })).toContain(second.id + ": missing, duplicate or invalid gallery authorization");
    expect(check(EXHIBITION, {
      ...EXHIBITION_RELEASES, [entry.id]: { ...release, scope: "homepage-only" },
    })).toContain(entry.id + ": missing, duplicate or invalid gallery authorization");
  });

  it("rejects modified, missing and unauthorized public gallery files while keeping other project directories independent", () => {
    inTemp((publicDir) => {
      writeFileSync(join(publicDir, entry.photo.src), "not the authorized photo");
      rmSync(join(publicDir, entry.large.src));
      writeFileSync(join(publicDir, "work/gallery/raw-original.jpg"), "unreleased");
      mkdirSync(join(publicDir, "work/real-project"), { recursive: true });
      writeFileSync(join(publicDir, "work/real-project/after.webp"), "separately checked project asset");
      const problems = check(EXHIBITION, EXHIBITION_RELEASES, publicDir);
      expect(problems).toEqual(expect.arrayContaining([
        "Exhibition derivative hash mismatch: " + entry.photo.src,
        "Invalid WebP container, metadata or dimensions: " + entry.photo.src,
        "Missing public exhibition file: " + entry.large.src,
        "Unexpected exhibition public asset: /work/gallery/raw-original.jpg",
      ]));
    });
  });

  it("rejects EXIF even with a matching hash and unchanged dimensions; rejects oversized bytes", () => {
    inTemp((publicDir) => {
      const original = readFileSync(join(publicDir, entry.photo.src));
      const metadata = Buffer.alloc(20 * 1024);
      metadata.write("EXIF", 0, "ascii");
      metadata.writeUInt32LE(metadata.length - 8, 4);
      const altered = Buffer.concat([original, metadata]);
      altered.writeUInt32LE(altered.length - 8, 4);
      writeFileSync(join(publicDir, entry.photo.src), altered);
      const releases: Readonly<Record<string, ExhibitionRelease>> = {
        ...EXHIBITION_RELEASES,
        [entry.id]: {
          ...release, files: { ...release.files, [entry.photo.src]: createHash("sha256").update(altered).digest("hex") },
        },
      };
      expect(check(EXHIBITION, releases, publicDir)).toEqual(expect.arrayContaining([
        "Invalid WebP container, metadata or dimensions: " + entry.photo.src,
        "Exhibition derivative exceeds byte budget: " + entry.photo.src,
      ]));
    });
  });

  it("refuses a withdrawn selection until its files and release have been removed", () => {
    inTemp((publicDir) => {
      const categories = EXHIBITION.slice(1);
      expect(check(categories, EXHIBITION_RELEASES, publicDir)).toEqual(expect.arrayContaining([
        "Orphan exhibition authorization: " + entry.id,
        "Unexpected exhibition public asset: /work/gallery/kitchens",
        "Orphan exhibition asset register path: " + entry.photo.src,
      ]));
      const remaining = Object.fromEntries(Object.entries(EXHIBITION_RELEASES)
        .filter(([id]) => !first.photos.some((photo) => photo.id === id)));
      rmSync(join(publicDir, "work/gallery/kitchens"), { recursive: true });
      const remainingRegister = register.split("\n").filter((line) => !line.includes("public/work/gallery/kitchens/")).join("\n");
      expect(check(categories, remaining, publicDir, remainingRegister)).toEqual([]);
    });
  });

  it("reads real WebP dimensions and rejects a truncated or inconsistent container", () => {
    const bytes = readFileSync(join("public", entry.photo.src));
    expect(webpDimensions(bytes)).toEqual({ width: entry.photo.width, height: entry.photo.height });
    expect(webpDimensions(bytes.subarray(0, -1))).toBeNull();
    const wrongDimensions = Buffer.from(bytes);
    wrongDimensions.writeUIntLE(1, 24, 3);
    expect(webpDimensions(wrongDimensions)).toBeNull();
  });
});
