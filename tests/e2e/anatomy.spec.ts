import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

const STAGES = ["Foundation", "Framing", "Roof & walls", "Systems", "Finishes", "Complete"];

test("each stage button scrolls to its stage and marks itself current", async ({ page }) => {
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  for (const name of ["Systems", "Framing", "Complete"]) {
    const button = stages.getByRole("button", { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-current", "step");
    await expect(stages.locator('[aria-current="step"]')).toHaveCount(1);
  }
});

test("the stage buttons are reachable by keyboard with a visible focus ring", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit's Tab skips buttons unless the user turns on full keyboard access.");
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Foundation", exact: true }).focus();
  for (const name of STAGES.slice(1)) {
    await page.keyboard.press("Tab");
    const button = stages.getByRole("button", { name, exact: true });
    await expect(button).toBeFocused();
    const outline = await button.evaluate((element) => getComputedStyle(element).outlineStyle);
    expect(outline).not.toBe("none");
  }
});

test("the blueprint drawing shows before any 3D", async ({ page }) => {
  // Hold the 3D back: with a graphics card it can be up before the first check, which replaces the drawing.
  await page.route(ENGINE_CHUNK, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await route.continue();
  });
  await page.goto("/");
  const anatomy = page.locator("#anatomy-of-a-build");
  await expect(anatomy.locator("[data-anatomy]")).not.toHaveAttribute("data-anatomy", "live");
  await expect(anatomy.getByRole("img", { name: "Blueprint of the house" })).toBeVisible();
  await expect(anatomy.getByText("Illustration, not an Osborn project", { exact: true })).toBeVisible();
});

for (const width of [320, 390, 768, 1280]) {
  test(`no sideways scrolling at ${String(width)}px through the Anatomy of a Build`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Build stages" }).getByRole("button", { name: "Systems", exact: true }).click();
    await expectNoHorizontalOverflow(page);
  });
}

for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }]) {
  test(`the model stays below the reading pane through stage jumps at ${String(size.width)}x${String(size.height)}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const anatomy = page.locator("#anatomy-of-a-build");
    const stage = anatomy.locator("[data-anatomy]");
    const chapters = anatomy.locator("[data-stage-chapter]");
    const stages = anatomy.getByRole("navigation", { name: "Build stages" });
    const jumps: readonly (readonly [number, string])[] = [[0, "Foundation"], [3, "Systems"], [5, "Complete"], [1, "Framing"]];
    for (const [index, name] of jumps) {
      const button = stages.getByRole("button", { name, exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-current", "step");
      await expect.poll(async () => {
        const box = await stage.boundingBox();
        const heading = await chapters.nth(index).locator("h3").boundingBox();
        if (box === null || heading === null) return false;
        return Math.abs(box.y + box.height - size.height) < 3 && heading.y >= 0 && heading.y + heading.height < box.y;
      }).toBe(true);
    }
    // Natural scrolling must reveal the rest of a long chapter above the stage.
    const detail = chapters.nth(1).locator("dd").last();
    await detail.evaluate((element) => { scrollBy(0, element.getBoundingClientRect().top - 20); });
    const detailBox = await detail.boundingBox();
    const stageBox = await stage.boundingBox();
    expect(detailBox?.y).toBeGreaterThanOrEqual(0);
    expect((detailBox?.y ?? Infinity) + (detailBox?.height ?? Infinity)).toBeLessThan(stageBox?.y ?? 0);
    const link = chapters.nth(1).getByRole("link").last();
    await link.focus();
    await expect(link).toBeFocused();
    await expect.poll(async () => {
      const focused = await link.boundingBox();
      const visual = await stage.boundingBox();
      return focused !== null && visual !== null && focused.y >= 0 && focused.y + focused.height < visual.y;
    }).toBe(true);
    await anatomy.evaluate((element) => { scrollBy(0, element.getBoundingClientRect().bottom); });
    await expect.poll(async () => (await stage.boundingBox())?.y ?? Infinity).toBeLessThan(0);
    await expectNoHorizontalOverflow(page);
  });
}

test("phone systems labels and the graphic controls have their own space", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(size);
    await page.goto("/");
    const stage = page.locator("[data-anatomy]");
    const stages = stage.getByRole("navigation", { name: "Build stages" });
    await stages.getByRole("button", { name: "Systems", exact: true }).click();
    await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
    await expect.poll(async () => modelProgress(page), { timeout: 10000 }).toBeGreaterThan(3.45);
    const graphic = await stage.locator("canvas").boundingBox();
    const toggle = await stage.getByRole("button", { name: "Show stills" }).boundingBox();
    const navigation = await stages.boundingBox();
    const caption = await stage.getByText("Illustration, not an Osborn project", { exact: true }).boundingBox();
    const overlaps = (a: typeof graphic, b: typeof graphic): boolean => a !== null && b !== null &&
      a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
    expect(graphic).not.toBeNull();
    expect(toggle).not.toBeNull();
    expect(navigation).not.toBeNull();
    expect(caption).not.toBeNull();
    expect(overlaps(graphic, toggle)).toBe(false);
    expect(overlaps(graphic, navigation)).toBe(false);
    expect(overlaps(graphic, caption)).toBe(false);
    expect(overlaps(caption, toggle)).toBe(false);
    const labelBoxes = await stage.locator("[aria-hidden='true'] > span").evaluateAll((labels) => labels.map((label) => {
      const { x, y, width, height } = label.getBoundingClientRect();
      return { x, y, width, height };
    }));
    expect(labelBoxes).toHaveLength(3);
    for (let index = 0; index < labelBoxes.length; index++) {
      for (const other of labelBoxes.slice(index + 1)) {
        expect(overlaps(labelBoxes[index] ?? null, other)).toBe(false);
      }
    }
  }
});

test("desktop chapters follow their content rather than each occupying an entire screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const anatomy = page.locator("#anatomy-of-a-build");
  const chapters = anatomy.locator("article");
  await expect(chapters).toHaveCount(7);
  for (const chapter of await chapters.all()) {
    await expect(chapter.locator("dt")).toHaveCount(3);
    const box = await chapter.boundingBox();
    expect(box?.height).toBeLessThan(800);
  }
  await anatomy.getByRole("navigation", { name: "Build stages" }).getByRole("button", { name: "Systems", exact: true }).click();
  await expect.poll(async () => (await anatomy.locator("[data-anatomy]").boundingBox())?.y ?? Infinity).toBeCloseTo(0, 0);
});

for (const width of [1440, 390, 320]) {
  test(`each chapter keeps its sawdust to itself and its words readable at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const chapters = page.locator("#anatomy-of-a-build article");
    await expect(chapters).toHaveCount(7);
    // The stage would cover the chapters on phones.
    await page.addStyleTag({ content: "[data-anatomy] { visibility: hidden !important; } #anatomy-of-a-build article * { color: transparent !important; }" });
    for (const chapter of await chapters.all()) {
      const picture = chapter.locator("img");
      await picture.evaluate(async (element) => {
        if (!(element instanceof HTMLImageElement)) throw new Error("sawdust is not an image");
        element.loading = "eager";
        await element.decode();
      });
      const own = await chapter.evaluate((element) => {
        const layer = element.querySelector("img")?.parentElement;
        if (!layer) throw new Error("sawdust layer missing");
        const [a, b] = [element.getBoundingClientRect(), layer.getBoundingClientRect()];
        return { clipped: getComputedStyle(layer).overflow, inside: b.top >= a.top - 1 && b.bottom <= a.bottom + 1 };
      });
      expect(own).toEqual({ clipped: "hidden", inside: true });
      // The words are transparent, so the picture holds only what is behind them.
      const shot = (await chapter.screenshot()).toString("base64");
      const readings = await chapter.evaluate(async (element, data) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        if (context === null) throw new Error("no 2D canvas");
        context.drawImage(image, 0, 0);
        const box = element.getBoundingClientRect();
        const scale = canvas.width / box.width;
        const linear = (value: number): number => (value / 255 <= 0.03928 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4);
        const light = (r: number, g: number, b: number): number => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
        const chalk = light(240, 239, 235);
        return [...element.querySelectorAll("p, h3, dt, dd, a")].flatMap((words) => {
          const range = document.createRange();
          range.selectNodeContents(words);
          return [...range.getClientRects()].filter((line) => line.width >= 1 && line.height >= 1).map((line) => {
            const pixels = context.getImageData((line.x - box.x) * scale, (line.y - box.y) * scale, Math.ceil(line.width * scale), Math.ceil(line.height * scale)).data;
            const levels: number[] = [];
            for (let i = 0; i < pixels.length; i += 4) levels.push(light(pixels[i] ?? 0, pixels[i + 1] ?? 0, pixels[i + 2] ?? 0));
            levels.sort((x, y) => x - y);
            // The brightest twentieth of a line may be a passing fleck; the rest must meet WCAG AA.
            const behind = levels[Math.floor(levels.length * 0.95)] ?? 1;
            return { words: words.textContent.slice(0, 40), large: words.tagName === "H3", contrast: (chalk + 0.05) / (behind + 0.05) };
          });
        });
      }, shot);
      expect(readings.length).toBeGreaterThan(5);
      for (const reading of readings) {
        expect(reading.contrast, reading.words).toBeGreaterThanOrEqual(reading.large ? 3 : 4.5);
      }
    }
  });
}

/** The lazily loaded 3D code (three.js and the scene) is one chunk named after its entry module. */
const ENGINE_CHUNK = "**/assets/engine-*.js";

async function scrollToSection(page: import("@playwright/test").Page): Promise<void> {
  await page.getByRole("heading", { level: 2, name: "From the ground up." }).scrollIntoViewIfNeeded();
}

/** Records every WebGL context the page creates (three.js and any capability check), from the first moment. */
const TRACK_WEBGL = `{
  const contexts = [];
  window.__anatomyContexts = contexts;
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
    const context = original.call(this, kind, ...rest);
    if ((kind === "webgl" || kind === "webgl2") && context !== null && !contexts.includes(context)) {
      contexts.push(context);
    }
    return context;
  };
}`;

/** How many WebGL contexts the page has created, and how many are still open (not lost or released). */
async function webglContexts(page: import("@playwright/test").Page): Promise<{ created: number; open: number }> {
  return page.evaluate(() => {
    const list: unknown = Reflect.get(window, "__anatomyContexts");
    if (!Array.isArray(list)) {
      return { created: -1, open: -1 };
    }
    const contexts: unknown[] = list;
    const open = contexts.filter(
      (context) =>
        (context instanceof WebGLRenderingContext || context instanceof WebGL2RenderingContext) && !context.isContextLost(),
    ).length;
    return { created: contexts.length, open };
  });
}

/** From now on, notes any moment the stage claims the 3D is live while it holds no canvas. */
async function watchForEmptyLive(page: import("@playwright/test").Page): Promise<void> {
  await page.locator("[data-anatomy]").evaluate((stage) => {
    Reflect.set(window, "__anatomyEmptyLive", false);
    const check = (): void => {
      if (stage.getAttribute("data-anatomy") === "live" && stage.querySelector("canvas") === null) {
        Reflect.set(window, "__anatomyEmptyLive", true);
      }
    };
    new MutationObserver(check).observe(stage, { attributes: true, childList: true, subtree: true });
  });
}

async function sawEmptyLive(page: import("@playwright/test").Page): Promise<boolean> {
  return page.evaluate(() => Reflect.get(window, "__anatomyEmptyLive") === true);
}

/** The build progress the 3D model is drawn at (0–6), written by the engine after every frame. */
async function modelProgress(page: import("@playwright/test").Page): Promise<number> {
  const value = await page.locator("[data-anatomy] [data-progress]").getAttribute("data-progress");
  return value === null ? Number.NaN : Number(value);
}

test("the 3D starts when the visitor reaches it, with exactly one canvas", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(stage.locator("canvas")).toHaveCount(1);
});

test("a stage jump in the middle of a move settles on the chosen stage (Review Focus 1)", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Systems", exact: true }).click();
  await stages.getByRole("button", { name: "Foundation", exact: true }).click();
  await expect(stages.getByRole("button", { name: "Foundation", exact: true })).toHaveAttribute("aria-current", "step");
  await page.waitForTimeout(1500);
  await expect(stages.locator('[aria-current="step"]')).toHaveText("Foundation");
  // The model itself, not only the button, settles on Foundation (stage 0).
  await expect.poll(async () => Math.floor(await modelProgress(page)), { timeout: 10000 }).toBe(0);
});

test("turning the phone keeps the 3D filling its stage without sideways scrolling (Review Focus 2)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  for (const size of [{ width: 844, height: 390 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(400);
    const fits = await stage.evaluate((element) => {
      const canvas = element.querySelector("canvas");
      const parent = canvas?.parentElement;
      if (!canvas || !parent) {
        return false;
      }
      const box = canvas.getBoundingClientRect();
      const host = parent.getBoundingClientRect();
      return Math.abs(box.width - host.width) < 2 && Math.abs(box.height - host.height) < 2;
    });
    expect(fits).toBe(true);
    await expectNoHorizontalOverflow(page);
  }
});

test("leaving the home page before the 3D arrives leaves nothing behind (Review Focus 3)", async ({ page }) => {
  await page.addInitScript({ content: TRACK_WEBGL });
  await page.route(ENGINE_CHUNK, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await route.continue();
  });
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  const atLeaving = await webglContexts(page);
  await page.waitForTimeout(2500);
  // The 3D code arrived after the visitor left: it must not have created a renderer (a new context).
  const later = await webglContexts(page);
  expect(later.created).toBe(atLeaving.created);
  expect(later.open).toBe(0);
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.goBack();
  await scrollToSection(page);
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(page.locator("canvas")).toHaveCount(1);
});

test("arriving part-way down the section shows the right stage when the 3D starts (Review Focus 4)", async ({ page }) => {
  await page.route(ENGINE_CHUNK, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Finishes", exact: true }).click();
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(stages.locator('[aria-current="step"]')).toHaveText("Finishes");
  await expect.poll(async () => Math.floor(await modelProgress(page)), { timeout: 10000 }).toBe(4);
});

test("a layout change without scrolling still updates the build progress (Review Focus 4)", async ({ page }) => {
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Systems", exact: true }).click();
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect.poll(async () => Math.floor(await modelProgress(page)), { timeout: 10000 }).toBe(3);
  // Wait until the model has settled, so only the layout change can move it.
  let settled = Number.NaN;
  await expect
    .poll(
      async () => {
        const previous = settled;
        await page.waitForTimeout(400);
        settled = await modelProgress(page);
        return settled === previous;
      },
      { timeout: 15000 },
    )
    .toBe(true);
  const scrollBefore = await page.evaluate(() => scrollY);
  // Content above the section grows, as when the opening's text rewraps after the fonts load.
  // Scroll anchoring off, so the browser sends no scroll event and the page does not move.
  await page.addStyleTag({
    content: 'html, body { overflow-anchor: none; } main::before { content: ""; display: block; height: 30vh; }',
  });
  expect(await page.evaluate(() => scrollY)).toBe(scrollBefore);
  await expect.poll(async () => modelProgress(page), { timeout: 10000 }).not.toBe(settled);
});

test("a stage button tells screen readers which stage is showing", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page);
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Systems", exact: true }).click();
  await expect(page.locator("[data-anatomy]").getByRole("status")).toHaveText("Showing: Systems");
});

test.describe("on a sharp screen", () => {
  test.use({ deviceScaleFactor: 2 });

  test("the 3D is drawn at the screen's sharpness without stretching, and lighter on a phone-sized window (Review Focus 2)", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    await scrollToSection(page);
    const stage = page.locator("[data-anatomy]");
    await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
    const drawn = (): Promise<{ ratio: number; bufferAspect: number; boxAspect: number }> =>
      stage.locator("canvas").evaluate((canvas) => {
        if (!(canvas instanceof HTMLCanvasElement)) {
          return { ratio: 0, bufferAspect: 0, boxAspect: 0 };
        }
        return {
          ratio: canvas.width / canvas.clientWidth,
          bufferAspect: canvas.width / canvas.height,
          boxAspect: canvas.clientWidth / canvas.clientHeight,
        };
      });
    const wide = await drawn();
    expect(wide.ratio).toBeCloseTo(2, 1);
    expect(Math.abs(wide.bufferAspect - wide.boxAspect)).toBeLessThan(0.02);
    // Same visit, window narrowed to a phone: the lighter phone setting (at most 1.5×) takes over.
    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(async () => (await drawn()).ratio, { timeout: 5000 }).toBeCloseTo(1.5, 1);
    const narrow = await drawn();
    expect(Math.abs(narrow.bufferAspect - narrow.boxAspect)).toBeLessThan(0.02);
  });
});

test("with reduced motion the 3D still starts and the stage buttons still work", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await scrollToSection(page);
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Complete", exact: true }).click();
  await expect(stages.getByRole("button", { name: "Complete", exact: true })).toHaveAttribute("aria-current", "step");
});

test("frame time while scrolling the build (desktop Chromium, recorded)", async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Measured on desktop Chromium only.");
  await page.goto("/");
  await scrollToSection(page);
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  const intervals = await page.evaluate(async () => {
    const samples: number[] = [];
    let last = performance.now();
    const end = last + 3000;
    const startY = scrollY;
    await new Promise<void>((resolve) => {
      const step = (now: number): void => {
        samples.push(now - last);
        last = now;
        scrollTo(0, startY + ((now - (end - 3000)) / 3000) * innerHeight * 5);
        if (now < end) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      };
      requestAnimationFrame(step);
    });
    return samples.slice(1).sort((a, b) => a - b);
  });
  const at = (q: number): number => intervals[Math.min(intervals.length - 1, Math.floor(q * intervals.length))] ?? 0;
  const median = at(0.5);
  const renderer = await page.evaluate(() => {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (gl === null) {
      return "no WebGL";
    }
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    return String(info === null ? gl.getParameter(gl.RENDERER) : gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  });
  // Without a graphics card the browser draws 3D in software (SwiftShader, llvmpipe), hundreds of
  // milliseconds a frame, which says nothing about real devices (Chris, 2026-12-15): record only.
  const software = /swiftshader|llvmpipe|software|basic render/i.test(renderer);
  test.info().annotations.push(
    { type: "renderer", description: `${renderer}${software ? " (software: recorded, not judged)" : ""}` },
    { type: "frame time", description: `median ${median.toFixed(1)} ms, p95 ${at(0.95).toFixed(1)} ms, ${String(intervals.length)} frames` },
  );
  if (!software) {
    expect(median).toBeLessThanOrEqual(50);
  }
});

for (const size of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`starting the 3D never freezes the page for more than half a second (${String(size.width)}px)`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Measured in Chromium only.");
    await page.setViewportSize(size);
    // Every gap between screen updates is recorded from the first moment of the page. Starting the
    // 3D once froze the page for over a second, long enough that a tap on Menu went unanswered.
    // Judged on software rendering too: a frozen page is a real failure there, not a slow frame.
    await page.addInitScript({
      content: `{
        let last = performance.now();
        let longest = 0;
        const tick = (now) => {
          longest = Math.max(longest, now - last);
          last = now;
          window.__anatomyLongestGap = longest;
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }`,
    });
    await page.goto("/");
    await scrollToSection(page);
    await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
    await page.waitForTimeout(2500);
    const longest = await page.evaluate(() => {
      const value: unknown = Reflect.get(window, "__anatomyLongestGap");
      return typeof value === "number" ? value : Number.NaN;
    });
    test.info().annotations.push({ type: "longest pause", description: `${longest.toFixed(0)} ms` });
    expect(longest).toBeLessThanOrEqual(500);
  });
}

test("leaving the home page after the 3D started releases every graphics context", async ({ page }) => {
  await page.addInitScript({ content: TRACK_WEBGL });
  await page.goto("/");
  await scrollToSection(page);
  await expect(page.locator("[data-anatomy]")).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  expect((await webglContexts(page)).open).toBeGreaterThan(0);
  await page.locator("footer").getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect.poll(async () => (await webglContexts(page)).open).toBe(0);
});

test("Show stills and Show in 3D keep keyboard focus and never claim 3D without a canvas", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await watchForEmptyLive(page);
  await stage.getByRole("button", { name: "Show stills" }).focus();
  await page.keyboard.press("Enter");
  await expect(stage).toHaveAttribute("data-anatomy", "stills");
  await expect(stage.getByRole("button", { name: "Show in 3D" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(stage.getByRole("button", { name: "Show stills" })).toBeFocused();
  await expect(stage.locator("canvas")).toHaveCount(1);
  expect(await sawEmptyLive(page)).toBe(false);
});

test("Show stills swaps the 3D for still pictures, and Show in 3D brings it back", async ({ page }) => {
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await stage.getByRole("button", { name: "Show stills" }).click();
  await expect(stage).toHaveAttribute("data-anatomy", "stills");
  await expect(stage.locator("canvas")).toHaveCount(0);
  await expect(stage.getByRole("img", { name: /^Illustration of the house: / })).toBeVisible();
  await stage.getByRole("button", { name: "Show in 3D" }).click();
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(stage.locator("canvas")).toHaveCount(1);
});

test("if the 3D code can't load, the stills, chapters and stage buttons still work", async ({ page }) => {
  // A broken 3D chunk (it throws when it runs), so the dynamic import fails the way a bad download would.
  await page.route(ENGINE_CHUNK, (route) =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: 'throw new Error("3D chunk unavailable (test)");' }),
  );
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage.getByRole("img", { name: /^Illustration of the house: / })).toBeVisible({ timeout: 15000 });
  await expect(stage).toHaveAttribute("data-anatomy", "stills");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Framing", exact: true }).click();
  await expect(stages.getByRole("button", { name: "Framing", exact: true })).toHaveAttribute("aria-current", "step");
  await expect(stage.getByRole("img", { name: "Illustration of the house: Framing" })).toBeVisible();
});

test("without WebGL the stage shows stills and never tries 3D", async ({ page }) => {
  // A browser without WebGL: every WebGL context request returns null; 2D canvases still work.
  await page.addInitScript({
    content: `{
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
        return kind === "webgl" || kind === "webgl2" ? null : original.call(this, kind, ...rest);
      };
    }`,
  });
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage.getByRole("img", { name: /^Illustration of the house: / })).toBeVisible();
  await expect(stage).toHaveAttribute("data-anatomy", "stills");
  await expect(stage.getByRole("button", { name: "Show in 3D" })).toHaveCount(0);
});

test("if the graphics context is lost, stills take over and Try 3D again restores it", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "warning") {
      warnings.push(message.text());
    }
  });
  await page.goto("/");
  await scrollToSection(page);
  const stage = page.locator("[data-anatomy]");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await stage.locator("canvas").evaluate((canvas) => {
    if (canvas instanceof HTMLCanvasElement) {
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    }
  });
  await expect(stage).toHaveAttribute("data-anatomy", "stills");
  await watchForEmptyLive(page);
  await stage.getByRole("button", { name: "Try 3D again" }).focus();
  await page.keyboard.press("Enter");
  await expect(stage).toHaveAttribute("data-anatomy", "live", { timeout: 15000 });
  await expect(stage.getByRole("button", { name: "Show stills" })).toBeFocused();
  await expect(stage.locator("canvas")).toHaveCount(1);
  expect(await sawEmptyLive(page)).toBe(false);
  // Releasing an already-lost context must not make three.js warn.
  expect(warnings.filter((text) => text.includes("WEBGL_lose_context"))).toEqual([]);
});
