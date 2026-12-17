import { defineConfig, devices } from "@playwright/test";

const BASE_URL = "http://127.0.0.1:4173";
// The local review build (npm run build:review) adds /review/navigation, /review/anatomy, /review/work and /review/detail-room.
const REVIEW_URL = "http://127.0.0.1:4174";
// The menu spec needs the review build, where every navigation item has a destination; the work spec
// needs /review/work (Phase 5). The specimen spec exercises /review/detail-room only.
const REVIEW_SPECS = "**/{menu,work,detail-room-specimens}.spec.ts";

export default defineConfig({
  testDir: "tests/e2e",
  testMatch: "**/*.spec.ts",
  forbidOnly: true,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
  },
  // Firefox is added in Phase 8 (Chris, 2026-12-11). iPhone here is WebKit emulation, not a physical device.
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] }, testIgnore: REVIEW_SPECS },
    { name: "mobile-webkit", use: { ...devices["iPhone 15"] }, testIgnore: REVIEW_SPECS },
    {
      name: "review-desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 }, baseURL: REVIEW_URL },
      testMatch: REVIEW_SPECS,
    },
    { name: "review-mobile", use: { ...devices["iPhone 15"], baseURL: REVIEW_URL }, testMatch: REVIEW_SPECS },
  ],
  // Started one after the other, so the two builds never run at the same time.
  webServer: [
    {
      command: "npm run build && node tests/e2e/serve.ts",
      url: BASE_URL,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: "npm run build:review && node tests/e2e/serve.ts build-review/client 4174",
      url: REVIEW_URL,
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
});
