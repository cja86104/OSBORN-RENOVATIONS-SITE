import { EXHIBITION } from "../../app/content/exhibition.ts";
import { expect, test } from "./fixtures.ts";

test("P1 exhibition routes and derivatives are not served", async ({ page, request }) => {
  for (const path of ["/work", ...EXHIBITION.map((category) => "/work/gallery/" + category.service)]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  }
  for (const category of EXHIBITION) {
    for (const entry of category.photos) {
      for (const derivative of [entry.thumbnail, entry.photo, entry.large]) {
        const response = await request.get(derivative.src);
        expect(response.status(), derivative.src).toBe(404);
      }
    }
  }
});

test("P1 does not request or advertise gallery content from the existing home", async ({ page }) => {
  const galleryRequests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/work/gallery/")) galleryRequests.push(path);
  });
  await page.goto("/");
  await expect(page.locator('a[href^="/work"]')).toHaveCount(0);
  await page.locator("#service-exhibits").scrollIntoViewIfNeeded();
  await expect(page.locator("#service-exhibits img")).toHaveCount(3);
  expect(galleryRequests).toEqual([]);
});
