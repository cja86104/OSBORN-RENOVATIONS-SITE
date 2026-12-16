import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Photo } from "../app/content/photos.ts";
import type { Project } from "../app/content/projects.ts";

/** Every file a photo uses: its src and each file in its srcSet. */
function photoFiles(photo: Photo): string[] {
  const fromSet = (photo.srcSet ?? "")
    .split(",")
    .map((candidate) => candidate.trim().split(/\s+/)[0] ?? "")
    .filter((file) => file !== "");
  return [...new Set([photo.src, ...fromSet])];
}

/**
 * Problems with the supplied photos of the project list: each file must exist under public/ and be
 * listed in the asset register (as public/<path>) before it can be published. Slots still waiting
 * ("Image coming soon") need nothing.
 */
export function photoFileProblems(projects: readonly Project[], publicDir: string, assetRegister: string): string[] {
  const problems: string[] = [];
  for (const project of projects) {
    const photos = [
      ...project.photos.flatMap((entry) => (entry.photo === null ? [] : [entry.photo])),
      ...(project.comparison === null ? [] : [project.comparison.before, project.comparison.after]),
    ];
    const files = [...new Set(photos.flatMap(photoFiles))];
    for (const file of files) {
      if (!existsSync(join(publicDir, file))) {
        problems.push(`${project.slug}: photo file ${file} is missing from public/`);
      }
      if (!assetRegister.includes(`public${file}`)) {
        problems.push(`${project.slug}: photo file ${file} has no row in docs/ASSET-REGISTER.md`);
      }
    }
  }
  return problems;
}
