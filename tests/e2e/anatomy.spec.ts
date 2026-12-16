import { expect, expectNoHorizontalOverflow, test } from "./fixtures.ts";

const STAGES = ["Foundation", "Framing", "Roof & walls", "Systems", "Finishes", "Complete"];

test("each stage button scrolls to its stage and marks itself current", async ({ page }) => {
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  for (const name of ["Systems", "Framing", "Complete"]) {
    const button = stages.getByRole("button", { name, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-current", "step");
    await expect(stages.locator('[aria-current="step"]')).toHaveCount(1);
  }
});

test("the stage buttons are reachable by keyboard with a visible focus ring", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "WebKit's Tab skips buttons unless the user turns on full keyboard access.");
  await page.goto("/");
  const stages = page.getByRole("navigation", { name: "Build stages" });
  await stages.getByRole("button", { name: "Foundation", exact: true }).focus();
  for (const name of STAGES.slice(1)) {
    await page.keyboard.press("Tab");
    const button = stages.getByRole("button", { name, exact: true });
    await expect(button).toBeFocused();
    const outline = await button.evaluate((element) => getComputedStyle(element).outlineStyle);
    expect(outline).not.toBe("none");
  }
});

test("the blueprint drawing shows before any 3D", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Blueprint of the house" })).toBeVisible();
  await expect(page.getByText("Illustration, not an Osborn project")).toBeVisible();
});

for (const width of [320, 390, 768, 1280]) {
  test(`no sideways scrolling at ${String(width)}px through the Anatomy of a Build`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Build stages" }).getByRole("button", { name: "Systems", exact: true }).click();
    await expectNoHorizontalOverflow(page);
  });
}
