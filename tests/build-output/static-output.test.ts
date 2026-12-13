import { access, readFile, readdir } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

// Run through `npm run test:build`, which builds first.
const CLIENT_DIR = join(import.meta.dirname, "..", "..", "build", "client");
const HOME_ROBOTS_META = '<meta name="robots" content="noindex, nofollow"/>';
const NOT_FOUND_ROBOTS_META = '<meta name="robots" content="noindex"/>';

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
    expect(html).toContain("<h1>Osborn Renovations</h1>");
    expect(html).toContain('<html lang="en">');
    expect(html).toContain(HOME_ROBOTS_META);
    expect(countRobotsMetas(html)).toBe(1);
  });

  it("not-found page is a root 404.html", async () => {
    const html = await readClientFile("404.html");
    expect(html).toContain("<h1>Page not found</h1>");
    expect(html).toContain('href="/"');
    expect(html).toContain(NOT_FOUND_ROBOTS_META);
    expect(countRobotsMetas(html)).toBe(1);
    expect(await exists(join(CLIENT_DIR, "404"))).toBe(false);
    expect(await exists(join(CLIENT_DIR, "__spa-fallback.html"))).toBe(false);
  });

  it("only approved HTML documents are emitted", async () => {
    const htmlFiles = (await listFiles(CLIENT_DIR)).filter((file) => file.endsWith(".html")).sort();
    expect(htmlFiles).toEqual(["404.html", "index.html"]);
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
