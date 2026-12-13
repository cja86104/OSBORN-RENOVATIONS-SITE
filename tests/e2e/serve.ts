import { join } from "node:path";
import { createStaticServer } from "./static-server.ts";

const HOST = "127.0.0.1";
const PORT = 4173;
const CLIENT_DIR = join(import.meta.dirname, "..", "..", "build", "client");

createStaticServer(CLIENT_DIR).listen(PORT, HOST, () => {
  console.log(`Serving ${CLIENT_DIR} at http://${HOST}:${String(PORT)}`);
});
