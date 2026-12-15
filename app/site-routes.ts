import { CONTENT_PAGES } from "./content/pages.ts";

/**
 * The only source of paths prerendered for the live site: home, every content page, and "/404",
 * which renders the not-found page that the build turns into the root 404.html.
 */
export const PRERENDERED_PATHS: readonly string[] = ["/", ...CONTENT_PAGES.map((page) => page.path), "/404"];
