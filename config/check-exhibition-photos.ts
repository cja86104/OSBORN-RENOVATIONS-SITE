import { createHash } from "node:crypto";
import { existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { ExhibitionCategory } from "../app/content/exhibition.ts";
import type { Photo } from "../app/content/photos.ts";
import type { ExhibitionRelease } from "./exhibition-releases.ts";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RELEASE = /^REL-\d{4}-\d{3}$/;
const SHA256 = /^[a-f0-9]{64}$/;
const KIB = 1024;

/** P1 exports opaque, still, lossy WebP with an sRGB ICC profile. Reject other
 * containers, animation, EXIF, XMP, trailing data, and inconsistent dimensions.
 * The SHA-256 check separately pins the exact visually reviewed derivative. */
export function webpDimensions(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 30 || bytes.toString("ascii", 0, 4) !== "RIFF" ||
    bytes.toString("ascii", 8, 12) !== "WEBP" || bytes.readUInt32LE(4) + 8 !== bytes.length) {
    return null;
  }
  const tags: string[] = [];
  let width = 0;
  let height = 0;
  for (let offset = 12; offset < bytes.length;) {
    if (offset + 8 > bytes.length) return null;
    const tag = bytes.toString("ascii", offset, offset + 4);
    const size = bytes.readUInt32LE(offset + 4);
    const start = offset + 8;
    const end = start + size;
    if (end + (size % 2) > bytes.length || (size % 2 === 1 && bytes[end] !== 0)) return null;
    tags.push(tag);
    if (tag === "VP8X") {
      // ICC profile only; reserved bits and bytes must be zero.
      if (size !== 10 || bytes[start] !== 32 || bytes.readUIntLE(start + 1, 3) !== 0) return null;
      width = bytes.readUIntLE(start + 4, 3) + 1;
      height = bytes.readUIntLE(start + 7, 3) + 1;
    } else if (tag === "ICCP") {
      if (size === 0) return null;
    } else if (tag === "VP8 ") {
      if (size < 10 || (bytes.readUIntLE(start, 3) & 1) !== 0 ||
        bytes.readUIntLE(start + 3, 3) !== 0x2a019d ||
        (bytes.readUInt16LE(start + 6) & 0x3fff) !== width ||
        (bytes.readUInt16LE(start + 8) & 0x3fff) !== height) return null;
    } else {
      return null;
    }
    offset = end + (size % 2);
  }
  return tags.join(",") === "VP8X,ICCP,VP8 " ? { width, height } : null;
}

/** The public gallery tree is an exact allowlist, including directory names.
 * Refuse any extra file, directory or symlink, including unreferenced photos. */
function checkTree(root: string, expected: ReadonlySet<string>, problems: string[]): void {
  if (!existsSync(root)) {
    if (expected.size > 0) problems.push("Exhibition public gallery directory missing");
    return;
  }
  if (!lstatSync(root).isDirectory()) {
    problems.push("Exhibition public gallery root is not a real directory");
    return;
  }
  const visit = (path: string, prefix: string): void => {
    for (const item of readdirSync(path, { withFileTypes: true })) {
      const relative = prefix + "/" + item.name;
      if (item.isDirectory() && [...expected].some((file) => file.startsWith(relative + "/"))) {
        visit(join(path, item.name), relative);
      } else if (!item.isFile() || !expected.has(relative)) {
        problems.push("Unexpected exhibition public asset: " + relative);
      }
    }
  };
  visit(root, "/work/gallery");
}

function validDimensions(photo: Photo): boolean {
  return Number.isSafeInteger(photo.width) && Number.isSafeInteger(photo.height) &&
    photo.width > 0 && photo.height > 0 && photo.height <= 4096;
}

/** Run before React Router emits any deployable files. The exact public gallery
 * subtree is checked independently of the real project photograph directories. */
export function exhibitionPhotoProblems(
  categories: readonly ExhibitionCategory[],
  releases: Readonly<Record<string, ExhibitionRelease>>,
  services: readonly string[],
  publicDir: string,
  assetRegister: string,
): string[] {
  const problems: string[] = [];
  const photoIds = new Set<string>();
  const categoryIds = new Set<string>();
  const authorizations = new Set<string>();
  const expected = new Set<string>();
  const digests = new Set<string>();
  const registered = new Set<string>();
  for (const match of assetRegister.matchAll(/`public(\/work\/gallery\/[^\x60]+)`/g)) {
    const path = match[1];
    if (path === undefined) continue;
    if (registered.has(path)) problems.push("Duplicate exhibition asset register path: " + path);
    registered.add(path);
  }
  for (const category of categories) {
    const slug = category.slug;
    if (!SLUG.test(slug) || categoryIds.has(slug)) {
      problems.push("Invalid or duplicate exhibition collection: " + slug);
      continue;
    }
    categoryIds.add(slug);
    if (!category.name.trim()) problems.push(slug + ": collection name missing");
    // A collection may link to one published service, or to none.
    if (category.service !== null && !services.includes(category.service)) {
      problems.push(slug + ": unknown service " + category.service);
    }
    if (category.photos.length === 0 || !category.photos.some((entry) => entry.id === category.featuredPhotoId)) {
      problems.push(slug + ": empty collection or missing featured photograph");
    }
    for (const entry of category.photos) {
      const id = entry.id;
      if (!SLUG.test(id) || photoIds.has(id)) {
        problems.push("Invalid or duplicate exhibition photograph: " + id);
        continue;
      }
      photoIds.add(id);
      const base = "/work/gallery/" + slug + "/" + id;
      const { thumbnail, photo, large } = entry;
      if (!entry.label.trim() || !entry.caption.trim() || !photo.alt.trim() ||
        thumbnail.alt !== photo.alt || large.alt !== photo.alt) {
        problems.push(id + ": missing or inconsistent accessible photo description");
      }
      // An original 720 or fewer pixels wide is published at its own size, never enlarged:
      // its display photo and full photo are the same single file, with no source set.
      const single = large.width <= 720;
      if (![thumbnail, photo, large].every(validDimensions) ||
        thumbnail.width !== 320 || large.width <= 320 || large.width > 1440 ||
        Math.abs(thumbnail.height - large.height * thumbnail.width / large.width) > 1 ||
        thumbnail.srcSet !== undefined || large.srcSet !== undefined ||
        (single
          ? photo.src !== large.src || photo.width !== large.width || photo.height !== large.height ||
            photo.srcSet !== undefined
          : photo.width !== 720 || Math.abs(photo.height - large.height * photo.width / large.width) > 1 ||
            photo.srcSet !== `${photo.src} 720w, ${large.src} ${String(large.width)}w`)) {
        problems.push(id + ": invalid responsive dimensions or source set");
      }
      const release = Object.hasOwn(releases, id) ? releases[id] : undefined;
      if (release === undefined || !RELEASE.test(release.authorization) ||
        release.scope !== "standalone-gallery" || Object.keys(release.files).length !== (single ? 2 : 3) ||
        authorizations.has(release.authorization)) {
        problems.push(id + ": missing, duplicate or invalid gallery authorization");
      }
      if (release !== undefined) authorizations.add(release.authorization);
      const variants = single
        ? [
          { image: thumbnail, path: base + "-thumb.webp", limit: 20 * KIB },
          { image: large, path: base + "-" + String(large.width) + ".webp", limit: 60 * KIB },
        ]
        : [
          { image: thumbnail, path: base + "-thumb.webp", limit: 20 * KIB },
          { image: photo, path: base + "-720.webp", limit: 60 * KIB },
          { image: large, path: base + "-" + String(large.width) + ".webp", limit: 120 * KIB },
        ];
      for (const variant of variants) {
        const { image, path, limit } = variant;
        if (expected.has(path)) problems.push("Duplicate exhibition path: " + path);
        expected.add(path);
        if (image.src !== path) problems.push(id + ": invalid variant path " + image.src);
        const digest = release?.files[path];
        if (digest === undefined || !SHA256.test(digest) || digests.has(digest)) {
          problems.push(id + ": missing, invalid or duplicate derivative digest for " + path);
        }
        if (digest !== undefined) digests.add(digest);
        const file = join(publicDir, path);
        if (!existsSync(file) || !lstatSync(file).isFile()) {
          problems.push("Missing public exhibition file: " + path);
        } else {
          const bytes = readFileSync(file);
          if (createHash("sha256").update(bytes).digest("hex") !== digest) {
            problems.push("Exhibition derivative hash mismatch: " + path);
          }
          const dimensions = webpDimensions(bytes);
          if (dimensions?.width !== image.width || dimensions.height !== image.height) {
            problems.push("Invalid WebP container, metadata or dimensions: " + path);
          }
          if (bytes.length > limit) problems.push("Exhibition derivative exceeds byte budget: " + path);
        }
        if (!registered.has(path)) {
          problems.push("Exhibition derivative not registered: " + path);
        }
      }
    }
  }
  for (const id of Object.keys(releases)) {
    if (!photoIds.has(id)) problems.push("Orphan exhibition authorization: " + id);
  }
  for (const path of registered) {
    if (!expected.has(path)) problems.push("Orphan exhibition asset register path: " + path);
  }
  const workDir = join(publicDir, "work");
  if (existsSync(workDir) && !lstatSync(workDir).isDirectory()) {
    problems.push("Exhibition public work root is not a real directory");
  }
  checkTree(join(workDir, "gallery"), expected, problems);
  return problems;
}
