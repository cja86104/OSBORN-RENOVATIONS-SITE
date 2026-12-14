import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

/**
 * Local test server for the prerendered site in build/client.
 *
 * Emulates static hosting for browser tests only: files and clean-URL
 * directory indexes are served with 200; everything else gets the body of
 * 404.html with status 404. It is not evidence of Vercel's behaviour, which
 * is checked separately on a Vercel preview deployment.
 *
 * Runs directly under Node 24 type stripping, so it uses erasable TypeScript only.
 */

const CONTENT_TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function contentTypeFor(file: string): string {
  return CONTENT_TYPES[extname(file).toLowerCase()] ?? "application/octet-stream";
}

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/** Path without the query string, percent-decoded; null when the encoding is malformed. */
function decodePathname(rawUrl: string): string | null {
  const queryStart = rawUrl.indexOf("?");
  const rawPath = queryStart === -1 ? rawUrl : rawUrl.slice(0, queryStart);
  try {
    return decodeURIComponent(rawPath);
  } catch {
    return null;
  }
}

/** The file to serve for a decoded path, or null when nothing inside root matches. */
async function resolveFile(root: string, pathname: string): Promise<string | null> {
  const target = resolve(root, `.${pathname}`);
  if (target !== root && !target.startsWith(root + sep)) {
    return null;
  }
  // React Router prerenders pages as <path>/index.html only, so there is no "<path>.html" rule:
  // it would serve 404.html with status 200 at /404.
  const candidates = pathname.endsWith("/") ? [join(target, "index.html")] : [target, join(target, "index.html")];
  for (const candidate of candidates) {
    if (await isFile(candidate)) {
      return candidate;
    }
  }
  return null;
}

async function handle(root: string, req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const pathname = decodePathname(req.url ?? "/");
  const file = pathname === null ? null : await resolveFile(root, pathname);
  const status = file === null ? 404 : 200;
  const servedFile = file ?? join(root, "404.html");
  const body = await readFile(servedFile);

  res.writeHead(status, { "Content-Type": contentTypeFor(servedFile), "Content-Length": body.length });
  if (req.method === "HEAD") {
    res.end();
  } else {
    res.end(body);
  }
}

export function createStaticServer(rootDir: string): Server {
  const root = resolve(rootDir);
  return createServer((req, res) => {
    handle(root, req, res).catch((error: unknown) => {
      console.error("Static test server failed to answer", req.url, error);
      if (res.headersSent) {
        res.destroy();
        return;
      }
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
    });
  });
}
