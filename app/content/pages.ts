import { type Approval, isApproved } from "./approval.ts";
import { APPROVALS, type ContentKey } from "./approvals.ts";

/** A content page with its own route. A page is listed here once its route file exists. */
export interface ContentPage {
  readonly path: "/services" | "/about" | "/privacy" | "/accessibility";
  readonly key: ContentKey;
  /** Route module, relative to app/. */
  readonly file: string;
  /** Name shown in the content review index. */
  readonly title: string;
}

/** Content pages whose route modules exist, in site order (Tasks 5–7 add them). */
export const CONTENT_PAGES: readonly ContentPage[] = [];

/** Paths of the content pages whose wording John has approved: only these reach the live site. */
export function publishedContentPaths(
  pages: readonly ContentPage[] = CONTENT_PAGES,
  approvals: Readonly<Record<ContentKey, Approval>> = APPROVALS,
): string[] {
  return pages.filter((page) => isApproved(approvals[page.key])).map((page) => page.path);
}

/** Local review build only: the review index, home with its drafts, and every content page. */
export const REVIEW_PATHS: readonly string[] = [
  "/review",
  "/review/home",
  ...CONTENT_PAGES.map((page) => `/review${page.path}`),
];
