import type { Locator, Page, Route } from "@playwright/test";
import { exhibitionCategory, type ExhibitionCategory, type ExhibitionPhoto } from "../../app/content/exhibition.ts";
import { GALLERY, galleryPosition } from "../../app/content/work.ts";
import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

// P3: the interactive viewer on a collection page; its first photo is the featured one.
// Reduced motion keeps desktop browsers on the viewer (the 3D wall has its own spec).
test.use({ reducedMotion: "reduce" });

function bathrooms(): ExhibitionCategory {
  const category = exhibitionCategory("bathrooms");
  if (category === undefined) throw new Error("bathrooms collection missing");
  return category;
}

function photoAt(index: number): ExhibitionPhoto {
  const photo = bathrooms().photos[index];
  if (photo === undefined) throw new Error("bathrooms has no photo " + String(index + 1));
  return photo;
}

const PAGE = "/work/gallery/bathrooms";

function viewer(page: Page): { readonly previous: Locator; readonly next: Locator; readonly figure: Locator; readonly strip: Locator } {
  return {
    previous: page.getByRole("button", { name: GALLERY.previous, exact: true }),
    next: page.getByRole("button", { name: GALLERY.next, exact: true }),
    figure: page.locator("[data-displayed-photo]"),
    strip: page.locator("a[data-photo-id]"),
  };
}

/** Opens a page and waits until its script runs, which is when Previous and Next appear. */
async function openViewer(page: Page, path: string = PAGE): Promise<void> {
  await page.goto(path);
  await expect(page.locator("[data-viewer-controls]")).toBeVisible();
}

/** Everything a visitor reads about the shown photo matches that one photo. */
async function expectShowing(page: Page, photo: ExhibitionPhoto): Promise<void> {
  const { figure } = viewer(page);
  const index = bathrooms().photos.findIndex((entry) => entry.id === photo.id) + 1;
  const total = bathrooms().photos.length;
  await expect(figure).toHaveAttribute("data-displayed-photo", photo.id);
  await expect(figure.locator("img")).toHaveAttribute("src", photo.photo.src);
  await expect(figure.locator("img")).toHaveAttribute("srcset", photo.photo.srcSet ?? "");
  await expect(figure.getByRole("heading", { level: 2 })).toHaveText(photo.label);
  await expect(figure.getByText(photo.caption, { exact: true })).toBeVisible();
  await expect(figure.getByRole("link", { name: GALLERY.openFullPhoto })).toHaveAttribute("href", photo.large.src);
  await expect(page.locator("[data-viewer-controls]")).toContainText(galleryPosition(index, total));
  await expect(page.locator('a[data-photo-id][aria-current="true"]')).toHaveAttribute("data-photo-id", photo.id);
  await expect(page.locator("[data-displayed-photo] [aria-busy]")).toHaveCount(0);
}

test("next and previous step through the collection and stop at the ends", async ({ page }) => {
  await openViewer(page);
  const { previous, next } = viewer(page);
  const startLength = await page.evaluate(() => history.length);
  await expect(previous).toBeDisabled();
  await expectShowing(page, photoAt(0));
  for (let index = 1; index < 5; index += 1) {
    await next.click();
    await expectShowing(page, photoAt(index));
  }
  expect(await page.evaluate(() => history.length)).toBe(startLength);
  await previous.click();
  await expectShowing(page, photoAt(3));
  // The last photo: Next stops there.
  const last = bathrooms().photos.length - 1;
  await openViewer(page, PAGE + "?photo=" + photoAt(last - 1).id);
  await next.click();
  await expectShowing(page, photoAt(last));
  await expect(next).toBeDisabled();
  await expect(page).toHaveURL(PAGE + "?photo=" + photoAt(last).id);
});

test("choosing from the strip selects without leaving the page; back leaves the collection", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("navigation", { name: GALLERY.collectionsLabel }).getByRole("link", { name: "Bathrooms", exact: true }).click();
  await expect(page).toHaveURL(PAGE);
  await expect(page.locator("[data-viewer-controls]")).toBeVisible();
  await page.locator(`a[data-photo-id="${photoAt(2).id}"]`).click();
  await expect(page).toHaveURL(PAGE + "?photo=" + photoAt(2).id);
  await expectShowing(page, photoAt(2));
  await page.goBack();
  await expect(page).toHaveURL("/work");
});

test("a shared link opens its photo once the page starts; an unknown photo opens the featured one", async ({ page }) => {
  await openViewer(page, PAGE + "?photo=" + photoAt(2).id);
  await expectShowing(page, photoAt(2));
  await openViewer(page, PAGE + "?photo=nope");
  await expectShowing(page, photoAt(0));
});

test("rapid choices end on the last one, with every description matching it", async ({ page }) => {
  await openViewer(page);
  const { next } = viewer(page);
  await next.click();
  await next.click();
  await next.click();
  await expectShowing(page, photoAt(3));
});

test("choosing a photo requests only that photo's display file", async ({ page }) => {
  await openViewer(page);
  await expectShowing(page, photoAt(0));
  const requests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/work/gallery/") && !path.endsWith("-thumb.webp")) requests.push(path);
  });
  await viewer(page).next.click();
  await expectShowing(page, photoAt(1));
  expect(requests.length).toBeGreaterThan(0);
  expect(requests.filter((path) => path !== photoAt(1).photo.src && path !== photoAt(1).large.src)).toEqual([]);
});

test("arrow keys, Home and End move focus within the strip only; Enter chooses", async ({ page }) => {
  await openViewer(page);
  const { strip } = viewer(page);
  await strip.first().scrollIntoViewIfNeeded();
  await strip.first().focus();
  const scrollY = await page.evaluate(() => window.scrollY);
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(`a[data-photo-id="${photoAt(1).id}"]`)).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.locator(`a[data-photo-id="${photoAt(bathrooms().photos.length - 1).id}"]`)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(page.locator(`a[data-photo-id="${photoAt(0).id}"]`)).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expectShowing(page, photoAt(bathrooms().photos.length - 1));
});

test("a modifier click opens the full photograph natively and keeps the selection", async ({ page, context, isMobile }) => {
  test.skip(isMobile, "Modifier clicks are a desktop interaction");
  await openViewer(page);
  const opened = context.waitForEvent("page");
  await page.locator(`a[data-photo-id="${photoAt(1).id}"]`).click({ modifiers: ["ControlOrMeta"] });
  const tab = await opened;
  await tab.waitForLoadState();
  expect(new URL(tab.url()).pathname).toBe(photoAt(1).large.src);
  await tab.close();
  await expectShowing(page, photoAt(0));
  await expect(page).toHaveURL(PAGE);
});

test("on a phone, a strip choice brings the large photo into view", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The strip sits below the photo only on narrow screens");
  await openViewer(page);
  const item = page.locator(`a[data-photo-id="${photoAt(3).id}"]`);
  await item.evaluate((element) => {
    element.scrollIntoView({ block: "start" });
  });
  const mount = page.locator("[data-displayed-photo] > div").first();
  await expect(mount).not.toBeInViewport();
  await item.tap();
  await expectShowing(page, photoAt(3));
  await expect(mount).toBeInViewport();
});

test("a photo that fails to load offers Try again and the rest stay usable", async ({ page }) => {
  await openViewer(page);
  const failing = photoAt(1);
  // A 404, not an aborted request: the page-problem fixture counts aborted requests as failures.
  const block = async (route: Route): Promise<void> => {
    await route.fulfill({ status: 404 });
  };
  await page.route(failing.photo.src, block);
  await page.route(failing.large.src, block);
  await viewer(page).next.click();
  const { figure } = viewer(page);
  await expect(figure).toHaveAttribute("data-displayed-photo", failing.id);
  await expect(figure.getByText(GALLERY.photoFailed)).toBeVisible();
  await expect(figure.getByText(failing.caption, { exact: true })).toBeVisible();
  await expect(figure.getByRole("link", { name: GALLERY.openFullPhoto })).toHaveAttribute("href", failing.large.src);
  await page.unroute(failing.photo.src);
  await page.unroute(failing.large.src);
  await figure.getByRole("button", { name: GALLERY.tryAgain }).click();
  await expectShowing(page, failing);
  await viewer(page).next.click();
  await expectShowing(page, photoAt(2));
});

test("the change is announced politely and focus stays on Next", async ({ page }) => {
  await openViewer(page);
  const { next } = viewer(page);
  await next.focus();
  await page.keyboard.press("Enter");
  await expectShowing(page, photoAt(1));
  await expect(page.getByRole("status")).toHaveText(galleryPosition(2, bathrooms().photos.length) + ": " + photoAt(1).label);
  await expect(next).toBeFocused();
});

test("on a phone the frame keeps its shape between portrait and landscape photos", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Below 56em the frame follows the collection's shape");
  await openViewer(page);
  const mount = page.locator("[data-displayed-photo] > div").first();
  const before = await mount.boundingBox();
  // Bathrooms: photo 1 is portrait, photo 2 landscape.
  await viewer(page).next.click();
  await expectShowing(page, photoAt(1));
  const after = await mount.boundingBox();
  expect(after?.height).toBe(before?.height);
  expect(after?.width).toBe(before?.width);
});

test("after a keyboard Try again succeeds, focus moves to the photo's full-photograph link", async ({ page }) => {
  await openViewer(page);
  const failing = photoAt(1);
  const block = async (route: Route): Promise<void> => {
    await route.fulfill({ status: 404 });
  };
  await page.route(failing.photo.src, block);
  await page.route(failing.large.src, block);
  await viewer(page).next.click();
  const { figure } = viewer(page);
  const retry = figure.getByRole("button", { name: GALLERY.tryAgain });
  await expect(retry).toBeVisible();
  await page.unroute(failing.photo.src);
  await page.unroute(failing.large.src);
  await retry.focus();
  await page.keyboard.press("Enter");
  await expectShowing(page, failing);
  await expect(figure.getByRole("link", { name: GALLERY.openFullPhoto })).toBeFocused();
});

test("Try again shows it is working, and a repeat failure is announced again", async ({ page }) => {
  await openViewer(page);
  const failing = photoAt(1);
  let release: () => void = () => undefined;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const block = async (route: Route): Promise<void> => {
    await gate;
    await route.fulfill({ status: 404 });
  };
  await page.route(failing.photo.src, async (route) => {
    await route.fulfill({ status: 404 });
  });
  await page.route(failing.large.src, async (route) => {
    await route.fulfill({ status: 404 });
  });
  await viewer(page).next.click();
  const { figure } = viewer(page);
  const status = page.getByRole("status");
  await expect(status).toHaveText(failing.label + ": " + GALLERY.photoFailed);
  await page.unroute(failing.photo.src);
  await page.unroute(failing.large.src);
  await page.route(failing.photo.src, block);
  await page.route(failing.large.src, block);
  // Count text changes of the status on the element itself (attribute writes are not observed).
  await status.evaluate((element) => {
    let count = 0;
    element.setAttribute("data-e2e-changes", "0");
    new MutationObserver(() => {
      count += 1;
      element.setAttribute("data-e2e-changes", String(count));
    }).observe(element, { childList: true, characterData: true, subtree: true });
  });
  await figure.getByRole("button", { name: GALLERY.tryAgain }).click();
  await expect(figure.locator('[aria-busy="true"]')).toHaveCount(1);
  await expect(figure.getByRole("button", { name: GALLERY.tryAgain })).toHaveAttribute("aria-disabled", "true");
  release();
  await expect(figure.getByRole("button", { name: GALLERY.tryAgain })).not.toHaveAttribute("aria-disabled", "true");
  await expect(status).toHaveText(failing.label + ": " + GALLERY.photoFailed);
  // Cleared when Try again starts and written again on the repeat failure, so it is announced again.
  expect(Number(await status.getAttribute("data-e2e-changes"))).toBeGreaterThanOrEqual(2);
});

test("switching collections starts the new one fresh", async ({ page }) => {
  await openViewer(page, PAGE + "?photo=" + photoAt(2).id);
  await expectShowing(page, photoAt(2));
  await page.getByRole("navigation", { name: GALLERY.collectionsLabel }).getByRole("link", { name: "Basements", exact: true }).click();
  await expect(page).toHaveURL("/work/gallery/basements");
  const basements = exhibitionCategory("basements");
  if (basements === undefined) throw new Error("basements collection missing");
  await expect(page.locator("[data-displayed-photo]")).toHaveAttribute("data-displayed-photo", basements.featuredPhotoId);
  await expect(page.locator("[data-viewer-controls]")).toContainText(galleryPosition(1, basements.photos.length));
  await expect(page.getByRole("status")).toHaveText("");
  await expect(page.locator("[data-displayed-photo] [aria-busy]")).toHaveCount(0);
  await expect(page.getByText(GALLERY.photoFailed)).toHaveCount(0);
});

test("strip keys leave modified shortcuts to the browser", async ({ page }) => {
  await openViewer(page);
  const first = viewer(page).strip.first();
  await first.scrollIntoViewIfNeeded();
  await first.focus();
  await page.keyboard.press("Shift+End");
  await expect(first).toBeFocused();
  await page.keyboard.press("Control+ArrowRight");
  await expect(first).toBeFocused();
});

test("quick successive choices download only the photo finally chosen", async ({ page }) => {
  await openViewer(page);
  await expectShowing(page, photoAt(0));
  const requests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/work/gallery/") && !path.endsWith("-thumb.webp")) requests.push(path);
  });
  // Three strip choices a frame apart, sent from inside the page so they are genuinely quick on
  // every machine. (Playwright's own clicks each wait for their target to settle; on emulated iPhone
  // WebKit under a full run that alone took longer than the viewer's wait before loading, so the
  // photo passed over was rightly downloaded.) Strip links name their photo, so no choice depends
  // on the page having re-rendered since the last one.
  await page.evaluate(async (ids) => {
    for (const id of ids) {
      const link = document.querySelector<HTMLAnchorElement>(`a[data-photo-id="${id}"]`);
      if (link === null) throw new Error("strip link missing: " + id);
      link.click();
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
  }, [photoAt(1).id, photoAt(2).id, photoAt(3).id]);
  await expectShowing(page, photoAt(3));
  const passedOver = [photoAt(1), photoAt(2)].flatMap((photo) => [photo.photo.src, photo.large.src]);
  expect(requests.filter((path) => passedOver.includes(path))).toEqual([]);
});

test("a strip choice leaves the page where it is while the photo is partly in view", async ({ page, isMobile }) => {
  test.skip(isMobile, "On a phone the strip sits below the photo; the scroll case is covered above");
  await openViewer(page);
  const item = page.locator(`a[data-photo-id="${photoAt(2).id}"]`);
  await item.scrollIntoViewIfNeeded();
  const mount = page.locator("[data-displayed-photo] > div").first();
  await expect(mount).toBeInViewport();
  const scrollY = await page.evaluate(() => window.scrollY);
  await item.click();
  await expectShowing(page, photoAt(2));
  expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
});

test("the index page opens a shared photo of its collection", async ({ page }) => {
  const kitchens = exhibitionCategory("kitchens");
  const chosen = kitchens?.photos[1];
  if (kitchens === undefined || chosen === undefined) throw new Error("kitchens collection missing");
  await openViewer(page, "/work?photo=" + chosen.id);
  await expect(page.locator("[data-displayed-photo]")).toHaveAttribute("data-displayed-photo", chosen.id);
  await expect(page.locator("[data-viewer-controls]")).toContainText(galleryPosition(2, kitchens.photos.length));
  await expect(page.locator("[data-displayed-photo] figcaption").getByText(chosen.caption, { exact: true })).toBeVisible();
});

test("once the script runs, strip titles drop the open arrow, as a click now shows the photo here", async ({ page }) => {
  await openViewer(page);
  await expect(page.locator("a[data-photo-id]").first().locator('[aria-hidden="true"]')).toHaveCount(0);
});

test.describe("at 320px with reduced motion", () => {
  test.use({ viewport: { width: 320, height: 640 }, reducedMotion: "reduce" });

  test("the viewer fits, its buttons are full touch targets and selection still works", async ({ page }) => {
    await openViewer(page);
    await expectNoHorizontalOverflow(page);
    for (const button of [viewer(page).previous, viewer(page).next]) {
      const box = await button.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
    }
    await viewer(page).next.click();
    await expectShowing(page, photoAt(1));
    await expectNoHorizontalOverflow(page);
  });
});

test("full photograph opens in a dismissible viewer and returns to the selected photo", async ({ page }) => {
  const photo = photoAt(2);
  await openViewer(page, PAGE + "?photo=" + photo.id);
  await expectShowing(page, photo);
  const opener = page.getByRole("link", { name: GALLERY.openFullPhoto });
  await opener.scrollIntoViewIfNeeded();
  const url = page.url();
  const scroll = await page.evaluate(() => window.scrollY);
  await opener.click();
  const dialog = page.getByRole("dialog", { name: photo.label });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toHaveAttribute("src", photo.large.src);
  await expect.poll(() => dialog.locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  const close = dialog.getByRole("button", { name: "Close photograph" });
  await expect(close).toBeInViewport({ ratio: 1 });
  expect((await close.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
  await close.click();
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(page).toHaveURL(url);
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  await expectShowing(page, photo);
  await opener.press("Enter");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(page).toHaveURL(url);
});
