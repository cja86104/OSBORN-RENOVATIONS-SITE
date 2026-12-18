import type { Page } from "@playwright/test";
import { EXHIBITION, exhibitionCategory, type ExhibitionCategory, type ExhibitionPhoto } from "../../app/content/exhibition.ts";
import { WALL, wallPosition } from "../../app/content/work.ts";
import { VIEW, collectionBands, nearestTile, reelLayout, restingOffset, wallCamera, wallLayout } from "../../app/gallery/layout.ts";
import { expect, test } from "./fixtures.ts";

// The 3D wall on /work and /work/gallery/<collection> (desktop), and the viewer wherever the wall
// must not run: phones, reduced motion, no WebGL.

function collection(slug: string): ExhibitionCategory {
  const found = exhibitionCategory(slug);
  if (found === undefined) throw new Error(slug + " collection missing");
  return found;
}

/** The wall needs 4+ processor cores; test machines vary, so the page is told it has 8. */
const CAPABLE = `Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 8, configurable: true });`;

/** Records every WebGL context the page creates, from the first moment. */
const TRACK_WEBGL = `{
  const contexts = [];
  window.__wallContexts = contexts;
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
    const context = original.call(this, kind, ...rest);
    if ((kind === "webgl" || kind === "webgl2") && context !== null && !contexts.includes(context)) contexts.push(context);
    return context;
  };
}`;

async function openContexts(page: Page): Promise<number> {
  return page.evaluate(() => {
    const list: unknown = Reflect.get(window, "__wallContexts");
    if (!Array.isArray(list)) return -1;
    const contexts: unknown[] = list;
    return contexts.filter(
      (context) => (context instanceof WebGLRenderingContext || context instanceof WebGL2RenderingContext) && !context.isContextLost(),
    ).length;
  });
}

/** Notes every script file the page loads that holds three.js. */
function recordThreeChunks(page: Page): string[] {
  const chunks: string[] = [];
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (!url.pathname.startsWith("/assets/") || !url.pathname.endsWith(".js")) return;
    void response.text().then(
      (body) => {
        if (body.includes("WebGLRenderer")) chunks.push(url.pathname);
      },
      () => undefined,
    );
  });
  return chunks;
}

const stage = (page: Page) => page.locator("[data-wall]");
const label = (page: Page) => page.locator("[data-wall-label]");
const card = (page: Page) => page.locator("[data-wall-card]");

/** Clicks the wall beside any photo: near its left edge, in the part of it currently on screen. */
async function clickBesidePhotos(page: Page): Promise<void> {
  const box = await stage(page).boundingBox();
  if (box === null) throw new Error("wall not laid out");
  await page.mouse.click(box.x + 12, Math.max(box.y, 0) + 12);
}

async function openWall(page: Page, path = "/work"): Promise<void> {
  await page.addInitScript({ content: CAPABLE });
  await page.goto(path);
  await expect(stage(page)).toHaveAttribute("data-wall", "live", { timeout: 15000 });
}

/**
 * Where the first kitchen photo sits on screen when the wall has just started on /work: the same
 * layout and camera the wall uses.
 */
async function firstPhotoOnScreen(page: Page): Promise<{ x: number; y: number; id: string }> {
  const box = await stage(page).boundingBox();
  if (box === null) throw new Error("wall not laid out");
  const viewport = { width: box.width, height: box.height };
  const tiles = wallLayout(EXHIBITION);
  const [band] = collectionBands(tiles, EXHIBITION.map((item) => item.slug));
  const [first] = tiles;
  if (band === undefined || first === undefined) throw new Error("no photos");
  const camera = wallCamera(viewport);
  const scale = box.height / (2 * camera.z * Math.tan((VIEW.fov * Math.PI) / 360));
  return {
    x: box.x + box.width / 2 + (first.x - restingOffset(band, viewport)) * scale,
    y: box.y + box.height / 2 - (first.y - camera.y) * scale,
    id: first.photoId,
  };
}

test.describe("on a desktop", () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, "The wall runs from 56em wide; phones get the viewer (tested below).");
  });

  test("the wall replaces the viewer and names the collection in front", async ({ page }) => {
    await openWall(page);
    await expect(stage(page).locator("canvas")).toHaveCount(1);
    await expect(page.locator("[data-viewer-controls]")).toHaveCount(0);
    const first = collection("kitchens");
    await expect(label(page)).toContainText(first.name);
    await expect(label(page)).toContainText(String(first.photos.length));
    await expect(page.getByRole("navigation", { name: "Photo collections" }).locator('[aria-current="true"]')).toHaveText(first.name);
  });

  test("scrolling over the wall brings the next collection to the front", async ({ page }) => {
    await openWall(page);
    const box = await stage(page).boundingBox();
    if (box === null) throw new Error("wall not laid out");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 3);
    await expect(async () => {
      await page.mouse.wheel(0, 400);
      await expect(label(page)).toContainText(collection("bathrooms").name, { timeout: 500 });
    }).toPass({ timeout: 15000 });
  });

  test("a sideways two-finger swipe over the photos never moves the page, even at the ends", async ({ page }) => {
    await openWall(page);
    await stage(page).scrollIntoViewIfNeeded();
    const box = await stage(page).boundingBox();
    if (box === null) throw new Error("wall not laid out");
    await page.mouse.move(box.x + box.width / 2, Math.max(box.y, 0) + box.height * 0.4);
    // Mostly sideways, drifting a little down, as a trackpad swipe does.
    const swipe = async (dx: number, dy: number): Promise<void> => {
      for (let step = 0; step < 12; step += 1) {
        await page.mouse.wheel(dx, dy);
        await page.waitForTimeout(16);
      }
    };
    const scrollY = await page.evaluate(() => window.scrollY);
    // At the start of the wall, toward the start: nothing to slide, and the page must stay put.
    await swipe(-40, 12);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
    // Away from the start: the wall slides to the next collection; the page still stays put.
    await expect(async () => {
      await swipe(60, 12);
      await expect(label(page)).toContainText(collection("bathrooms").name, { timeout: 500 });
    }).toPass({ timeout: 15000 });
    expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
  });

  test("scrolling up at the start of the wall scrolls the page, so the wall never traps it", async ({ page }) => {
    await openWall(page);
    await stage(page).scrollIntoViewIfNeeded();
    const box = await stage(page).boundingBox();
    if (box === null) throw new Error("wall not laid out");
    await page.mouse.move(box.x + box.width / 2, Math.max(box.y, 0) + box.height * 0.4);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(0);
    await page.mouse.wheel(0, -200);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(scrollY);
  });

  test("the keyboard moves through photos in order, opens one and Esc returns focus (review focus 5)", async ({ page }) => {
    await openWall(page);
    const kitchens = collection("kitchens");
    const buttons = page.locator("button[data-wall-photo]");
    // One tab stop (the photo in front); the photo buttons follow the viewer's order, each named with its place.
    await expect(buttons).toHaveCount(EXHIBITION.reduce((sum, item) => sum + item.photos.length, 0));
    await expect(page.locator('button[data-wall-photo][tabindex="0"]')).toHaveCount(1);
    await buttons.first().focus();
    await page.keyboard.press("Home");
    await expect(buttons.first()).toBeFocused();
    const [first, second, third] = kitchens.photos;
    if (first === undefined || second === undefined || third === undefined) throw new Error("kitchens too short");
    await expect(buttons.first()).toHaveAttribute("data-wall-photo", first.id);
    await page.keyboard.press("ArrowRight");
    const secondButton = page.locator(`button[data-wall-photo="${second.id}"]`);
    await expect(secondButton).toBeFocused();
    await expect(secondButton).toContainText(wallPosition(kitchens.name, 2, kitchens.photos.length));
    await expect(secondButton).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(card(page)).toHaveAttribute("data-wall-card", second.id);
    await expect(card(page).getByRole("heading", { level: 2 })).toHaveText(second.label);
    await expect(card(page).getByText(second.caption, { exact: true })).toBeVisible();
    await expect(card(page).getByRole("link", { name: "Open full photograph" })).toHaveAttribute("href", second.large.src);
    await expect(page.getByRole("button", { name: WALL.close, exact: true })).toBeFocused();
    await expect(page).toHaveURL("/work?photo=" + second.id);
    await page.keyboard.press("ArrowRight");
    await expect(card(page)).toHaveAttribute("data-wall-card", third.id);
    await page.keyboard.press("Escape");
    await expect(card(page)).toHaveCount(0);
    await expect(secondButton).toBeFocused();
    await expect(page).toHaveURL("/work");
  });


  test("full photograph closes back into the same open wall photo", async ({ page }) => {
    const photo = collection("kitchens").photos[1];
    if (photo === undefined) throw new Error("kitchen collection too short");
    await openWall(page, "/work?photo=" + photo.id);
    const caption = card(page);
    await expect(caption).toHaveAttribute("data-wall-card", photo.id);
    const opener = caption.getByRole("link", { name: "Open full photograph" });
    await opener.click();
    const viewer = page.locator("dialog[open]");
    await expect(viewer).toBeVisible();
    await expect(viewer.locator("img")).toHaveAttribute("src", photo.large.src);
    await expect(viewer.getByRole("button", { name: "Close photograph" })).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("ArrowRight");
    await expect(caption).toHaveAttribute("data-wall-card", photo.id);
    await page.keyboard.press("Escape");
    await expect(viewer).toHaveCount(0);
    await expect(caption).toHaveAttribute("data-wall-card", photo.id);
    await expect(opener).toBeFocused();
    await expect(page).toHaveURL("/work?photo=" + photo.id);
    await opener.click();
    await viewer.getByRole("button", { name: "Close photograph" }).click();
    await expect(viewer).toHaveCount(0);
    await expect(caption).toHaveAttribute("data-wall-card", photo.id);
    await caption.getByRole("button", { name: WALL.close, exact: true }).click();
    await expect(caption).toHaveCount(0);
  });

  test("the Filmstrip toggle turns the wall into a reel and back", async ({ page }) => {
    await openWall(page);
    const filmstrip = page.getByRole("button", { name: WALL.reel, exact: true });
    const wall = page.getByRole("button", { name: WALL.wall, exact: true });
    await expect(wall).toHaveAttribute("aria-pressed", "true");
    await filmstrip.click();
    await expect(filmstrip).toHaveAttribute("aria-pressed", "true");
    await expect(stage(page)).toHaveAttribute("data-wall-mode", "reel");
    // The reel names the photo in front, with its place in its collection.
    await expect(label(page)).toContainText(collection("kitchens").name + " · Photo");
    await wall.click();
    await expect(stage(page)).toHaveAttribute("data-wall-mode", "wall");
    await expect(label(page)).toContainText(collection("kitchens").name);
  });

  test("a shared link to a photo in a later collection opens the wall on that photo (review focus 4)", async ({ page }) => {
    const basements = collection("basements");
    // The third photo, and the last one (whose column sits nearest the next collection).
    const cases: readonly (readonly [number, ExhibitionPhoto | undefined])[] = [
      [3, basements.photos[2]],
      [basements.photos.length, basements.photos.at(-1)],
    ];
    for (const [index, chosen] of cases) {
      if (chosen === undefined) throw new Error("basements too short");
      await openWall(page, "/work/gallery/basements?photo=" + chosen.id);
      await expect(card(page)).toHaveAttribute("data-wall-card", chosen.id);
      await expect(card(page)).toContainText(wallPosition(basements.name, index, basements.photos.length));
      await expect(page).toHaveURL("/work/gallery/basements?photo=" + chosen.id);
      await page.getByRole("button", { name: WALL.close, exact: true }).click();
      await expect(card(page)).toHaveCount(0);
      await expect(label(page)).toContainText(basements.name);
    }
  });

  test("a click on a photo opens it; a click on the wall beside it closes it", async ({ page }) => {
    await openWall(page);
    await page.waitForTimeout(1500);
    const target = await firstPhotoOnScreen(page);
    await page.mouse.click(target.x, target.y);
    await expect(card(page)).toHaveAttribute("data-wall-card", target.id);
    await expect(page).toHaveURL("/work?photo=" + target.id);
    await clickBesidePhotos(page);
    await expect(card(page)).toHaveCount(0);
    await expect(page).toHaveURL("/work");
  });

  test("hovering a photo moves no other photo, on the wall or in the filmstrip", async ({ page }) => {
    await openWall(page);
    const canvas = stage(page).locator("canvas");
    const wall = wallLayout(EXHIBITION);
    const reel = reelLayout(EXHIBITION);
    const [band] = collectionBands(wall, EXHIBITION.map((item) => item.slug));
    if (band === undefined) throw new Error("No collection to test");

    for (const mode of [WALL.wall, WALL.reel]) {
      await page.getByRole("button", { name: mode, exact: true }).click();
      await stage(page).scrollIntoViewIfNeeded();
      const box = await canvas.boundingBox();
      if (box === null) throw new Error("wall not laid out");
      const top = Math.max(box.y, 0);
      const farSide = { x: box.x, y: top, width: box.width * 0.25, height: box.height * 0.6 };
      const nearSide = { x: box.x + box.width * 0.5, y: top, width: box.width * 0.5, height: box.height * 0.6 };
      await page.mouse.move(box.x + box.width / 2, box.y + box.height + 40);

      // The switch starts a real, eased layout transition. On a slower GPU the old fixed
      // 1.5-second wait captured the reel mid-transition. Wait for the renderer itself to
      // finish (including texture-triggered redraws), not for an assumed duration.
      await page.waitForLoadState("networkidle");
      await expect(canvas).toHaveAttribute("data-wall-motion", "settled", { timeout: 15000 });

      const viewport = { width: box.width, height: box.height };
      const camera = wallCamera(viewport);
      const scale = box.height / (2 * camera.z * Math.tan((VIEW.fov * Math.PI) / 360));
      const wallOffset = restingOffset(band, viewport);
      const front = nearestTile(wall, wallOffset);
      const reelFront = reel.find((tile) => tile.photoId === front.photoId);
      if (reelFront === undefined) throw new Error("Front photo missing from the reel");
      const offset = mode === WALL.wall ? wallOffset : reelFront.x;
      // Aim at an actual photo's centre on the right, rather than a percentage of the wall
      // that can fall in the gap between two photos. Use the same layout and camera as the renderer.
      const points = (mode === WALL.wall ? wall : reel).map((tile) => ({
        x: box.x + box.width / 2 + (tile.x - offset) * scale,
        y: box.y + box.height / 2 - (tile.y - camera.y) * scale,
      }));
      const target = points.find((point) =>
        point.x > box.x + box.width * 0.6 && point.x < box.x + box.width * 0.9 &&
        point.y > top + box.height * 0.25 && point.y < top + box.height * 0.55,
      );
      if (target === undefined) throw new Error("No visible right-side photo to hover");

      const before = await page.screenshot({ clip: farSide });
      const nearBefore = await page.screenshot({ clip: nearSide });
      await page.mouse.move(target.x, target.y);
      await expect(canvas).toHaveCSS("cursor", "pointer");
      await expect(canvas).toHaveAttribute("data-wall-motion", "settled", { timeout: 15000 });
      const after = await page.screenshot({ clip: farSide });
      const nearAfter = await page.screenshot({ clip: nearSide });
      // The hover must actually affect the nearby image; exact equality on the far side still
      // proves unrelated photos do not move. A missed hover cannot pass this check.
      expect(nearAfter.equals(nearBefore), mode + " hovered side").toBe(false);
      expect(after.equals(before), mode + " untouched side").toBe(true);
    }
  });

  test("a right-click on a photo does not open it", async ({ page }) => {
    await openWall(page);
    await page.waitForTimeout(1500);
    const target = await firstPhotoOnScreen(page);
    await page.mouse.click(target.x, target.y, { button: "right" });
    await page.waitForTimeout(500);
    await expect(card(page)).toHaveCount(0);
  });

  test("closing with a click on the wall returns keyboard focus to the photo's button", async ({ page }) => {
    await openWall(page);
    const stopId = await page.locator('button[data-wall-photo][tabindex="0"]').getAttribute("data-wall-photo");
    const first = page.locator(`button[data-wall-photo="${String(stopId)}"]`);
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("button", { name: WALL.close, exact: true })).toBeFocused();
    await clickBesidePhotos(page);
    await expect(card(page)).toHaveCount(0);
    await expect(first).toBeFocused();
  });

  test("Esc closes the open photo even from the photo list", async ({ page }) => {
    const chosen = collection("kitchens").photos[3];
    if (chosen === undefined) throw new Error("kitchens too short");
    await openWall(page, "/work?photo=" + chosen.id);
    await expect(card(page)).toHaveAttribute("data-wall-card", chosen.id);
    await page.locator('button[data-wall-photo][tabindex="0"]').focus();
    await page.keyboard.press("Escape");
    await expect(card(page)).toHaveCount(0);
  });

  test("choosing another collection while a photo is open closes it and moves the tab stop there", async ({ page }) => {
    const kitchens = collection("kitchens");
    const basements = collection("basements");
    const open = kitchens.photos[1];
    if (open === undefined) throw new Error("kitchens too short");
    await openWall(page, "/work/gallery/kitchens?photo=" + open.id);
    await expect(card(page)).toHaveAttribute("data-wall-card", open.id);
    await page.getByRole("navigation", { name: "Photo collections" }).getByRole("link", { name: basements.name, exact: true }).click();
    await expect(page).toHaveURL("/work/gallery/basements");
    await expect(card(page)).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(basements.name);
    await expect(label(page)).toContainText(basements.name);
    await page.waitForTimeout(500);
    await expect(page).toHaveURL("/work/gallery/basements");
    // The tab stop moved with the wall: a basements photo, not the kitchen photo that was open.
    const stop = await page.locator('button[data-wall-photo][tabindex="0"]').getAttribute("data-wall-photo");
    expect(basements.photos.some((photo) => photo.id === stop), String(stop)).toBe(true);
  });

  test("a photo that fails to download is tried again, and the others keep loading", async ({ page }) => {
    const second = collection("kitchens").photos[1];
    if (second === undefined) throw new Error("kitchens too short");
    let attempts = 0;
    await page.route("**" + second.thumbnail.src, async (route) => {
      if (route.request().resourceType() !== "fetch") return route.continue();
      attempts += 1;
      if (attempts === 1) return route.fulfill({ status: 503, body: "" });
      return route.continue();
    });
    const loaded = new Set<string>();
    page.on("requestfinished", (request) => {
      if (request.resourceType() === "fetch") loaded.add(new URL(request.url()).pathname);
    });
    await openWall(page);
    await expect.poll(() => attempts, { timeout: 15000 }).toBeGreaterThanOrEqual(2);
    // Every other kitchen thumbnail arrived meanwhile.
    for (const photo of collection("kitchens").photos) {
      if (photo.id !== second.id) expect(loaded.has(photo.thumbnail.src), photo.id).toBe(true);
    }
  });

  test("leaving mid-stream releases the graphics context and stops loading photos (review focus 3)", async ({ page }) => {
    await page.addInitScript({ content: TRACK_WEBGL });
    // Hold the wall's photo downloads so some are still on their way when the visitor leaves.
    const pending = new Set<string>();
    await page.route("**/work/gallery/**", async (route) => {
      if (route.request().resourceType() !== "fetch") return route.continue();
      pending.add(route.request().url());
      await new Promise((resolve) => setTimeout(resolve, 4000));
      await route.continue().catch(() => undefined);
    });
    let left = false;
    const late: string[] = [];
    page.on("request", (request) => {
      if (left && new URL(request.url()).pathname.startsWith("/work/gallery/")) late.push(request.url());
    });
    await openWall(page);
    expect(await openContexts(page)).toBeGreaterThan(0);
    expect(pending.size).toBeGreaterThan(0);
    await page.locator("footer").getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);
    left = true;
    await expect.poll(() => openContexts(page)).toBe(0);
    await page.waitForTimeout(1500);
    expect(late).toEqual([]);
  });

  test("opening, stepping, closing and the filmstrip raise no graphics errors", async ({ page }) => {
    const glMessages: string[] = [];
    page.on("console", (message) => {
      if (/GL_INVALID|INVALID_|detached/i.test(message.text())) glMessages.push(message.text());
    });
    await openWall(page);
    const stopId = await page.locator('button[data-wall-photo][tabindex="0"]').getAttribute("data-wall-photo");
    await page.locator(`button[data-wall-photo="${String(stopId)}"]`).focus();
    await page.keyboard.press("Enter");
    await expect(card(page)).toHaveCount(1);
    await page.waitForTimeout(800);
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(800);
    await page.keyboard.press("Escape");
    await expect(card(page)).toHaveCount(0);
    await page.waitForTimeout(800);
    await page.getByRole("button", { name: WALL.reel, exact: true }).click();
    await page.waitForTimeout(1500);
    await page.getByRole("button", { name: WALL.wall, exact: true }).click();
    await page.waitForTimeout(1500);
    expect(glMessages).toEqual([]);
  });

  test("losing the graphics context falls back to the viewer", async ({ page }) => {
    await openWall(page);
    await page.evaluate(() => {
      const canvas = document.querySelector("[data-wall] canvas");
      if (!(canvas instanceof HTMLCanvasElement)) throw new Error("no wall canvas");
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    });
    await expect(page.locator("[data-viewer-controls]")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("if the wall cannot start after the device check, the viewer shows", async ({ page, pageProblems }) => {
    // The device check's own probe gets a context; the wall's renderer is refused one.
    await page.addInitScript({
      content: `${CAPABLE}
        let probed = false;
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
          if (kind !== "webgl" && kind !== "webgl2") return original.call(this, kind, ...rest);
          if (!probed && kind === "webgl2") {
            probed = true;
            return original.call(this, kind, ...rest);
          }
          return null;
        };`,
    });
    await page.goto("/work");
    await expect(page.locator("[data-viewer-controls]")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    // three.js logs the refused context before the page falls back: expected here, and only here.
    const expected = pageProblems.filter((problem) => problem.includes("Error creating WebGL context"));
    pageProblems.splice(0, pageProblems.length, ...pageProblems.filter((problem) => !expected.includes(problem)));
  });

  test("starting the wall never freezes the page for more than half a second", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Measured in Chromium only.");
    await page.addInitScript({
      content: `{
        let last = performance.now();
        let longest = 0;
        const tick = (now) => {
          longest = Math.max(longest, now - last);
          last = now;
          window.__wallLongestGap = longest;
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }`,
    });
    await openWall(page);
    await page.waitForTimeout(2500);
    const longest = await page.evaluate(() => {
      const value: unknown = Reflect.get(window, "__wallLongestGap");
      return typeof value === "number" ? value : Number.NaN;
    });
    test.info().annotations.push({ type: "longest pause", description: `${longest.toFixed(0)} ms` });
    expect(longest).toBeLessThanOrEqual(500);
  });
});

test.describe("on a touch screen wide enough for the wall", () => {
  test.use({ hasTouch: true });

  test("a tap on a photo opens that photo", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones get the viewer.");
    await openWall(page);
    await page.waitForTimeout(1500);
    const target = await firstPhotoOnScreen(page);
    await page.touchscreen.tap(target.x, target.y);
    await expect(card(page)).toHaveAttribute("data-wall-card", target.id);
  });

  test("a one-finger slide only slides the wall: no zoom, no photo opened", async ({ page, isMobile, browserName }) => {
    test.skip(isMobile || browserName !== "chromium", "Real touch input is sent through Chromium.");
    await openWall(page);
    await stage(page).scrollIntoViewIfNeeded();
    const box = await stage(page).boundingBox();
    if (box === null) throw new Error("wall not laid out");
    const cdp = await page.context().newCDPSession(page);
    const y = Math.max(box.y, 0) + box.height * 0.4;
    const touch = async (type: "touchStart" | "touchMove" | "touchEnd", x: number): Promise<void> => {
      await cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1 }] });
    };
    await expect(async () => {
      // Slide right to left across most of the wall, a step at a time.
      await touch("touchStart", box.x + box.width * 0.85);
      for (let step = 1; step <= 20; step += 1) await touch("touchMove", box.x + box.width * (0.85 - step * 0.035));
      await touch("touchEnd", 0);
      await expect(label(page)).toContainText(collection("bathrooms").name, { timeout: 1000 });
    }).toPass({ timeout: 15000 });
    expect(await page.evaluate(() => window.visualViewport?.scale ?? 1)).toBe(1);
    await expect(card(page)).toHaveCount(0);
  });
});

test.describe("where the wall must not run, the viewer shows at once with no 3D download (review focus 2)", () => {
  test("on a phone", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Phone layout only.");
    const chunks = recordThreeChunks(page);
    await page.addInitScript({ content: CAPABLE });
    await page.goto("/work");
    await expect(page.locator("[data-viewer-controls]")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.waitForTimeout(1000);
    expect(chunks).toEqual([]);
  });

  test("with reduced motion", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones never get the wall.");
    const chunks = recordThreeChunks(page);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript({ content: CAPABLE });
    await page.goto("/work");
    await expect(page.locator("[data-viewer-controls]")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.waitForTimeout(1000);
    expect(chunks).toEqual([]);
  });

  test("without WebGL", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones never get the wall.");
    const chunks = recordThreeChunks(page);
    await page.addInitScript({
      content: `${CAPABLE}
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
          return kind === "webgl" || kind === "webgl2" ? null : original.call(this, kind, ...rest);
        };`,
    });
    await page.goto("/work");
    await expect(page.locator("[data-viewer-controls]")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    await page.waitForTimeout(1000);
    expect(chunks).toEqual([]);
  });
});
