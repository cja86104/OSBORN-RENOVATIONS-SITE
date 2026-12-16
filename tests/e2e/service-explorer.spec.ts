import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { SERVICE_AREAS } from "../../app/content/service-explorer.ts";

test("the six service selections change the drawing and expose their actual service links", async ({ page }) => {
  await page.goto("/");
  const explorer = page.locator("#explore-services");
  await expect(explorer.getByRole("radio", { name: "Kitchen", exact: true })).toBeChecked();
  for (const area of SERVICE_AREAS) {
    await explorer.locator(`label[for="service-area-${area.id}"]`).click();
    await expect(explorer.getByRole("radio", { name: area.label, exact: true })).toBeChecked();
    await expect(explorer.locator(`[data-plan="${area.id}"]`)).toBeVisible();
    await expect(explorer.locator(`[data-area="${area.id}"]`)).toBeVisible();
    await expect(explorer.locator("[data-plan]:visible")).toHaveCount(1);
    await expect(explorer.locator("[data-area]:visible")).toHaveCount(1);
    for (const service of area.services) {
      await expect(explorer.locator(`a[href="/services#${service}"]`)).toBeVisible();
    }
  }
  await explorer.locator('a[href="/services#plumbing"]').click();
  await expect(page).toHaveURL(/\/services#plumbing$/);
  await expect(page.locator("#plumbing")).toBeVisible();
});

test("keyboard arrows change the selection without dropping radio focus", async ({ page }) => {
  await page.goto("/");
  const explorer = page.locator("#explore-services");
  await explorer.getByRole("radio", { name: "Kitchen", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(explorer.getByRole("radio", { name: "Bathroom", exact: true })).toBeFocused();
  await expect(explorer.getByRole("radio", { name: "Bathroom", exact: true })).toBeChecked();
  await expect(explorer.locator('[data-plan="bathroom"]')).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(explorer.getByRole("radio", { name: "Kitchen", exact: true })).toBeChecked();
});

for (const width of [320, 390, 768, 1280]) {
  test(`service explorer fits at ${String(width)}px and keeps 44px selections`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const explorer = page.locator("#explore-services");
    await explorer.scrollIntoViewIfNeeded();
    for (const area of SERVICE_AREAS) {
      const label = explorer.locator(`label[for="service-area-${area.id}"]`);
      await label.click();
      const bounds = await label.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      await expectNoHorizontalOverflow(page);
    }
  });
}

test("the service explorer works with scripts disabled and reduced motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const explorer = page.locator("#explore-services");
    await explorer.locator('label[for="service-area-basement"]').click();
    await expect(explorer.locator('[data-plan="basement"]')).toBeVisible();
    await expect(explorer.locator('a[href="/services#basements"]')).toBeVisible();
    await expect(explorer.locator('[data-plan="kitchen"]')).toBeHidden();
    await explorer.locator('a[href="/services#basements"]').click();
    await expect(page).toHaveURL(/\/services#basements$/);
  } finally {
    await context.close();
  }
});
