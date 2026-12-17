import { test, expect, expectNoHorizontalOverflow } from "./fixtures.ts";

import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";

const SLUGS = SERVICE_DIVISIONS.flatMap((division) => division.services.map((service) => service.slug));

test.describe("Detail Room specimen review", () => {
  for (const width of [320, 390, 768, 1280]) {
    test("specimens and callouts fit at " + String(width) + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto("/review/detail-room");
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Detail Room");
      await expectNoHorizontalOverflow(page);
      await expect(page.locator("[data-specimen]")).toHaveCount(SLUGS.length);
      for (const slug of SLUGS) {
        const figure = page.locator('[data-specimen="' + slug + '"]');
        await expect(figure).toBeVisible();
        await expect(figure.locator("figcaption")).toHaveText("Illustration, not an Osborn project · Schematic, not to scale");
        await expect(figure.getByRole("listitem")).toHaveCount(4);
        const board = figure.locator("[data-specimen-board]");
        await expect(board).toHaveAttribute("aria-hidden", "true");
        expect(await board.locator("[data-part]").count()).toBeGreaterThan(60);
        await expect(board.locator("[data-marker]")).toHaveCount(4);
        const markerLayout = await board.evaluate((element) => {
          const outer = element.getBoundingClientRect();
          const rects = [...element.querySelectorAll("[data-marker]")].map((marker) => marker.getBoundingClientRect());
          const inside = rects.every((rect) => rect.left >= outer.left && rect.right <= outer.right && rect.top >= outer.top && rect.bottom <= outer.bottom);
          const nonoverlap = rects.every((rect, i) => rects.slice(i + 1).every((other) =>
            rect.right <= other.left || other.right <= rect.left || rect.bottom <= other.top || other.bottom <= rect.top));
          return { inside, nonoverlap };
        });
        expect(markerLayout, slug).toEqual({ inside: true, nonoverlap: true });
      }
      await expect(page.locator("canvas")).toHaveCount(0);
    });
  }
});

test.describe("native specimen reading", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });
  test("prerendered specimens, native links and descriptions need no script", async ({ page }) => {
    await page.goto("/review/detail-room#basements");
    await expect(page.locator("#basements")).toBeVisible();
    await expect(page.locator("[data-specimen]")).toHaveCount(17);
    const index = page.getByRole("navigation", { name: "Transform specimens" });
    await index.getByRole("link", { name: "Kitchen remodels" }).click();
    await expect(page).toHaveURL(/#kitchens$/);
    await expect(page.locator("#kitchens").getByText("Countertops and fixtures")).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/#basements$/);
    await expect(page.locator("#basements").getByText("Framing", { exact: true })).toBeVisible();
  });
});
