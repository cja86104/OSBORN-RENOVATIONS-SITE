import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { chromium } from "@playwright/test";
import { stillFor } from "../app/anatomy/stills.ts";
import { BEATS } from "../app/content/anatomy.ts";
import { createStaticServer } from "../tests/e2e/static-server.ts";

/**
 * Renders the Anatomy of a Build stills from the real 3D scene: one per beat, 720 × 600 and
 * 1440 × 1200 WebP with a transparent background, into public/anatomy/.
 *
 * Run after `npm run build:review` whenever the model changes: npm run stills
 * Optional: a path to a Chrome or Chromium executable (otherwise Playwright's own Chromium).
 * Runs directly under Node 24 type stripping, so it uses erasable TypeScript only.
 */
const ROOT = resolve(import.meta.dirname, "..");
const CLIENT = join(ROOT, "build-review", "client");
const OUT = join(ROOT, "public", "anatomy");
const PORT = 4175;
/** WebP quality: the large stills carry more detail, so they are compressed a little more to stay under 120 KiB. */
const QUALITY = { small: 0.8, large: 0.7 };
const browserPath = process.argv[2];

const server = createStaticServer(CLIENT);
await new Promise<void>((done) => server.listen(PORT, "127.0.0.1", done));
const browser = await chromium.launch(browserPath === undefined ? {} : { executablePath: browserPath });
try {
  await mkdir(OUT, { recursive: true });
  for (const [index, beat] of BEATS.entries()) {
    for (const wide of [false, true]) {
      const still = stillFor(beat.id, wide);
      const page = await browser.newPage({ viewport: { width: still.width, height: still.height }, deviceScaleFactor: 1 });
      await page.goto(`http://127.0.0.1:${String(PORT)}/review/anatomy?stage=${String(index)}`);
      await page.locator('[data-ready="true"]').waitFor({ timeout: 120_000 });
      const dataUrl = await page.locator("canvas").evaluate(
        (canvas, quality) => (canvas instanceof HTMLCanvasElement ? canvas.toDataURL("image/webp", quality) : ""),
        wide ? QUALITY.large : QUALITY.small,
      );
      const prefix = "data:image/webp;base64,";
      if (!dataUrl.startsWith(prefix)) {
        throw new Error(`No WebP from the canvas for ${beat.id} at ${String(still.width)} px.`);
      }
      const bytes = Buffer.from(dataUrl.slice(prefix.length), "base64");
      const file = join(OUT, `${beat.id}-${String(still.width)}.webp`);
      await writeFile(file, bytes);
      console.log(`${file}  ${(bytes.length / 1024).toFixed(1)} KiB`);
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
