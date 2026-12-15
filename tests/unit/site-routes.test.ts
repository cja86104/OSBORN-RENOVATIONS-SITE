import { describe, expect, it } from "vitest";
import type { Approval } from "../../app/content/approval.ts";
import { APPROVALS, type ContentKey } from "../../app/content/approvals.ts";
import { type ContentPage, CONTENT_PAGES, REVIEW_PATHS, publishedContentPaths } from "../../app/content/pages.ts";
import { PRERENDERED_PATHS } from "../../app/site-routes.ts";

describe("PRERENDERED_PATHS", () => {
  it("publishes only home and the not-found page while every content page is a draft", () => {
    expect(PRERENDERED_PATHS).toEqual(["/", "/404"]);
  });

  it("contains no duplicates", () => {
    expect(new Set(PRERENDERED_PATHS).size).toBe(PRERENDERED_PATHS.length);
  });

  it("uses absolute paths only", () => {
    for (const path of PRERENDERED_PATHS) {
      expect(path.startsWith("/")).toBe(true);
    }
  });
});

const APPROVED: Approval = { status: "approved", approvedOn: "2026-12-15", by: "John Osborn" };
const PAGES: readonly ContentPage[] = [
  { path: "/services", key: "services", file: "routes/services.tsx", title: "Services" },
  { path: "/about", key: "about", file: "routes/about.tsx", title: "About" },
  { path: "/privacy", key: "privacy", file: "routes/privacy.tsx", title: "Privacy" },
];

function approvalsWith(approved: readonly ContentKey[]): Readonly<Record<ContentKey, Approval>> {
  const table: Record<ContentKey, Approval> = { ...APPROVALS };
  for (const key of approved) {
    table[key] = APPROVED;
  }
  return table;
}

describe("publishedContentPaths", () => {
  it("publishes a content page only once its wording is approved, in page order", () => {
    expect(publishedContentPaths(PAGES, approvalsWith([]))).toEqual([]);
    expect(publishedContentPaths(PAGES, approvalsWith(["privacy", "services"]))).toEqual(["/services", "/privacy"]);
  });

  it("ignores approved wording for a page whose route does not exist yet", () => {
    expect(publishedContentPaths([], approvalsWith(["services"]))).toEqual([]);
  });
});

describe("REVIEW_PATHS", () => {
  it("lists the review index, home and every content page under /review", () => {
    expect(REVIEW_PATHS).toEqual(["/review", "/review/home", ...CONTENT_PAGES.map((page) => `/review${page.path}`)]);
  });
});
