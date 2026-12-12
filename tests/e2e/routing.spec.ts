import { test as base, expect, type Page } from "@playwright/test";

/**
 * Every test fails if the page throws, logs a console error, or a request fails or
 * returns an error for a built asset. A broken client bundle must not pass silently
 * just because the prerendered HTML looks right.
 */
const test = base.extend<{ pageProblems: string[] }>({
  pageProblems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => {
        problems.push(`page error: ${error.message}`);
      });
      page.on("console", (message) => {
        // A 404 document is logged by the browser as "Failed to load resource"; that is the
        // expected status, and failing assets are caught precisely by the listeners below.
        if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
          problems.push(`console error: ${message.text()}`);
        }
      });
      page.on("requestfailed", (request) => {
        problems.push(`request failed: ${request.url()} (${request.failure()?.errorText ?? "unknown"})`);
      });
      page.on("response", (response) => {
        // Only files the page loads count here; the status of the page itself is asserted by each test
        // (navigating to "/assets/" is expected to return the 404 page).
        const isLoadedAsset = !response.request().isNavigationRequest();
        if (isLoadedAsset && new URL(response.url()).pathname.startsWith("/assets/") && response.status() >= 400) {
          problems.push(`asset ${String(response.status())}: ${response.url()}`);
        }
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

test("home page loads with status 200", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Osborn Renovations" })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  await expectNoHorizontalOverflow(page);
});

test("home page ignores tracking query strings", async ({ page }) => {
  const response = await page.goto("/?utm_source=test");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Osborn Renovations" })).toBeVisible();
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
  await expect(page.getByRole("heading", { level: 1, name: "Osborn Renovations" })).toBeVisible();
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
  await expect(page.getByRole("heading", { level: 1, name: "Osborn Renovations" })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  const keptMarker = await page.evaluate(() => "e2eSamePageMarker" in window);
  expect(keptMarker).toBe(true);
});
