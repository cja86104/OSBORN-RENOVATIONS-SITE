import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { PRERENDERED_PATHS } from "./app/site-routes.ts";
import { IS_REVIEW_BUILD } from "./config/build-mode.ts";
import { finalizeStaticOutput } from "./config/finalize-static-output.ts";

export default {
  ssr: false,
  // The review build goes to its own folder so it can never be mistaken for the deployable build.
  buildDirectory: IS_REVIEW_BUILD ? "build-review" : "build",
  prerender: [...PRERENDERED_PATHS, ...(IS_REVIEW_BUILD ? ["/review/navigation", "/review/anatomy", "/review/work"] : [])],
  async buildEnd({ reactRouterConfig }) {
    await finalizeStaticOutput(join(reactRouterConfig.buildDirectory, "client"));
  },
} satisfies Config;
