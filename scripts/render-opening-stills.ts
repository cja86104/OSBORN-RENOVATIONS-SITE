import { writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "@playwright/test";
import { createStaticServer } from "../tests/e2e/static-server.ts";

/** After npm run build:review, run node scripts/render-opening-stills.ts.
 * Export only the opening variants; existing Anatomy stage stills are never overwritten. */
const ROOT = resolve(import.meta.dirname, "..");
const server = createStaticServer(join(ROOT, "build-review", "client"));
const sizes = [{ width: 720, height: 600, quality: 0.8 }, { width: 1440, height: 1200, quality: 0.7 }];
const output: { readonly path: string; readonly bytes: Buffer }[] = [];

await new Promise<void>((done, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", done);
});
try {
  const address = server.address();
  if (address === null || typeof address === "string") throw new Error("Review server has no port.");
  const browser = await chromium.launch();
  try {
    for (const { width, height, quality } of sizes) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      try {
        await page.goto(`http://127.0.0.1:${String(address.port)}/review/anatomy?view=opening`);
        await page.locator('[data-ready="true"]').waitFor({ timeout: 120_000 });
        const dataUrl = await page.locator("canvas").evaluate((canvas, settings) => {
          if (!(canvas instanceof HTMLCanvasElement) || canvas.width !== settings.width || canvas.height !== settings.height) throw new Error("Unexpected opening capture size.");
          return canvas.toDataURL("image/webp", settings.quality);
        }, { width, height, quality });
        const prefix = "data:image/webp;base64,";
        if (!dataUrl.startsWith(prefix)) throw new Error("Opening capture did not produce WebP.");
        const bytes = Buffer.from(dataUrl.slice(prefix.length), "base64");
        if (bytes.length > 68 * 1024) throw new Error(`Opening still exceeds its 68 KiB allowance: ${String(bytes.length)} bytes.`);
        output.push({ path: join(ROOT, "public", "anatomy", `opening-${String(width)}.webp`), bytes });
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
  for (const { path, bytes } of output) {
    await writeFile(path, bytes);
    console.log(`${path}: ${String(bytes.length)} bytes`);
  }
} finally {
  await new Promise<void>((done) => { server.close(() => { done(); }); });
}
