import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";
import { SERVICES } from "../../app/content/services.ts";

for (const width of [320, 390, 768, 1280]) {
  test(`the service schedule and material index fit ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/services");
    const index = page.getByRole("navigation", { name: "Service divisions" });
    await expect(index.getByRole("link")).toHaveCount(5);
    for (const division of SERVICE_DIVISIONS) {
      const link = index.locator(`a[href="#division-${division.id}"]`);
      const section = page.locator(`#division-${division.id}`);
      const bounds = await link.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44);
      await link.click();
      await expect(page).toHaveURL(`/services#division-${division.id}`);
      await expect(section.getByRole("heading", { name: division.name, level: 2 })).toBeInViewport();
      await expect(section.locator("article")).toHaveCount(division.services.length);
      for (const service of division.services) {
        await expect(section.locator(`#${service.slug}`)).toContainText(service.summary);
      }
      await expectNoHorizontalOverflow(page);
    }
    await expect(page.getByRole("main").locator("article")).toHaveCount(17);
  });
}

test("direct links to all 17 verified services scroll to the correct unchanged anchors", async ({ page }) => {
  for (const service of SERVICES) {
    await page.goto("about:blank");
    const response = await page.goto(`/services#${service.slug}`);
    expect(response?.status()).toBe(200);
    const article = page.locator(`#${service.slug}`);
    await expect(article.getByRole("heading", { name: service.name, level: 3 })).toBeInViewport();
    await expect(article).toContainText(service.summary);
  }
});

test("keyboard navigation and history work without a custom scroll controller", async ({ page }) => {
  await page.goto("/services");
  const index = page.getByRole("navigation", { name: "Service divisions" });
  const first = index.locator('a[href="#division-transform"]');
  const next = index.locator('a[href="#division-build"]');
  await first.focus();
  await expect(first).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services#division-transform");
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services#division-build");
  await page.goBack();
  await expect(page).toHaveURL("/services#division-transform");
  await page.goForward();
  await expect(page).toHaveURL("/services#division-build");
});

test.describe("native fallback", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });

  test("all service descriptions and division navigation remain available with scripts disabled", async ({ page }) => {
    await page.goto("/services#plumbing");
    await expect(page.locator("#plumbing").getByRole("heading")).toBeInViewport();
    await expect(page.getByRole("main").locator("article")).toHaveCount(17);
    for (const service of SERVICES) await expect(page.locator(`#${service.slug}`)).toContainText(service.summary);
    await page.getByRole("navigation", { name: "Service divisions" }).locator('a[href="#division-protect"]').click();
    await expect(page).toHaveURL("/services#division-protect");
    await expect(page.getByRole("heading", { name: "Protect", level: 2 })).toBeInViewport();
    await expectNoHorizontalOverflow(page);
  });
});
