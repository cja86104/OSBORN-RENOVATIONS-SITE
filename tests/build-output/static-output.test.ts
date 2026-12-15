import { access, readFile, readdir, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { HOME } from "../../app/content/home.ts";

// Run through `npm run test:build`, which builds first.
const CLIENT_DIR = join(import.meta.dirname, "..", "..", "build", "client");
const HOME_ROBOTS_META = '<meta name="robots" content="noindex, nofollow"/>';
const NOT_FOUND_ROBOTS_META = '<meta name="robots" content="noindex"/>';
const KIB = 1024;

function countRobotsMetas(html: string): number {
  return html.split('<meta name="robots"').length - 1;
}
const FORBIDDEN_IN_BROWSER_OUTPUT = ["process.env", "SUPABASE", "service_role", "sk_live"];

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => relative(CLIENT_DIR, join(entry.parentPath, entry.name)).split(sep).join("/"));
}

function readClientFile(path: string): Promise<string> {
  return readFile(join(CLIENT_DIR, path), "utf8");
}

describe("static build output", () => {
  it("home is complete static HTML", async () => {
    const html = await readClientFile("index.html");
    expect(html).toMatch(/<h1 class="[^"]*">TEAMWORK MAKES THE DREAM WORK\.<\/h1>/);
    expect(html).toContain("I show up. I will return your call");
    for (const heading of [HOME.services.heading, HOME.process.heading, HOME.contact.heading]) {
      expect(html, heading).toContain(heading.replaceAll("'", "&#x27;"));
    }
    expect(html).toContain('<html lang="en">');
    expect(html).toContain(HOME_ROBOTS_META);
    expect(countRobotsMetas(html)).toBe(1);
  });

  it("not-found page is a root 404.html", async () => {
    const html = await readClientFile("404.html");
    expect(html).toMatch(/<h1 class="[^"]*">Page not found<\/h1>/);
    expect(html).toContain('href="/"');
    expect(html).toContain(NOT_FOUND_ROBOTS_META);
    expect(countRobotsMetas(html)).toBe(1);
    expect(await exists(join(CLIENT_DIR, "404"))).toBe(false);
    expect(await exists(join(CLIENT_DIR, "__spa-fallback.html"))).toBe(false);
  });

  it("only approved HTML documents are emitted", async () => {
    const htmlFiles = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".html")).sort();
    expect(htmlFiles).toEqual(["404.html", "index.html", "services/index.html"]);
  });

  it("serves every font from this site and never from a font host", async () => {
    const files = await listFiles(CLIENT_DIR);
    for (const file of files.filter((name) => name.endsWith(".css"))) {
      const css = await readClientFile(file);
      for (const match of css.matchAll(/url\(([^)]+)\)/g)) {
        const url = (match[1] ?? "").replace(/["']/g, "");
        expect(url.startsWith("/assets/") || url.startsWith("data:"), `${file}: ${url}`).toBe(true);
      }
    }
    for (const file of files) {
      const content = await readClientFile(file);
      for (const host of ["fonts.googleapis", "fonts.gstatic", "@import url(http"]) {
        expect(content.includes(host), `${file} contains ${host}`).toBe(false);
      }
    }
    expect(files.some((name) => /^assets\/antonio-latin-700-normal-.*\.woff2$/.test(name))).toBe(true);
    expect(files.some((name) => /^assets\/hanken-grotesk-latin-wght-normal-.*\.woff2$/.test(name))).toBe(true);
  });

  it("publishes the favicon and home-screen icon", async () => {
    expect(await exists(join(CLIENT_DIR, "favicon.png"))).toBe(true);
    expect(await exists(join(CLIENT_DIR, "apple-touch-icon.png"))).toBe(true);
  });

  it("keeps the home page within its size budgets", async () => {
    const html = await readClientFile("index.html");
    const referenced = (pattern: RegExp): string[] =>
      [...new Set([...html.matchAll(pattern)].map((m) => (m[1] ?? "").replace(/^\//, "")))];
    let javascript = 0;
    for (const file of referenced(/"(\/assets\/[^"]+\.js)"/g)) {
      javascript += gzipSync(await readFile(join(CLIENT_DIR, file))).length;
    }
    expect(javascript, "initial JavaScript, gzip").toBeLessThanOrEqual(200 * KIB);

    // Fonts and images a first visit can download: every woff2 file (browsers skip the .woff
    // fallbacks), the desktop size of every texture (the larger of each pair), every <img> on the
    // page and the favicon. The apple-touch-icon is left out: iOS fetches it only when the page is
    // added to the Home Screen.
    let media = 0;
    for (const image of referenced(/<img [^>]*src="([^"]+)"/g)) {
      media += (await stat(join(CLIENT_DIR, image))).size;
    }
    for (const icon of referenced(/<link rel="icon" href="([^"]+)"/g)) {
      media += (await stat(join(CLIENT_DIR, icon))).size;
    }
    expect(referenced(/<img [^>]*src="([^"]+)"/g).length, "header wordmark counted").toBeGreaterThan(0);
    for (const sheet of referenced(/<link rel="stylesheet" href="([^"]+)"/g)) {
      const css = await readClientFile(sheet);
      const urls = new Set([...css.matchAll(/url\((\/assets\/[^)]+)\)/g)].map((m) => (m[1] ?? "").slice(1)));
      for (const url of urls) {
        if (url.endsWith(".woff2") || /-1800-[^/]+\.jpg$/.test(url)) {
          media += (await stat(join(CLIENT_DIR, url))).size;
        }
      }
    }
    expect(media, "initial fonts and images").toBeLessThanOrEqual(500 * KIB);
  });

  it("contains nothing from the local navigation review build", async () => {
    expect(await exists(join(CLIENT_DIR, "review"))).toBe(false);
    for (const file of await listFiles(CLIENT_DIR)) {
      const content = await readClientFile(file);
      expect(content.includes("review/navigation"), `${file} mentions review/navigation`).toBe(false);
      expect(content.includes("Navigation review"), `${file} mentions Navigation review`).toBe(false);
    }
  });

  it("ships no source maps", async () => {
    const maps = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".map"));
    expect(maps).toEqual([]);
  });

  it("no environment or server-only values reach the browser", async () => {
    const files = await listFiles(CLIENT_DIR);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const content = await readClientFile(file);
      for (const forbidden of FORBIDDEN_IN_BROWSER_OUTPUT) {
        expect(content.includes(forbidden), `${file} contains ${forbidden}`).toBe(false);
      }
    }
  });
});
