import { access, rename, rm } from "node:fs/promises";
import { join } from "node:path";

/**
 * Prepares React Router's prerendered client output for static hosting.
 *
 * React Router writes the prerendered not-found page to `404/index.html` and
 * also emits `__spa-fallback.html`. Static hosts (Vercel) serve a root
 * `404.html` with HTTP 404 for unknown URLs, and the SPA fallback must not
 * exist or unknown URLs could be answered with a 200 page.
 *
 * Fails without changing anything if the not-found page was not prerendered,
 * so a build can never ship without a real 404 page.
 */
export async function finalizeStaticOutput(clientDir: string): Promise<void> {
  const notFoundDir = join(clientDir, "404");
  const prerenderedNotFound = join(notFoundDir, "index.html");

  try {
    await access(prerenderedNotFound);
  } catch (cause) {
    throw new Error(
      `Static output is missing the prerendered not-found page at 404/index.html (${prerenderedNotFound}). Add "/404" to the prerender list.`,
      { cause },
    );
  }

  await rename(prerenderedNotFound, join(clientDir, "404.html"));
  await rm(notFoundDir, { recursive: true });
  await rm(join(clientDir, "__spa-fallback.html"), { force: true });
}
