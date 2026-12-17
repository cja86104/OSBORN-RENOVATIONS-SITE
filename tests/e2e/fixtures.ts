import { test as base, expect, type Page } from "@playwright/test";

/**
 * Every test fails if the page throws, logs a console error, or a request fails or
 * returns an error for a built asset. A broken client bundle must not pass silently
 * just because the prerendered HTML looks right.
 */
export const test = base.extend<{ pageProblems: string[] }>({
  pageProblems: [
    async ({ page, javaScriptEnabled }, use) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => {
        problems.push(`page error: ${error.message}`);
      });
      page.on("console", (message) => {
        // A 404 document is logged by the browser as "Failed to load resource"; that is the
        // expected status, and failing assets are caught precisely by the listeners below.
        if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
          problems.push(`console error: ${message.text()}`);
        }
      });
      page.on("requestfailed", (request) => {
        const reason = request.failure()?.errorText ?? "unknown";
        // A test that turns scripts off on purpose: Chromium refuses the page's script files and reports
        // them as blocked ("csp"). Only that expected refusal is ignored; every other failure still counts.
        if (!javaScriptEnabled && request.resourceType() === "script" && reason === "csp") {
          return;
        }
        // The gallery wall cancels its own photo downloads when the visitor leaves (Chromium reports
        // net::ERR_ABORTED, WebKit "cancelled"). Only those deliberate cancellations are ignored.
        const path = new URL(request.url()).pathname;
        if (request.resourceType() === "fetch" && path.startsWith("/work/gallery/") && path.endsWith(".webp") &&
          (reason === "net::ERR_ABORTED" || reason === "cancelled")) {
          return;
        }
        problems.push(`request failed: ${request.url()} (${reason})`);
      });
      page.on("response", (response) => {
        // Only files the page loads count here; the status of the page itself is asserted by each test
        // (navigating to "/assets/" is expected to return the 404 page).
        const isLoadedAsset = !response.request().isNavigationRequest();
        if (isLoadedAsset && new URL(response.url()).pathname.startsWith("/assets/") && response.status() >= 400) {
          problems.push(`asset ${String(response.status())}: ${response.url()}`);
        }
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}
