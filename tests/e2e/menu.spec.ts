import type { Locator, Page } from "@playwright/test";
import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

// Runs only against the review build (npm run build:review), where every navigation item has a
// destination on /review/navigation. Projects: review-desktop (Chromium) and review-mobile (iPhone 15, WebKit).
const REVIEW_PATH = "/review/navigation";
const HEADER_ITEMS = ["Home", "Services", "Our Work", "About", "Client Portal", "Request an Estimate", "Call or text"];
const PHONE = { width: 390, height: 844 };
// The inline header starts at 64em: 1024px at the browser's default 16px font, more with a larger one.
const DESKTOP_WIDTHS = [1024, 1100, 1280, 1440];

function menuButton(page: Page): Locator {
  // Located by markup, not role: while the modal menu is open the rest of the page is inert.
  return page.locator("header button[aria-controls]");
}

function menuDialog(page: Page): Locator {
  return page.getByRole("dialog", { name: "Menu" });
}

async function focusIsInside(dialog: Locator): Promise<boolean> {
  return dialog.evaluate((element) => element.contains(document.activeElement));
}

async function pageOverflow(page: Page): Promise<string> {
  return page.evaluate(() => getComputedStyle(document.documentElement).overflow);
}

test.describe("desktop header", () => {
  test.skip(({ isMobile }) => isMobile, "The inline header shows from 960px");

  test("shows every item inline and no Menu button", async ({ page }) => {
    await page.goto(REVIEW_PATH);
    const mainNav = page.getByRole("navigation", { name: "Main", exact: true });
    for (const label of HEADER_ITEMS) {
      await expect(mainNav.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await expect(menuButton(page)).toBeHidden();
    await expectNoHorizontalOverflow(page);
  });

  for (const width of DESKTOP_WIDTHS) {
    test(`the inline header fits at ${String(width)}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(REVIEW_PATH);
      await expect(menuButton(page)).toBeHidden();
      await expectNoHorizontalOverflow(page);
    });
  }

  test("the header still fits when the browser's default font size is larger", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Only Chromium lets a test change the default font size");
    // Same as a visitor choosing a 20px ("large") default font in the browser settings.
    const devtools = await page.context().newCDPSession(page);
    await devtools.send("Page.setFontSizes", { fontSizes: { standard: 20 } });
    for (const width of [960, ...DESKTOP_WIDTHS, 1600]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(REVIEW_PATH);
      await expectNoHorizontalOverflow(page);
    }
  });

  test("Tab moves from the skip link through the wordmark and every item in order", async ({ page }) => {
    await page.goto(REVIEW_PATH);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    const header = page.locator("header");
    for (const name of ["Osborn Renovations", ...HEADER_ITEMS]) {
      await page.keyboard.press("Tab");
      await expect(header.getByRole("link", { name, exact: true })).toBeFocused();
    }
  });
});

test.describe("phone menu", () => {
  test.beforeEach(async ({ page, isMobile }) => {
    // The iPhone project already has a phone screen; Chromium is narrowed to one so both engines run these.
    if (!isMobile) {
      await page.setViewportSize(PHONE);
    }
    await page.goto(REVIEW_PATH);
  });

  test("shows a Call link beside Menu in the header bar", async ({ page }) => {
    const call = page.locator("header").getByRole("link", { name: "Call Osborn Renovations at 717-701-5458" });
    await expect(call).toBeVisible();
    await expect(call).toHaveAttribute("href", "tel:+17177015458");
    await expect(menuButton(page)).toBeVisible();
    const callBox = await call.boundingBox();
    expect(callBox?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test("opens from Menu, keeps keyboard focus inside and closes on Escape", async ({ page }) => {
    const button = menuButton(page);
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.click();
    const dialog = menuDialog(page);
    await expect(dialog).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    expect(await focusIsInside(dialog)).toBe(true);
    const tabOrder = ["Close", ...HEADER_ITEMS, "Close"];
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    for (const name of tabOrder.slice(1)) {
      await page.keyboard.press("Tab");
      await expect(dialog.getByRole(name === "Close" ? "button" : "link", { name, exact: true })).toBeFocused();
    }
    for (let press = 1; press <= 12; press += 1) {
      await page.keyboard.press("Tab");
      expect(await focusIsInside(dialog), `focus after Tab ${String(press)}`).toBe(true);
    }
    for (let press = 1; press <= 12; press += 1) {
      await page.keyboard.press("Shift+Tab");
      expect(await focusIsInside(dialog), `focus after Shift+Tab ${String(press)}`).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("Close shuts the menu and returns focus to Menu", async ({ page }) => {
    const button = menuButton(page);
    await button.click();
    const dialog = menuDialog(page);
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("the page behind the open menu cannot scroll", async ({ page }) => {
    await menuButton(page).click();
    await expect(menuDialog(page)).toBeVisible();
    await expect.poll(() => pageOverflow(page)).toBe("hidden");
    await menuDialog(page).getByRole("button", { name: "Close" }).click();
    // The dialog's close event, which unlocks the page, fires just after close() returns.
    await expect.poll(() => pageOverflow(page)).toBe("visible");
  });

  test("a mouse wheel does not move the page while the menu is open", async ({ page, isMobile }) => {
    test.skip(isMobile, "Playwright cannot send mouse-wheel events to mobile WebKit");
    await menuButton(page).click();
    await expect(menuDialog(page)).toBeVisible();
    const before = await page.evaluate(() => window.scrollY);
    await page.mouse.move(PHONE.width / 2, PHONE.height / 2);
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.scrollY)).toBe(before);
    await menuDialog(page).getByRole("button", { name: "Close" }).click();
    await page.mouse.wheel(0, 800);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
  });

  test("choosing Our Work closes the menu and goes to its section", async ({ page }) => {
    await menuButton(page).click();
    const dialog = menuDialog(page);
    await dialog.getByRole("link", { name: "Our Work", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#review-our-work$/);
    // The visitor went somewhere: focus moves to the page content (not back up to Menu) and the
    // view stays on the chosen section.
    await expect(page.locator("#main-content")).toBeFocused();
    await expect(page.locator("#review-our-work")).toBeInViewport();
  });

  test("a closing menu cannot be tapped while it fades out", async ({ page }) => {
    await menuButton(page).click();
    const dialog = menuDialog(page);
    await dialog.getByRole("button", { name: "Close" }).click();
    expect(await page.locator("dialog").evaluate((element) => getComputedStyle(element).pointerEvents)).toBe("none");
    await expect(dialog).toBeHidden();
  });

  test("going back while the menu is open closes it and unlocks the page", async ({ page }) => {
    // A first in-page step, so there is somewhere to go back to without leaving the page.
    await page.getByRole("link", { name: "Next: Steel" }).click();
    await expect(page).toHaveURL(/#review-our-work$/);
    await menuButton(page).click();
    await expect(menuDialog(page)).toBeVisible();
    await page.goBack();
    await expect(menuDialog(page)).toBeHidden();
    await expect.poll(() => pageOverflow(page)).toBe("visible");
    await expect(page.locator("#main-content")).toBeFocused();
  });

  test("leaving the page with the menu open leaves no locked or covered page behind", async ({ page }) => {
    await page.locator("header").getByRole("link", { name: "Osborn Renovations", exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/review\/navigation\/?$/);
    // The address changes before the page is drawn; wait until this page is really on screen, as a
    // person would, before opening the menu (opening it during the change closes it as the page lands).
    await expect(page).toHaveTitle("Navigation review");
    await expect(page.getByRole("heading", { name: "From the ground up." })).toHaveCount(0);
    await menuButton(page).click();
    await expect(menuDialog(page)).toBeVisible();
    // Forward to the home page: this page's header, and its open menu, are removed.
    await page.goForward();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect.poll(() => pageOverflow(page)).toBe("visible");
  });

  test("widening the screen to desktop closes the menu and lets the page scroll again", async ({ page }) => {
    await menuButton(page).click();
    const dialog = menuDialog(page);
    await expect(dialog).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(dialog).toBeHidden();
    await expect.poll(() => pageOverflow(page)).toBe("visible");
    // The Menu button is gone at this width, so focus goes to the wordmark, not the page body.
    await expect(page.locator("header").getByRole("link", { name: "Osborn Renovations", exact: true })).toBeFocused();
  });
});

test("the menu does not animate when reduced motion is requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(REVIEW_PATH);
  const duration = await page.locator("dialog").evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(duration).toBe("0s");
});

for (const width of [320, 390, 640, 768]) {
  test(`no sideways scrolling at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(REVIEW_PATH);
    await expectNoHorizontalOverflow(page);
  });
}
