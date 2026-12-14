import { request, type Server } from "node:http";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createStaticServer } from "../e2e/static-server.ts";

interface RawResponse {
  status: number;
  contentType: string | undefined;
  body: string;
}

let workDir: string;
let server: Server;
let port: number;

// Sends the path exactly as written; fetch() would normalize "../" before it reached the server.
function rawRequest(path: string, method = "GET"): Promise<RawResponse> {
  return new Promise((resolve, reject) => {
    const req = request({ host: "127.0.0.1", port, path, method }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk: string) => {
        body += chunk;
      });
      res.on("end", () => {
        resolve({ status: res.statusCode ?? 0, contentType: res.headers["content-type"], body });
      });
    });
    req.on("error", reject);
    req.end();
  });
}

beforeAll(async () => {
  workDir = await mkdtemp(join(tmpdir(), "osborn-server-"));
  const siteDir = join(workDir, "site");
  await mkdir(join(siteDir, "about"), { recursive: true });
  await mkdir(join(siteDir, "assets"));
  await writeFile(join(siteDir, "index.html"), "<h1>Osborn Renovations</h1>");
  await writeFile(join(siteDir, "404.html"), "<h1>Page not found</h1>");
  await writeFile(join(siteDir, "about", "index.html"), "<h1>About</h1>");
  await writeFile(join(siteDir, "assets", "app.js"), "export {};");
  await writeFile(join(siteDir, "assets", "granite.jpg"), "jpeg");
  await writeFile(join(siteDir, "assets", "antonio.woff"), "woff");
  await writeFile(join(siteDir, "assets", "antonio.woff2"), "woff2");
  // A secret-looking file just outside the served folder, for traversal attempts.
  await writeFile(join(workDir, "package.json"), '{ "name": "outside-root" }');

  server = createStaticServer(siteDir);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (address === null || typeof address === "string") {
    throw new Error("Static test server did not start on a TCP port");
  }
  port = address.port;
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
  await rm(workDir, { recursive: true, force: true });
});

describe("createStaticServer", () => {
  it("serves the home page at / as HTML", async () => {
    const res = await rawRequest("/");
    expect(res.status).toBe(200);
    expect(res.contentType).toBe("text/html; charset=utf-8");
    expect(res.body).toContain("<h1>Osborn Renovations</h1>");
  });

  it("serves a directory index for a clean URL", async () => {
    const res = await rawRequest("/about");
    expect(res.status).toBe(200);
    expect(res.body).toContain("<h1>About</h1>");
  });

  it("serves assets with their content type", async () => {
    const res = await rawRequest("/assets/app.js");
    expect(res.status).toBe(200);
    expect(res.contentType).toBe("text/javascript; charset=utf-8");
  });

  it("serves textures and fonts with the types real hosting uses", async () => {
    expect((await rawRequest("/assets/granite.jpg")).contentType).toBe("image/jpeg");
    expect((await rawRequest("/assets/antonio.woff")).contentType).toBe("font/woff");
    expect((await rawRequest("/assets/antonio.woff2")).contentType).toBe("font/woff2");
  });

  it("ignores the query string", async () => {
    const res = await rawRequest("/?utm_source=test");
    expect(res.status).toBe(200);
    expect(res.body).toContain("<h1>Osborn Renovations</h1>");
  });

  it("answers unknown paths with the 404 page and status 404", async () => {
    for (const path of ["/does-not-exist", "/services/kitchens/extra", "/404"]) {
      const res = await rawRequest(path);
      expect(res.status, path).toBe(404);
      expect(res.body, path).toContain("<h1>Page not found</h1>");
    }
  });

  it("never lists a folder that has no index page", async () => {
    for (const path of ["/assets", "/assets/"]) {
      const res = await rawRequest(path);
      expect(res.status, path).toBe(404);
      expect(res.body, path).toContain("<h1>Page not found</h1>");
    }
  });

  it("serves real HTML files by their exact name (pinned; see the Vercel preview checklist)", async () => {
    const notFoundFile = await rawRequest("/404.html");
    expect(notFoundFile.status).toBe(200);
    const indexFile = await rawRequest("/index.html");
    expect(indexFile.status).toBe(200);
    expect(indexFile.body).toContain("<h1>Osborn Renovations</h1>");
  });

  it("never serves files outside the served folder", async () => {
    for (const path of ["/../package.json", "/%2e%2e/package.json", "/..%2Fpackage.json", "/%2E%2E%2Fpackage.json"]) {
      const res = await rawRequest(path);
      expect(res.status, path).toBe(404);
      expect(res.body, path).not.toContain("outside-root");
    }
  });

  it("answers malformed URL encoding with 404", async () => {
    const res = await rawRequest("/%E0%A4%A");
    expect(res.status).toBe(404);
  });

  it("serves HEAD without a body", async () => {
    const res = await rawRequest("/", "HEAD");
    expect(res.status).toBe(200);
    expect(res.body).toBe("");
  });

  it("rejects other methods with 405", async () => {
    const res = await rawRequest("/", "POST");
    expect(res.status).toBe(405);
  });
});
