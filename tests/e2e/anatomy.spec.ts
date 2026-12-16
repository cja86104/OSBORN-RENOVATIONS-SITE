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
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Blueprint of the house" })).toBeVisible();
  await expect(page.getByText("Illustration, not an Osborn project")).toBeVisible();
});

for (const width of [320, 390, 768, 1280]) {
  test(`no sideways scrolling at ${String(width)}px through the Anatomy of a Build`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Build stages" }).getByRole("button", { name: "Systems", exact: true }).click();
    await expectNoHorizontalOverflow(page);
  });
}

/** The lazily loaded 3D code (three.js and the scene) is one chunk named after its entry module. */
const ENGINE_CHUNK = "**/assets/engine-*.js";

async function scrollToSection(page: import("@playwright/test").Page): Promise<void> {
  await page.getByRole("heading", { level: 2, name: "From the ground up." }).scrollIntoViewIfNeeded();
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
  await page.route(ENGINE_CHUNK, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await route.continue();
  });
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await page.waitForTimeout(2500);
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
