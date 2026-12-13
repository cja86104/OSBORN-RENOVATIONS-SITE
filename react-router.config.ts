import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { PRERENDERED_PATHS } from "./app/site-routes.ts";
import { finalizeStaticOutput } from "./config/finalize-static-output.ts";

export default {
  ssr: false,
  prerender: [...PRERENDERED_PATHS],
  async buildEnd({ reactRouterConfig }) {
    await finalizeStaticOutput(join(reactRouterConfig.buildDirectory, "client"));
  },
} satisfies Config;
