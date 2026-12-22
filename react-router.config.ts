import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { EXHIBITION } from "./app/content/exhibition.ts";
import { EXHIBITION_SLUGS, exhibitionRouteProblems } from "./app/content/exhibition-routes.ts";
import { PROJECT_RELEASES } from "./app/content/project-releases.ts";
import { PROJECTS, assertPublishable } from "./app/content/projects.ts";
import { SERVICE_EXHIBITS, exhibitPhoto } from "./app/content/service-exhibits.ts";
import { SERVICES } from "./app/content/services.ts";
import { PRERENDERED_PATHS } from "./app/site-routes.ts";
import { IS_REVIEW_BUILD } from "./config/build-mode.ts";
import { exhibitPhotoProblems } from "./config/check-exhibit-photos.ts";
import { exhibitionPhotoProblems } from "./config/check-exhibition-photos.ts";
import { EXHIBITION_RELEASES } from "./config/exhibition-releases.ts";
import { EXHIBIT_RELEASES } from "./config/service-exhibit-releases.ts";
import { photoFileProblems } from "./config/check-photos.ts";
import { finalizeStaticOutput } from "./config/finalize-static-output.ts";
import { writeDiscoveryFiles } from "./config/write-discovery-files.ts";

// A project list that fails its checks (a street address, an unknown service, a missing release
// record) stops the build here, before anything is published.
assertPublishable(
  PROJECTS,
  SERVICES.map((service) => service.slug),
  PROJECT_RELEASES,
);
// Every supplied photo must exist under public/ and have its asset-register row before it ships.
const assetRegister = readFileSync("docs/ASSET-REGISTER.md", "utf8");
const photoProblems = photoFileProblems(PROJECTS, "public", assetRegister);
if (photoProblems.length > 0) {
  throw new Error(`Project photos cannot be published:\n${photoProblems.join("\n")}`);
}
// Service exhibits require explicit published-project selections or authorized homepage derivatives.
const exhibitProblems = exhibitPhotoProblems(SERVICE_EXHIBITS, EXHIBIT_RELEASES, "public", assetRegister);
if (exhibitProblems.length > 0) {
  throw new Error(`Service exhibit photos cannot be published:\n${exhibitProblems.join("\n")}`);
}
for (const exhibit of SERVICE_EXHIBITS) {
  exhibitPhoto(exhibit, PROJECTS);
}
// P2: standalone exhibition release and exact gallery route eligibility.
const galleryProblems = exhibitionPhotoProblems(
  EXHIBITION, EXHIBITION_RELEASES, SERVICES.map((service) => service.slug),
  "public", assetRegister,
);
galleryProblems.push(...exhibitionRouteProblems(EXHIBITION_SLUGS, EXHIBITION.map((category) => category.slug)));
if (galleryProblems.length > 0) {
  throw new Error(`Exhibition catalog cannot be published:\n${galleryProblems.join("\n")}`);
}

export default {
  ssr: false,
  // The review build goes to its own folder so it can never be mistaken for the deployable build.
  buildDirectory: IS_REVIEW_BUILD ? "build-review" : "build",
  prerender: [...PRERENDERED_PATHS, ...(IS_REVIEW_BUILD ? ["/review/navigation", "/review/anatomy", "/review/work", "/review/detail-room"] : [])],
  async buildEnd({ reactRouterConfig }) {
    const clientDir = join(reactRouterConfig.buildDirectory, "client");
    await finalizeStaticOutput(clientDir);
    await writeDiscoveryFiles(clientDir, PRERENDERED_PATHS);
  },
} satisfies Config;
