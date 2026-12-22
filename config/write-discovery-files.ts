import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_ORIGIN } from "../app/site-config.ts";

/** Writes sitemap.xml (every published page, never the not-found page) and the robots.txt that points to it. */
export async function writeDiscoveryFiles(clientDir: string, paths: readonly string[]): Promise<void> {
  const urls = paths.filter((path) => path !== "/404").map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(join(clientDir, "sitemap.xml"), sitemap);
  await writeFile(join(clientDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`);
}
