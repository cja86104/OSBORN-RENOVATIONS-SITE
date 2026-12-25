import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

test("home page loads with status 200", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "TEAMWORK MAKES THE DREAM WORK." })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  await expectNoHorizontalOverflow(page);
});

test("home page ignores tracking query strings", async ({ page }) => {
  const response = await page.goto("/?utm_source=test");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "TEAMWORK MAKES THE DREAM WORK." })).toBeVisible();
});

for (const path of ["/does-not-exist", "/services/kitchens/extra", "/404", "/assets", "/assets/"]) {
  test(`unknown path ${path} returns a real 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    await expect(page).toHaveTitle("Page not found");
    await expectNoHorizontalOverflow(page);
  });
}

test("not-found page links back to the home page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "TEAMWORK MAKES THE DREAM WORK." })).toBeVisible();
});

test("not-found page hydrates at a nested unknown URL and navigates without a reload", async ({ page }) => {
  await page.goto("/services/kitchens/extra");
  const link = page.getByRole("link", { name: "Go to the home page" });
  // React 19 tags every element it hydrates with a "__reactProps$<id>" key; wait for it on the link.
  await link.evaluate((element) =>
    new Promise<void>((resolve) => {
      const check = (): void => {
        if (Object.keys(element).some((key) => key.startsWith("__reactProps$"))) {
          resolve();
        } else {
          requestAnimationFrame(check);
        }
      };
      check();
    }),
  );
  // A marker on window survives client-side navigation but not a full page load.
  await page.evaluate(() => {
    Object.assign(window, { e2eSamePageMarker: true });
  });
  await link.click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "TEAMWORK MAKES THE DREAM WORK." })).toBeVisible();
  await expect(page).toHaveTitle("Osborn Renovations");
  const keptMarker = await page.evaluate(() => "e2eSamePageMarker" in window);
  expect(keptMarker).toBe(true);
});

test("Home is the first item at the top of the page and leads back to the home page", async ({ page }) => {
  await page.goto("/services");
  const menu = page.locator("header").getByRole("button", { name: "Menu" });
  // Inline on a wide screen; first in the Menu on a phone.
  const wide = await page.evaluate(() => matchMedia("(min-width: 64em)").matches);
  if (!wide) await menu.click();
  const nav = page.getByRole("navigation", { name: wide ? "Main" : "Main menu", exact: true });
  await expect(nav.getByRole("link").first()).toHaveText("Home");
  await nav.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1, name: "TEAMWORK MAKES THE DREAM WORK." })).toBeVisible();
  await expect(page.locator("dialog[open]")).toHaveCount(0);
});

test("keyboard users can skip straight to the page content", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "Tab navigation is a desktop keyboard behaviour");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

for (const path of ["/", "/does-not-exist"]) {
  test(`footer sits at the bottom of the screen on a short page (${path})`, async ({ page }) => {
    await page.goto(path);
    const viewportHeight = page.viewportSize()?.height ?? 0;
    const footer = await page.locator("footer").boundingBox();
    expect(footer).not.toBeNull();
    expect((footer?.y ?? 0) + (footer?.height ?? 0)).toBeGreaterThanOrEqual(viewportHeight - 1);
  });
}

for (const width of [320, 390, 768, 1280]) {
  for (const path of ["/", "/does-not-exist"]) {
    test(`no sideways scrolling at ${String(width)}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expectNoHorizontalOverflow(page);
    });
  }
}

for (const path of ["/", "/does-not-exist"]) {
  test(`every page shows the phone and the PA registration in the footer (${path})`, async ({ page }) => {
    await page.goto(path);
    const footer = page.locator("footer");
    await expect(footer.getByRole("link", { name: "717-701-5458" })).toHaveAttribute("href", "tel:+17177015458");
    await expect(footer).toContainText("PA Home Improvement Contractor Registration PA080439 · Insured");
    await expect(footer).toContainText("Carlisle, PA");
  });
}

for (const width of [320, 390]) {
  test(`phones get a Call link and a Menu in the header bar at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const call = page.locator("header").getByRole("link", { name: "Call Osborn Renovations at 717-701-5458" });
    await expect(call).toBeVisible();
    await expect(call).toHaveAttribute("href", "tel:+17177015458");
    await expect(page.locator("header").getByRole("button", { name: "Menu" })).toBeVisible();
  });

  test(`the header wordmark keeps its proportions at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const wordmark = page.locator("header").getByRole("img", { name: "Osborn Renovations" });
    await expect(wordmark).toBeVisible();
    const ratios = await wordmark.evaluate((element) => {
      if (!(element instanceof HTMLImageElement)) {
        throw new Error("The header wordmark is not an image.");
      }
      const box = element.getBoundingClientRect();
      return { rendered: box.width / box.height, natural: element.naturalWidth / element.naturalHeight };
    });
    expect(Math.abs(ratios.rendered - ratios.natural)).toBeLessThan(0.02);
  });
}

test("the Services page loads directly and from the footer", async ({ page }) => {
  const response = await page.goto("/services");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Every part. Every trade. Built with purpose." })).toBeVisible();
  await expect(page.getByRole("heading", { level: 3, name: "Bathroom remodels" })).toBeVisible();
  await expect(page).toHaveTitle("Services | Osborn Renovations");
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/services$/);
});

for (const width of [320, 390, 768, 1280]) {
  test(`no sideways scrolling at ${String(width)}px on /services`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/services");
    await expectNoHorizontalOverflow(page);
  });
}

test("desktops get Call or text in the header", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const header = page.locator("header");
  await expect(header.getByRole("link", { name: "Call or text" })).toHaveAttribute("href", "tel:+17177015458");
  await expect(header.getByRole("link", { name: "Call Osborn Renovations at 717-701-5458" })).toBeHidden();
});

test("the home page offers a Call or text button and John's promise", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main").getByRole("link", { name: "Call or text 717-701-5458" })).toHaveAttribute(
    "href",
    "tel:+17177015458",
  );
  await expect(page.getByRole("main")).toContainText("If it's not right, we make it right.");
});

test("the About page loads directly and from the footer", async ({ page }) => {
  const response = await page.goto("/about");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "About" })).toBeVisible();
  await expect(page.getByText("John Osborn, Owner").first()).toBeVisible();
  await expect(page).toHaveTitle("About | Osborn Renovations");
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
});

for (const width of [320, 390, 768, 1280]) {
  test(`no sideways scrolling at ${String(width)}px on /about`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/about");
    await expectNoHorizontalOverflow(page);
  });
}

const LEGAL_PAGES: readonly { path: string; title: string }[] = [
  { path: "/privacy", title: "Privacy" },
  { path: "/accessibility", title: "Accessibility" },
];

for (const { path, title } of LEGAL_PAGES) {
  test(`the ${title} page loads directly and from the footer`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page).toHaveTitle(`${title} | Osborn Renovations`);
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: title }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });

  for (const width of [320, 1280]) {
    test(`no sideways scrolling at ${String(width)}px on ${path}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expectNoHorizontalOverflow(page);
    });
  }
}
