import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { finalizeStaticOutput } from "../../config/finalize-static-output.ts";

const NOT_FOUND_HTML = "<h1>Page not found</h1>";
const HOME_HTML = "<h1>Home</h1>";
const FALLBACK_HTML = "<div>spa fallback</div>";

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

describe("finalizeStaticOutput", () => {
  let clientDir: string;

  beforeEach(async () => {
    clientDir = await mkdtemp(join(tmpdir(), "osborn-client-"));
    await writeFile(join(clientDir, "index.html"), HOME_HTML);
    await writeFile(join(clientDir, "__spa-fallback.html"), FALLBACK_HTML);
  });

  afterEach(async () => {
    await rm(clientDir, { recursive: true, force: true });
  });

  async function addPrerenderedNotFound(): Promise<void> {
    await mkdir(join(clientDir, "404"));
    await writeFile(join(clientDir, "404", "index.html"), NOT_FOUND_HTML);
  }

  it("creates root 404.html from the prerendered not-found page", async () => {
    await addPrerenderedNotFound();

    await finalizeStaticOutput(clientDir);

    expect(await readFile(join(clientDir, "404.html"), "utf8")).toBe(NOT_FOUND_HTML);
    expect(await exists(join(clientDir, "404"))).toBe(false);
  });

  it("removes the SPA fallback", async () => {
    await addPrerenderedNotFound();

    await finalizeStaticOutput(clientDir);

    expect(await exists(join(clientDir, "__spa-fallback.html"))).toBe(false);
  });

  it("fails loudly when the not-found page was not prerendered", async () => {
    await expect(finalizeStaticOutput(clientDir)).rejects.toThrow("404/index.html");

    expect(await readFile(join(clientDir, "__spa-fallback.html"), "utf8")).toBe(FALLBACK_HTML);
    expect(await exists(join(clientDir, "404.html"))).toBe(false);
  });

  it("leaves other prerendered pages untouched", async () => {
    await addPrerenderedNotFound();

    await finalizeStaticOutput(clientDir);

    expect(await readFile(join(clientDir, "index.html"), "utf8")).toBe(HOME_HTML);
  });
});
