import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

test("home page loads with status 200", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "We build what's next." })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  await expectNoHorizontalOverflow(page);
});

test("home page ignores tracking query strings", async ({ page }) => {
  const response = await page.goto("/?utm_source=test");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "We build what's next." })).toBeVisible();
});

for (const path of ["/does-not-exist", "/services/kitchens/extra", "/404", "/assets", "/assets/"]) {
  test(`unknown path ${path} returns a real 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    await expect(page).toHaveTitle("Page not found");
    await expectNoHorizontalOverflow(page);
  });
}

test("not-found page links back to the home page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "We build what's next." })).toBeVisible();
});

test("not-found page hydrates at a nested unknown URL and navigates without a reload", async ({ page }) => {
  await page.goto("/services/kitchens/extra");
  const link = page.getByRole("link", { name: "Go to the home page" });
  // React 19 tags every element it hydrates with a "__reactProps$<id>" key; wait for it on the link.
  await link.evaluate((element) =>
    new Promise<void>((resolve) => {
      const check = (): void => {
        if (Object.keys(element).some((key) => key.startsWith("__reactProps$"))) {
          resolve();
        } else {
          requestAnimationFrame(check);
        }
      };
      check();
    }),
  );
  // A marker on window survives client-side navigation but not a full page load.
  await page.evaluate(() => {
    Object.assign(window, { e2eSamePageMarker: true });
  });
  await link.click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "We build what's next." })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  const keptMarker = await page.evaluate(() => "e2eSamePageMarker" in window);
  expect(keptMarker).toBe(true);
});

test("keyboard users can skip straight to the page content", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Tab navigation is a desktop keyboard behaviour");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

for (const path of ["/", "/does-not-exist"]) {
  test(`footer sits at the bottom of the screen on a short page (${path})`, async ({ page }) => {
    await page.goto(path);
    const viewportHeight = page.viewportSize()?.height ?? 0;
    const footer = await page.locator("footer").boundingBox();
    expect(footer).not.toBeNull();
    expect((footer?.y ?? 0) + (footer?.height ?? 0)).toBeGreaterThanOrEqual(viewportHeight - 1);
  });
}

for (const width of [320, 390, 768, 1280]) {
  for (const path of ["/", "/does-not-exist"]) {
    test(`no sideways scrolling at ${String(width)}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expectNoHorizontalOverflow(page);
    });
  }
}
