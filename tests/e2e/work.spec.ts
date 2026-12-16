import { expect, test } from "./fixtures.ts";

// Runs against the review build: /review/work shows the portfolio layout with stand-in pictures.

async function slider(page: import("@playwright/test").Page) {
  const control = page.getByRole("slider", { name: "Before and after" });
  await control.scrollIntoViewIfNeeded();
  return control;
}

test("the review page says it is a layout check, not Osborn projects", async ({ page }) => {
  await page.goto("/review/work");
  await expect(page.getByText("Review build: layout only, not Osborn projects")).toBeVisible();
});

test("a photo not supplied yet shows Image coming soon", async ({ page }) => {
  await page.goto("/review/work");
  const waiting = page.locator("[data-image-pending]").first();
  await waiting.scrollIntoViewIfNeeded();
  await expect(waiting).toBeVisible();
  await expect(waiting).toHaveText("Image coming soon");
});

test("the before/after slider works by keyboard", async ({ page }) => {
  await page.goto("/review/work");
  const control = await slider(page);
  await expect(control).toHaveAttribute("aria-valuenow", "50");
  await control.focus();
  await page.keyboard.press("End");
  await expect(control).toHaveAttribute("aria-valuenow", "100");
  await page.keyboard.press("ArrowLeft");
  await expect(control).toHaveAttribute("aria-valuenow", "95");
  await page.keyboard.press("PageDown");
  await expect(control).toHaveAttribute("aria-valuenow", "70");
  await page.keyboard.press("Home");
  await expect(control).toHaveAttribute("aria-valuenow", "0");
  await expect(control).toHaveAttribute("aria-valuetext", "0% before, 100% after");
});

test("dragging past the edge stops the divider at the edge, and it stops following once released (Review Focus 3)", async ({ page, isMobile }) => {
  test.skip(isMobile, "Mouse drag is a desktop check; taps are checked on phones.");
  await page.goto("/review/work");
  const control = await slider(page);
  const frame = control.locator("..");
  const box = await frame.boundingBox();
  if (box === null) {
    throw new Error("comparison has no box");
  }
  const middle = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width / 2, middle);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width + 200, middle, { steps: 5 });
  await page.mouse.up();
  await expect(control).toHaveAttribute("aria-valuenow", "100");
  await page.mouse.move(box.x + box.width / 4, middle, { steps: 5 });
  await expect(control).toHaveAttribute("aria-valuenow", "100");
});

test("a right-click on the photo leaves the divider where it is", async ({ page, isMobile }) => {
  test.skip(isMobile, "Mouse buttons are a desktop check.");
  await page.goto("/review/work");
  const control = await slider(page);
  const box = await control.locator("..").boundingBox();
  if (box === null) {
    throw new Error("comparison has no box");
  }
  await page.mouse.move(box.x + box.width / 5, box.y + box.height / 2);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(box.x + box.width / 10, box.y + box.height / 2, { steps: 3 });
  await page.mouse.up({ button: "right" });
  await expect(control).toHaveAttribute("aria-valuenow", "50");
});

test("a tap on the photo moves the divider there, and the page still scrolls up and down over it", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Taps are checked on phones.");
  await page.goto("/review/work");
  const control = await slider(page);
  const frame = control.locator("..");
  const box = await frame.boundingBox();
  if (box === null) {
    throw new Error("comparison has no box");
  }
  await page.touchscreen.tap(box.x + box.width / 4, box.y + box.height / 2);
  await expect.poll(async () => Number(await control.getAttribute("aria-valuenow"))).toBeGreaterThan(15);
  await expect.poll(async () => Number(await control.getAttribute("aria-valuenow"))).toBeLessThan(35);
  // Vertical swipes are left to the browser (page scrolling); only sideways drags move the divider.
  expect(await frame.evaluate((element) => getComputedStyle(element).touchAction)).toBe("pan-y");
});

for (const width of [320, 390, 1280]) {
  test(`no sideways scrolling at ${String(width)}px on the portfolio layout (Review Focus 4)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/review/work");
    await expect(page.getByRole("slider", { name: "Before and after" })).toBeAttached();
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}
