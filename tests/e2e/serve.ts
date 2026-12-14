import { resolve } from "node:path";
import { createStaticServer } from "./static-server.ts";

// Usage: node tests/e2e/serve.ts [dir] [port] [host]. The folder is relative to the repository root.
// The host defaults to this computer only (127.0.0.1). Pass 0.0.0.0 to let a phone on the same
// Wi-Fi open it for a physical-device check; stop the server (Ctrl+C) when done.
const REPO_ROOT = resolve(import.meta.dirname, "..", "..");
const CLIENT_DIR = resolve(REPO_ROOT, process.argv[2] ?? "build/client");
const PORT = Number(process.argv[3] ?? "4173");
const HOST = process.argv[4] ?? "127.0.0.1";

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65_535) {
  throw new Error(`Port must be a whole number from 1 to 65535, got "${process.argv[3] ?? ""}".`);
}

createStaticServer(CLIENT_DIR).listen(PORT, HOST, () => {
  console.log(`Serving ${CLIENT_DIR} at http://${HOST}:${String(PORT)}`);
  if (HOST === "0.0.0.0") {
    console.log("Open it from a phone on the same Wi-Fi at http://<this computer's IP address>:" + String(PORT));
  }
});
