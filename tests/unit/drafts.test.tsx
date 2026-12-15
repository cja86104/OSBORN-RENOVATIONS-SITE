import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { DraftNote } from "../../app/components/content/DraftNote.tsx";
import type { Approval } from "../../app/content/approval.ts";
import { APPROVALS, type ContentKey } from "../../app/content/approvals.ts";
import { shouldRender } from "../../app/content/drafts.ts";
import ReviewIndex, { meta as reviewIndexMeta } from "../../app/routes/review-index.tsx";

function renderAt(path: string, element: ReactNode): string {
  const Stub = createRoutesStub([{ path: "*", Component: () => element }]);
  return renderToString(<Stub initialEntries={[path]} />);
}

const APPROVED: Approval = { status: "approved", approvedOn: "2026-12-15", by: "John Osborn" };
const table: Readonly<Record<ContentKey, Approval>> = { ...APPROVALS, about: APPROVED, services: { status: "draft" } };

describe("shouldRender", () => {
  it("shows approved wording everywhere and drafts only when drafts are shown", () => {
    expect(shouldRender("about", false, table)).toBe(true);
    expect(shouldRender("about", true, table)).toBe(true);
    expect(shouldRender("services", false, table)).toBe(false);
    expect(shouldRender("services", true, table)).toBe(true);
  });
});

describe("DraftNote", () => {
  it("marks draft wording on review pages", () => {
    expect(renderAt("/review/home", <DraftNote contentKey="home.process" />)).toContain("Draft: awaiting John&#x27;s approval");
  });

  it("shows nothing for approved wording or outside the review pages", () => {
    expect(renderAt("/review/home", <DraftNote contentKey="home.opening" />)).not.toContain("Draft");
    expect(renderAt("/", <DraftNote contentKey="home.process" />)).not.toContain("Draft");
    expect(renderAt("/reviewer", <DraftNote contentKey="home.process" />)).not.toContain("Draft");
  });
});

describe("content review index", () => {
  it("is never indexed", () => {
    expect(reviewIndexMeta()).toEqual([{ title: "Content review" }, { name: "robots", content: "noindex, nofollow" }]);
  });

  it("links to the home review page with how many of its blocks John has approved", () => {
    const html = renderAt("/review", <ReviewIndex />);
    expect(html).toMatch(/href="\/review\/home"/);
    expect(html).toContain("2 of 5 blocks approved");
  });
});
