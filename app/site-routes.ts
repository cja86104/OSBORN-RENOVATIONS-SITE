import { publishedContentPaths } from "./content/pages.ts";

/**
 * The only source of paths prerendered for the live site: home, every content page whose wording
 * John has approved (app/content/approvals.ts), and "/404", which renders the not-found page that
 * the build turns into the root 404.html.
 */
export const PRERENDERED_PATHS: readonly string[] = ["/", ...publishedContentPaths(), "/404"];
