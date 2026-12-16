import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { PROJECT_RELEASES } from "./app/content/project-releases.ts";
import { PROJECTS, assertPublishable } from "./app/content/projects.ts";
import { SERVICE_EXHIBITS, exhibitPhoto } from "./app/content/service-exhibits.ts";
import { SERVICES } from "./app/content/services.ts";
import { PRERENDERED_PATHS } from "./app/site-routes.ts";
import { IS_REVIEW_BUILD } from "./config/build-mode.ts";
import { photoFileProblems } from "./config/check-photos.ts";
import { finalizeStaticOutput } from "./config/finalize-static-output.ts";

// A project list that fails its checks (a street address, an unknown service, a missing release
// record) stops the build here, before anything is published.
assertPublishable(
  PROJECTS,
  SERVICES.map((service) => service.slug),
  PROJECT_RELEASES,
);
// Every supplied photo must exist under public/ and have its asset-register row before it ships.
const photoProblems = photoFileProblems(PROJECTS, "public", readFileSync("docs/ASSET-REGISTER.md", "utf8"));
if (photoProblems.length > 0) {
  throw new Error(`Project photos cannot be published:\n${photoProblems.join("\n")}`);
}
// Service exhibits may reference only explicitly selected, validated published project photos.
for (const exhibit of SERVICE_EXHIBITS) {
  exhibitPhoto(exhibit, PROJECTS);
}

export default {
  ssr: false,
  // The review build goes to its own folder so it can never be mistaken for the deployable build.
  buildDirectory: IS_REVIEW_BUILD ? "build-review" : "build",
  prerender: [...PRERENDERED_PATHS, ...(IS_REVIEW_BUILD ? ["/review/navigation", "/review/anatomy", "/review/work"] : [])],
  async buildEnd({ reactRouterConfig }) {
    await finalizeStaticOutput(join(reactRouterConfig.buildDirectory, "client"));
  },
} satisfies Config;
