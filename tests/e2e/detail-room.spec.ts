import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";
import { SERVICES } from "../../app/content/services.ts";

for (const width of [320, 390, 768, 1280]) {
  test(`the service schedule and material index fit ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/services");
    const index = page.getByRole("navigation", { name: "Service divisions" });
    await expect(index.getByRole("link")).toHaveCount(5);
    await expect(page.locator('[data-specimen="bathrooms"] [data-specimen-board]')).toBeVisible();
    await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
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
      const first = division.services[0];
      if (!first) throw new Error("Empty division");
      await expect(section.locator(`[data-specimen="${first.slug}"]`)).toBeVisible();
      await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
      for (const service of division.services) {
        await expect(section.locator(`#${service.slug}`)).toContainText(service.summary);
      }
      await expectNoHorizontalOverflow(page);
    }
    await expect(page.getByRole("main").locator("article")).toHaveCount(17);
  });
}

test("each division keeps one colour from its plate through its heading, service names and drawing", async ({ page }) => {
  const seen = new Set<string>();
  for (const division of SERVICE_DIVISIONS) {
    await page.goto("about:blank");
    await page.goto(`/services#division-${division.id}`);
    const section = page.locator(`#division-${division.id}`);
    await expect(section.locator("[data-marker]")).toHaveCount(4);
    const band = await section.locator("h2").evaluate((heading) => {
      const strip = heading.closest("[data-division-band]");
      if (!strip) throw new Error("The heading has no division band");
      return { colour: getComputedStyle(strip).backgroundColor, full: strip.getBoundingClientRect().width === document.documentElement.clientWidth };
    });
    expect(band.full, division.id).toBe(true);
    const plate = page.locator(`nav a[href="#division-${division.id}"]`);
    // Polled: the plate eases back from its hover colour.
    await expect(plate).toHaveCSS("background-color", band.colour);
    await expect(section.locator("h3 a").first()).toHaveCSS("color", band.colour);
    await expect(section.locator("[data-marker]").first()).toHaveCSS("background-color", band.colour);
    seen.add(band.colour);
  }
  expect(seen.size).toBe(SERVICE_DIVISIONS.length);
});

test("direct links to all 17 verified services scroll to the correct unchanged anchors", async ({ page }) => {
  for (const service of SERVICES) {
    await page.goto("about:blank");
    const response = await page.goto(`/services#${service.slug}`);
    expect(response?.status()).toBe(200);
    const article = page.locator(`#${service.slug}`);
    await expect(article.getByRole("heading", { name: service.name, level: 3 })).toBeInViewport();
    await expect(article).toContainText(service.summary);
    const board = page.locator(`[data-detail-for="${service.slug}"] [data-specimen-board]`);
    await expect(board).toBeVisible();
    // Native desktop deep links to even the final service must show the actual board, not just its heading.
    const wide = await page.evaluate(() => matchMedia("(min-width: 64em)").matches);
    if (wide) await expect(board).toBeInViewport({ ratio: 0.45 });
    await expect(board.locator("[data-marker]")).toHaveCount(4);
    await expect(page.locator(`[data-detail-for="${service.slug}"] li`)).toHaveCount(4);
    const validMarkers = await board.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const markers = [...element.querySelectorAll("[data-marker]")].map((marker) => marker.getBoundingClientRect());
      return markers.every((marker, i) =>
        marker.left >= box.left && marker.right <= box.right && marker.top >= box.top && marker.bottom <= box.bottom &&
        markers.slice(i + 1).every((other) => marker.right <= other.left || other.right <= marker.left ||
          marker.bottom <= other.top || other.bottom <= marker.top));
    });
    expect(validMarkers, service.slug).toBe(true);
    await expect(article.getByRole("link")).toHaveAttribute("aria-current", "location");
    await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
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
  await expect(page.locator('[data-specimen="bathrooms"]')).toBeVisible();
  await page.goForward();
  await expect(page).toHaveURL("/services#division-build");
  await expect(page.locator('[data-specimen="new-homes"]')).toBeVisible();
});

test("selection replaces one visible board, synchronizes history, and lays out beside or below the schedule", async ({ page }) => {
  await page.goto("/services#bathrooms");
  const kitchen = page.locator("#kitchens").getByRole("link");
  await kitchen.click();
  await expect(page).toHaveURL("/services#kitchens");
  await expect(page.locator('[data-specimen="kitchens"]')).toBeVisible();
  await expect(kitchen).toHaveAttribute("aria-current", "location");
  await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
  // The chosen service, and only that one, is lit white on its division's sheet.
  await expect(page.locator("#kitchens")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.locator("#bathrooms")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const layout = await page.locator('[data-detail-for="kitchens"]').evaluate((panel) => {
    const article = document.getElementById("kitchens");
    if (!article) throw new Error("Missing service article");
    const drawing = panel.getBoundingClientRect();
    const row = article.getBoundingClientRect();
    return { beside: drawing.left >= row.right, below: drawing.top >= row.bottom, wide: matchMedia("(min-width: 64em)").matches };
  });
  expect(layout.wide ? layout.beside : layout.below).toBe(true);
  await page.locator("#basements").getByRole("link").click();
  await expect(page.locator('[data-specimen="basements"]')).toBeVisible();
  await page.goBack();
  await expect(page.locator('[data-specimen="kitchens"]')).toBeVisible();
  await page.goForward();
  await expect(page.locator('[data-specimen="basements"]')).toBeVisible();
  await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
  await expectNoHorizontalOverflow(page);
});

test("homepage service navigation activates the matching public specimen without a reload", async ({ page }) => {
  await page.goto("/");
  // The verified kitchen exhibit has the real pre-existing service fragment link.
  const link = page.locator('a[href="/services#kitchens"]').last();
  await link.click();
  await expect(page).toHaveURL("/services#kitchens");
  await expect(page.locator('[data-specimen="kitchens"]')).toBeVisible();
  await expect(page.locator("#kitchens").getByRole("heading")).toBeInViewport();
});

test("plain Services navigation clears the previous selection and the next division remains a native destination", async ({ page }) => {
  await page.goto("/services#storm-damage-repairs");
  await expect(page.locator('[data-specimen="storm-damage-repairs"]')).toBeVisible();
  await page.locator('footer a[href="/services"]').click();
  await expect(page).toHaveURL("/services");
  await expect(page.locator('[data-specimen="bathrooms"]')).toBeVisible();
  await expect(page.locator('[data-detail-for="storm-damage-repairs"]')).toBeHidden();
  await page.getByRole("navigation", { name: "Service divisions" }).locator('a[href="#division-build"]').click();
  await expect(page).toHaveURL("/services#division-build");
  await expect(page.locator("#division-build h2")).toBeInViewport();
  await expect(page.locator('[data-specimen="new-homes"]')).toBeVisible();
  await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
});

test("the selected panel works by keyboard and reflows with larger text and reduced motion", async ({ page }) => {
  await page.goto("/services#bathrooms");
  await expect(page.locator('[data-specimen="bathrooms"]')).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 800 });
  await page.locator("html").evaluate((html) => { html.style.fontSize = "20px"; });
  const kitchen = page.locator("#kitchens").getByRole("link");
  await kitchen.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/services#kitchens");
  await expect(kitchen).toHaveAttribute("aria-expanded", "true");
  const board = page.locator('[data-specimen="kitchens"] [data-specimen-board]');
  await expect(board).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test.describe("native fallback", () => {
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });

  test("all service descriptions and division navigation remain available with scripts disabled", async ({ page }) => {
    await page.goto("/services#plumbing");
    await expect(page.locator("#plumbing").getByRole("heading")).toBeInViewport();
    await expect(page.getByRole("main").locator("article")).toHaveCount(17);
    await expect(page.locator('[data-detail-for="plumbing"]')).toBeVisible();
    await expect(page.locator('[data-detail-for="plumbing"] li')).toHaveCount(4);
    await expect(page.locator('[data-detail-for="bathrooms"]')).toBeHidden();
    await expect(page.locator("[data-specimen-board]")).toHaveCount(1);
    for (const service of SERVICES) await expect(page.locator(`#${service.slug}`)).toContainText(service.summary);
    await page.getByRole("navigation", { name: "Service divisions" }).locator('a[href="#division-protect"]').click();
    await expect(page).toHaveURL("/services#division-protect");
    await expect(page.getByRole("heading", { name: "Protect", level: 2 })).toBeInViewport();
    await expect(page.locator('[data-detail-for="roofing"]')).toBeVisible();
    await page.locator("#siding").getByRole("link").click();
    await expect(page).toHaveURL("/services#siding");
    await expect(page.locator('[data-detail-for="siding"] li')).toHaveCount(4);
    await expect(page.locator('[data-detail-for="siding"]')).toBeVisible();
    await expect(page.locator('[data-detail-for="roofing"]')).toBeHidden();
    await expectNoHorizontalOverflow(page);
  });
});
