import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { writeDiscoveryFiles } from "../../config/write-discovery-files.ts";
import { canonicalLink } from "../../app/site-config.ts";

const SITE = "https://www.johnosbornrenovations.com";

describe("canonicalLink", () => {
  it("names the page's address on the real domain", () => {
    expect(canonicalLink("/")).toEqual({ tagName: "link", rel: "canonical", href: `${SITE}/` });
    expect(canonicalLink("/work/gallery/kitchens")).toEqual({
      tagName: "link",
      rel: "canonical",
      href: `${SITE}/work/gallery/kitchens`,
    });
  });

  it("drops a trailing slash, as Vercel does", () => {
    expect(canonicalLink("/services/")).toEqual(canonicalLink("/services"));
  });
});

describe("writeDiscoveryFiles", () => {
  it("writes the sitemap without the not-found page, and a robots.txt that points to it", async () => {
    const clientDir = await mkdtemp(join(tmpdir(), "osborn-discovery-"));
    try {
      await writeDiscoveryFiles(clientDir, ["/", "/services", "/404"]);
      expect(await readFile(join(clientDir, "sitemap.xml"), "utf8")).toBe(
        `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc></url>
  <url><loc>${SITE}/services</loc></url>
</urlset>
`,
      );
      expect(await readFile(join(clientDir, "robots.txt"), "utf8")).toBe(
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
      );
    } finally {
      await rm(clientDir, { recursive: true, force: true });
    }
  });
});
