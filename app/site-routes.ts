import { CONTENT_PAGES } from "./content/pages.ts";
import { EXHIBITION_SLUGS, galleryPath } from "./content/exhibition-routes.ts";
import { PROJECTS, type Project, workPaths } from "./content/projects.ts";

/**
 * The paths prerendered for a given project list: home, every content page, the portfolio and its
 * project pages (none while the list is empty), and "/404", which renders the not-found page that
 * the build turns into the root 404.html.
 */
export function prerenderedPaths(projects: readonly Project[], galleryCollections: readonly string[] = []): string[] {
  const portfolio = workPaths(projects);
  if (galleryCollections.length > 0 && portfolio.length === 0) portfolio.push("/work");
  return ["/", ...CONTENT_PAGES.map((page) => page.path), ...portfolio, ...galleryCollections.map(galleryPath), "/404"];
}

/** The only source of paths prerendered for the live site. */
export const PRERENDERED_PATHS: readonly string[] = prerenderedPaths(PROJECTS, EXHIBITION_SLUGS);
