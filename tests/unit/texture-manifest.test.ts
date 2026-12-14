import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const TEXTURE_DIR = join(import.meta.dirname, "..", "..", "app", "styles", "textures");
const EXPECTED_FILES = ["concrete-1800.jpg", "concrete-900.jpg", "granite-1800.jpg", "granite-900.jpg"];
const KIB = 1024;

interface ManifestEntry {
  file: string;
  width: number;
  height: number;
  sha256: string;
  lightest: string;
  darkest: string;
}

function isManifestEntry(value: unknown): value is ManifestEntry {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return (
    "file" in value && typeof value.file === "string" &&
    "width" in value && typeof value.width === "number" &&
    "height" in value && typeof value.height === "number" &&
    "sha256" in value && typeof value.sha256 === "string" &&
    "lightest" in value && typeof value.lightest === "string" &&
    "darkest" in value && typeof value.darkest === "string"
  );
}

async function readManifest(): Promise<ManifestEntry[]> {
  const parsed: unknown = JSON.parse(await readFile(join(TEXTURE_DIR, "manifest.json"), "utf8"));
  if (!Array.isArray(parsed) || !parsed.every(isManifestEntry)) {
    throw new Error("textures/manifest.json is not an array of manifest entries");
  }
  return parsed;
}

describe("texture manifest", () => {
  it("lists exactly the four approved texture files", async () => {
    const files = (await readManifest()).map((entry) => entry.file).sort();
    expect(files).toEqual(EXPECTED_FILES);
  });

  it("matches every texture file's SHA-256, so a changed texture cannot ship unmeasured", async () => {
    for (const entry of await readManifest()) {
      const bytes = await readFile(join(TEXTURE_DIR, entry.file));
      expect(createHash("sha256").update(bytes).digest("hex"), entry.file).toBe(entry.sha256);
    }
  });

  it("records the lightest and darkest texture colours as hex values, lightest first", async () => {
    for (const entry of await readManifest()) {
      expect(entry.lightest, entry.file).toMatch(/^#[0-9a-f]{6}$/i);
      expect(entry.darkest, entry.file).toMatch(/^#[0-9a-f]{6}$/i);
      expect(entry.lightest > entry.darkest, entry.file).toBe(true);
    }
  });

  it("keeps each texture within its size budget", async () => {
    for (const entry of await readManifest()) {
      const { size } = await stat(join(TEXTURE_DIR, entry.file));
      const budget = entry.file.endsWith("-900.jpg") ? 120 * KIB : 260 * KIB;
      expect(size, entry.file).toBeLessThanOrEqual(budget);
    }
  });
});
