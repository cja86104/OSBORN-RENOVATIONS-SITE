import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { ExhibitService, ServiceExhibit } from "../app/content/service-exhibits.ts";
import type { ExhibitRelease } from "./service-exhibit-releases.ts";

const BASENAMES: Readonly<Record<ExhibitService, string>> = {
  kitchens: "kitchen", bathrooms: "bathroom", basements: "basement",
};

/** Only approved, exact derivatives may be present in this public folder, even if unreferenced.
 * The existing independent project publication checks still apply to gallery selections. */
export function exhibitPhotoProblems(
  exhibits: readonly ServiceExhibit[],
  releases: Readonly<Partial<Record<ExhibitService, ExhibitRelease>>>,
  publicDir: string,
  assetRegister: string,
): string[] {
  const problems: string[] = [];
  const expectedFiles = new Set<string>();
  const active = new Set<ExhibitService>();
  for (const exhibit of exhibits) {
    const selection = exhibit.selection;
    if (selection === null || !("homepagePhoto" in selection)) {
      continue;
    }
    const service = exhibit.service;
    if (active.has(service)) {
      problems.push(`${service}: duplicate homepage photo selection`);
    }
    active.add(service);
    const photo = selection.homepagePhoto;
    const base = `/services/exhibits/${BASENAMES[service]}`;
    const small = `${base}-720.webp`;
    const large = `${base}-1440.webp`;
    if (photo.src !== small || photo.srcSet !== `${small} 720w, ${large} 1440w` ||
      photo.width !== 720 || photo.height !== 480 || !photo.alt.trim() ||
      !selection.label.trim() || !selection.caption.trim()) {
      problems.push(`${service}: invalid responsive homepage photo selection`);
    }
    const release = releases[service];
    if (release === undefined || !/^REL-\d{4}-\d{3}$/.test(release.authorization) ||
      Object.keys(release.files).length !== 2) {
      problems.push(`${service}: missing or invalid homepage photo authorization`);
    }
    for (const file of [small, large]) {
      expectedFiles.add(file);
      const path = join(publicDir, file);
      const digest = release?.files[file];
      if (!existsSync(path)) {
        problems.push(`${service}: photo file ${file} is missing from public/`);
      } else if (digest === undefined || createHash("sha256").update(readFileSync(path)).digest("hex") !== digest) {
        problems.push(`${service}: photo file ${file} does not match its authorized derivative`);
      }
      if (!assetRegister.includes(`\`public${file}\``)) {
        problems.push(`${service}: photo file ${file} has no row in docs/ASSET-REGISTER.md`);
      }
    }
  }
  const services: readonly ExhibitService[] = ["kitchens", "bathrooms", "basements"];
  for (const service of services) {
    if (!active.has(service) && releases[service] !== undefined) {
      problems.push(`${service}: authorization exists without a homepage photo selection`);
    }
  }
  const directory = join(publicDir, "services/exhibits");
  if (existsSync(directory)) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      if (!entry.isFile() || !expectedFiles.has(`/services/exhibits/${entry.name}`)) {
        problems.push(`Unexpected public service exhibit asset: ${entry.name}`);
      }
    }
  }
  return problems;
}
