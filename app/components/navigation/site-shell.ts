/** The id of each page's single <main>: the skip link's target and where focus goes after the phone menu navigates. */
export const MAIN_CONTENT_ID = "main-content";

/**
 * Every page gets the site shell (skip link, header, main, footer) unless its route opts out
 * with `export const handle = { siteShell: false }` (used only by the local review page).
 */
export function showsSiteShell(handle: unknown): boolean {
  return !(typeof handle === "object" && handle !== null && "siteShell" in handle && handle.siteShell === false);
}
