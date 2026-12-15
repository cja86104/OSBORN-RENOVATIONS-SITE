import { useLocation } from "react-router";
import { type Approval, isApproved } from "./approval.ts";
import { APPROVALS, type ContentKey } from "./approvals.ts";

/**
 * True on the local review build's /review/… pages, where draft wording is shown for John to
 * read. Those routes exist only in the review build, so the live site never shows drafts.
 */
export function useShowDrafts(): boolean {
  return useLocation().pathname.startsWith("/review/");
}

/** Approved wording always renders; a draft renders only where drafts are shown. */
export function shouldRender(
  key: ContentKey,
  showDrafts: boolean,
  approvals: Readonly<Record<ContentKey, Approval>> = APPROVALS,
): boolean {
  return showDrafts || isApproved(approvals[key]);
}
