/**
 * John Osborn's sign-off on a block of website wording. Only approved wording may reach the
 * live site; drafts are visible only in the local review build (spec 2026-12-15, §5.2).
 */
export type Approval =
  | { readonly status: "draft" }
  | { readonly status: "approved"; readonly approvedOn: string; readonly by: "John Osborn" };

export function isApproved(approval: Approval): boolean {
  return approval.status === "approved";
}
