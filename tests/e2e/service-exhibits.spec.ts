import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { SERVICE_EXHIBITS, exhibitPhoto } from "../../app/content/service-exhibits.ts";
import { PROJECTS } from "../../app/content/projects.ts";

for (const width of [320, 390, 768, 1280]) {
  test(`service exhibits fit at ${String(width)}px, with real links and accessible targets`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const section = page.locator("#service-exhibits");
    await expect(section.getByRole("heading", { name: "Every detail. Every trade." })).toBeVisible();
    await expect(section.locator("article")).toHaveCount(3);
    for (const exhibit of SERVICE_EXHIBITS) {
      const article = section.locator(`#exhibit-${exhibit.service}`);
      const link = article.locator(`a[href="/services#${exhibit.service}"]`);
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
      const bounds = await link.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44);
      const photo = exhibitPhoto(exhibit, PROJECTS);
      if (photo === null) {
        await expect(article.getByRole("img", { name: /Image coming soon:/ })).toBeVisible();
        await expect(article.locator('a[href^="/work/"]')).toHaveCount(0);
      } else {
        const image = article.getByRole("img", { name: photo.photo.alt, exact: true });
        await image.scrollIntoViewIfNeeded();
        await expect(image).toBeVisible();
        await expect(image).toHaveAttribute("loading", "lazy");
        await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
        if (photo.project === null) {
          await expect(article.locator('a[href^="/work/"]')).toHaveCount(0);
        } else {
          await expect(article.locator(`a[href="/work/${photo.project.slug}"]`)).toBeVisible();
        }
      }
      await expectNoHorizontalOverflow(page);
    }
  });
}

test("the service exhibit links support keyboard and reach matching published services", async ({ page }) => {
  for (const exhibit of SERVICE_EXHIBITS) {
    await page.goto("/");
    const link = page.locator(`#exhibit-${exhibit.service} a[href="/services#${exhibit.service}"]`);
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`/services#${exhibit.service}`);
    await expect(page.locator(`#${exhibit.service}`)).toBeVisible();
  }
});

test("service exhibits are fully available without scripts and with reduced motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const section = page.locator("#service-exhibits");
    await expect(section.locator("article")).toHaveCount(3);
    await section.locator('a[href="/services#basements"]').click();
    await expect(page).toHaveURL("/services#basements");
    await expect(page.locator("#basements")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("homepage photography is deferred until the exhibits approach the viewport", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname.startsWith("/services/exhibits/")) {
      requests.push(request.url());
    }
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const exhibit = page.locator("#service-exhibits");
  const top = await exhibit.evaluate((element) => element.getBoundingClientRect().top);
  expect(top).toBeGreaterThan(2000);
  expect(requests).toEqual([]);
  for (const image of await exhibit.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
  }
  expect(requests.length).toBeGreaterThanOrEqual(3);
  for (const room of ["kitchen", "bathroom", "basement"]) {
    expect(requests.some((url) => new URL(url).pathname.startsWith(`/services/exhibits/${room}-`))).toBe(true);
  }
});