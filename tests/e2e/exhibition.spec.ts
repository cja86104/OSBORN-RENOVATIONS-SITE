import type { Page } from "@playwright/test";
import { EXHIBITION, type ExhibitionCategory, type ExhibitionPhoto } from "../../app/content/exhibition.ts";
import { SERVICES } from "../../app/content/services.ts";
import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

// P2: the released photo collections are public at /work and /work/gallery/<collection>.
// Reduced motion keeps desktop browsers on the viewer (the 3D wall has its own spec).
test.use({ reducedMotion: "reduce" });

function collectionName(category: ExhibitionCategory): string {
  return category.name;
}

function featuredPhoto(category: ExhibitionCategory): ExhibitionPhoto {
  const featured = category.photos.find((photo) => photo.id === category.featuredPhotoId);
  if (featured === undefined) throw new Error("Exhibition collection without its featured photo: " + category.slug);
  return featured;
}

function firstCategory(): ExhibitionCategory {
  const first = EXHIBITION[0];
  if (first === undefined) throw new Error("No exhibition collection is published");
  return first;
}

/** Collects the path of every gallery file the page requests. */
function recordGalleryRequests(page: Page): string[] {
  const requests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/work/gallery/") && path.endsWith(".webp")) requests.push(path);
  });
  return requests;
}

async function expectDecoded(page: Page, src: string): Promise<void> {
  const image = page.locator(`main img[src="${src}"]`);
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
}

test("the work index shows the first collection as the current item of the set", async ({ page }) => {
  const category = firstCategory();
  const response = await page.goto("/work");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Our Work" })).toBeVisible();
  await expect(page).toHaveTitle("Our Work | Osborn Renovations");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.johnosbornrenovations.com/work");
  const current = page.getByRole("navigation", { name: "Photo collections" }).locator("a[aria-current]");
  await expect(current).toHaveCount(1);
  await expect(current).toHaveAttribute("aria-current", "true");
  await expect(current).toHaveAttribute("href", "/work/gallery/" + category.slug);
  await expect(page.locator(`[data-displayed-photo="${category.featuredPhotoId}"]`)).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

for (const category of EXHIBITION) {
  test(`${category.slug} collection loads directly with real, decoded photographs`, async ({ page, request }) => {
    const featured = featuredPhoto(category);
    const requests = recordGalleryRequests(page);
    const response = await page.goto("/work/gallery/" + category.slug);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: collectionName(category) })).toBeVisible();
    await expect(page).toHaveTitle(`${collectionName(category)} | Our Work | Osborn Renovations`);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.johnosbornrenovations.com/work/gallery/" + category.slug);
    const current = page.getByRole("navigation", { name: "Photo collections" }).locator("a[aria-current]");
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(current).toHaveAttribute("href", "/work/gallery/" + category.slug);
    await expect(page.locator(`[data-displayed-photo="${featured.id}"]`)).toBeVisible();
    // The caption under the large photo; the strip repeats it for the current photo.
    await expect(page.locator("[data-displayed-photo] figcaption").getByText(featured.caption, { exact: true })).toBeVisible();
    await expect(page.locator("[data-displayed-photo] figcaption a").first()).toHaveAttribute("href", featured.large.src);
    if (category.service !== null) {
      await expect(page.locator("main").getByRole("link", { name: "Explore this service" })).toHaveAttribute(
        "href",
        "/services#" + category.service,
      );
    }
    await expectDecoded(page, featured.photo.src);

    // Initial load: the featured photo at one of its responsive sizes and, at most, contact-sheet
    // thumbnails. Never another photo's display or full-size file, or another collection's files.
    const allowed = new Set([
      featured.photo.src,
      featured.large.src,
      ...category.photos.map((photo) => photo.thumbnail.src),
    ]);
    expect(requests.filter((path) => !allowed.has(path))).toEqual([]);

    // A collection of one photo has no strip: its photo is the feature.
    for (const photo of category.photos.length > 1 ? category.photos : []) {
      await expectDecoded(page, photo.thumbnail.src);
      const stripLink = page.locator(`a[data-photo-id="${photo.id}"]`);
      await expect(stripLink).toBeVisible();
      await expect(stripLink).toHaveAttribute("href", photo.large.src);
    }
    for (const photo of category.photos) {
      for (const variant of [photo.thumbnail, photo.photo, photo.large]) {
        const file = await request.get(variant.src);
        expect(file.status(), variant.src).toBe(200);
        expect(file.headers()["content-type"], variant.src).toBe("image/webp");
      }
    }
    expect(requests.filter((path) => !allowed.has(path))).toEqual([]);
    await expectNoHorizontalOverflow(page);
  });
}

test("collection links switch collections natively and back returns to the previous one", async ({ page }) => {
  const [from, to] = EXHIBITION;
  if (from === undefined || to === undefined) throw new Error("Collection switching needs two published collections");
  await page.goto("/work/gallery/" + from.slug);
  await page.getByRole("navigation", { name: "Photo collections" }).getByRole("link", { name: collectionName(to), exact: true }).click();
  await expect(page).toHaveURL("/work/gallery/" + to.slug);
  await expect(page.getByRole("heading", { level: 1, name: collectionName(to) })).toBeVisible();
  await expect(page.locator(`[data-displayed-photo="${to.featuredPhotoId}"]`)).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Photo collections" }).locator('a[aria-current="page"]')).toHaveAttribute(
    "href",
    "/work/gallery/" + to.slug,
  );
  await page.goBack();
  await expect(page).toHaveURL("/work/gallery/" + from.slug);
  await expect(page.getByRole("heading", { level: 1, name: collectionName(from) })).toBeVisible();
  await expect(page.locator(`[data-displayed-photo="${from.featuredPhotoId}"]`)).toBeVisible();
});

test.describe("without scripts", () => {
  // Keeps the project's device (desktop or emulated iPhone) and the page-problem checks.
  test.use({ javaScriptEnabled: false, reducedMotion: "reduce" });

  test("the exhibition works without scripts and with reduced motion", async ({ page }) => {
    const [from, to] = EXHIBITION;
    if (from === undefined || to === undefined) throw new Error("Collection switching needs two published collections");
    await page.goto("/work");
    await page.getByRole("navigation", { name: "Photo collections" }).getByRole("link", { name: collectionName(to), exact: true }).click();
    await expect(page).toHaveURL("/work/gallery/" + to.slug);
    await expect(page.getByRole("heading", { level: 1, name: collectionName(to) })).toBeVisible();
    await expect(page.locator(`main img[src="${featuredPhoto(to).photo.src}"]`)).toBeVisible();
    for (const photo of to.photos) {
      const stripLink = page.locator(`a[data-photo-id="${photo.id}"]`);
      await expect(stripLink).toBeVisible();
      await expect(stripLink).toHaveAttribute("href", photo.large.src);
    }
    await page.getByRole("link", { name: "Osborn in the Making", exact: true }).click();
    await expect(page).toHaveURL("/work");
  });
});

test("every gallery link and button, including the way back to /work, meets the 44px touch target", async ({ page }) => {
  const category = firstCategory();
  await page.goto("/work/gallery/" + category.slug);
  // Previous and Next appear once the page's script runs; count only after that.
  await expect(page.locator("[data-viewer-controls]")).toBeVisible();
  const links = page.locator("main a, main button");
  const count = await links.count();
  expect(count).toBeGreaterThan(0);
  for (let index = 0; index < count; index += 1) {
    const box = await links.nth(index).boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
});

const SERVICE_WITHOUT_COLLECTION = SERVICES.find((service) => !EXHIBITION.some((category) => category.slug === service.slug))?.slug;

for (const path of [
  "/work/gallery",
  "/work/gallery/",
  "/work/gallery/unknown",
  ...(SERVICE_WITHOUT_COLLECTION === undefined ? [] : ["/work/gallery/" + SERVICE_WITHOUT_COLLECTION]),
  "/work/gallery/" + firstCategory().slug + "/extra",
  "/work/gallery/" + firstCategory().slug + "/not-a-photo.webp",
]) {
  test(`unpublished gallery path ${path} returns a real 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
}

test("home links to Our Work but requests no gallery photographs", async ({ page }) => {
  const requests = recordGalleryRequests(page);
  await page.goto("/");
  await expect(page.locator('a[href="/work"]').first()).toBeAttached();
  await page.locator("#service-exhibits").scrollIntoViewIfNeeded();
  await expect(page.locator("#service-exhibits img")).toHaveCount(3);
  expect(requests).toEqual([]);
});
