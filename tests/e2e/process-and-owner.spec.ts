import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";
import { ABOUT } from "../../app/content/about.ts";
import { COMPANY } from "../../app/content/company.ts";
import { HOME } from "../../app/content/home.ts";

for (const width of [320, 390, 768, 1088, 1280]) {
  test(`construction milestones and owner/contact fit at ${String(width)}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const process = page.locator("#construction-process");
    const closing = page.locator("#owner-and-contact");
    const list = process.getByRole("list");
    const steps = list.getByRole("listitem");
    await expect(process.getByRole("heading", { name: HOME.process.heading })).toBeVisible();
    await expect(steps).toHaveCount(HOME.process.steps.length);
    for (const [index, step] of HOME.process.steps.entries()) {
      const item = steps.nth(index);
      await expect(item.getByRole("heading", { name: step.title, exact: true })).toBeVisible();
      await expect(item.getByText(step.text, { exact: true })).toBeVisible();
      await expect(item.locator('span[aria-hidden="true"]')).toHaveText(String(index + 1).padStart(2, "0"));
    }
    const nodes = await steps.locator('span[aria-hidden="true"]').evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y } = element.getBoundingClientRect();
        return { x, y };
      }),
    );
    const horizontal = await page.evaluate(() => matchMedia("(min-width: 68em)").matches);
    for (const [index, node] of nodes.entries()) {
      if (index === 0) continue;
      const previous = nodes[index - 1];
      if (previous === undefined) throw new Error("Missing previous milestone");
      expect(horizontal ? node.x : node.y).toBeGreaterThan(horizontal ? previous.x : previous.y);
      expect(Math.abs(horizontal ? node.y - previous.y : node.x - previous.x)).toBeLessThan(1);
    }
    await expect(closing.locator("blockquote")).toHaveText(COMPANY.promise);
    await expect(closing.locator("figcaption")).toHaveText(`${COMPANY.owner.name}, ${COMPANY.owner.title}`);
    await expect(closing.getByText(ABOUT.credentials, { exact: true })).toBeVisible();
    await expect(closing.getByRole("heading", { name: HOME.contact.heading })).toBeVisible();
    const links = [closing.locator('a[href="/about"]'), closing.locator(`a[href="tel:${COMPANY.phone.tel}"]`)];
    const email = closing.locator(`a[href="mailto:${COMPANY.email.address}"]`);
    if (COMPANY.email.verified) links.push(email);
    else await expect(email).toHaveCount(0);
    for (const link of links) {
      await link.scrollIntoViewIfNeeded();
      const bounds = await link.boundingBox();
      expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44);
    }
    await expectNoHorizontalOverflow(page);
  });
}

test("the owner link is keyboard accessible and opens the real About page", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('#owner-and-contact a[href="/about"]');
  await link.focus();
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/about");
  await expect(page.getByText(ABOUT.credentials, { exact: true })).toBeVisible();
});

test("process and owner/contact remain available with no scripts and reduced motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#construction-process").getByRole("listitem")).toHaveCount(HOME.process.steps.length);
    await expect(page.locator("#owner-and-contact blockquote")).toHaveText(COMPANY.promise);
    await page.locator('#owner-and-contact a[href="/about"]').click();
    await expect(page).toHaveURL("/about");
  } finally {
    await context.close();
  }
});
