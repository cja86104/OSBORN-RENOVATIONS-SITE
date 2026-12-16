import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { COMPANY } from "../../app/content/company.ts";
import { HOME } from "../../app/content/home.ts";
import { ANATOMY } from "../../app/content/anatomy.ts";

for (const width of [320, 390, 768, 896, 1280]) {
  test(`opening preserves reading order and fits at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const opening = page.locator("#opening");
    const heading = opening.getByRole("heading", { level: 1, name: COMPANY.headline });
    const call = opening.getByRole("link", { name: `Call or text ${COMPANY.phone.display}` });
    const illustration = opening.getByRole("img", { name: "Illustration of the completed Anatomy house with lit windows and porch light" });
    const explore = opening.getByRole("link", { name: "Explore the build" });
    await expect(heading).toBeVisible();
    await expect(opening.getByText(HOME.intro, { exact: true })).toBeVisible();
    await expect(illustration).toBeVisible();
    await expect(opening.locator("figcaption")).toHaveText("Architectural illustration, not an actual Osborn project.");
    await expect(opening.locator("canvas")).toHaveCount(0);
    await expect(opening.locator("img")).toHaveCount(1);
    await expect(illustration).toHaveAttribute("srcset", "/anatomy/opening-720.webp 720w, /anatomy/opening-1440.webp 1440w");
    await expect.poll(() => illustration.evaluate((element) => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true);
    await expect(call).toHaveAttribute("href", `tel:${COMPANY.phone.tel}`);
    await expect(explore).toHaveAttribute("href", "#anatomy-of-a-build");
    for (const link of [call, explore]) {
      const bounds = await link.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44);
    }
    const titleBox = await heading.boundingBox();
    const callBox = await call.boundingBox();
    const graphicBox = await illustration.boundingBox();
    if (titleBox === null || callBox === null || graphicBox === null) throw new Error("Opening is missing layout bounds");
    expect(callBox.y).toBeGreaterThan(titleBox.y + titleBox.height);
    const wide = await page.evaluate(() => matchMedia("(min-width: 56em)").matches);
    if (wide) expect(graphicBox.x).toBeGreaterThanOrEqual(titleBox.x + titleBox.width);
    else expect(graphicBox.y).toBeGreaterThan(callBox.y + callBox.height);
    await expectNoHorizontalOverflow(page);
  });
}

test("the opening's keyboard wayfinding reaches the existing Anatomy section", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('#opening a[href="#anatomy-of-a-build"]');
  await link.focus();
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/#anatomy-of-a-build");
  await expect(page.locator("#anatomy-of-a-build").getByRole("heading", { name: ANATOMY.heading })).toBeInViewport();
});

test("the opening is readable and navigable without scripts and with reduced motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#opening").getByRole("img", { name: "Illustration of the completed Anatomy house with lit windows and porch light" })).toBeVisible();
    await page.locator('#opening a[href="#anatomy-of-a-build"]').click();
    await expect(page).toHaveURL("/#anatomy-of-a-build");
    await expect(page.locator("#anatomy-of-a-build").getByRole("heading", { name: ANATOMY.heading })).toBeInViewport();
  } finally {
    await context.close();
  }
});

for (const path of ["/services", "/about"]) {
  test(`${path} shares the graphite contact closing and real contact destinations`, async ({ page }) => {
    await page.goto(path);
    const closing = page.locator("main section.material-graphite address");
    await expect(closing).toHaveCount(1);
    await expect(closing.locator(`a[href="tel:${COMPANY.phone.tel}"]`)).toBeVisible();
    await expect(closing.locator(`a[href="mailto:${COMPANY.email.address}"]`)).toHaveCount(COMPANY.email.verified ? 1 : 0);
    await expectNoHorizontalOverflow(page);
  });
}
