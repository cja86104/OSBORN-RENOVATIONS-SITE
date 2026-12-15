import { isApproved } from "../../content/approval.ts";
import { APPROVALS, type ContentKey } from "../../content/approvals.ts";
import { useShowDrafts } from "../../content/drafts.ts";
import styles from "./DraftNote.module.css";

/** Marks wording John has not approved yet. Shown only on the review build's /review/… pages. */
export function DraftNote({ contentKey }: { contentKey: ContentKey }) {
  const showDrafts = useShowDrafts();
  if (!showDrafts || isApproved(APPROVALS[contentKey])) {
    return null;
  }
  return <p className={styles.note}>Draft: awaiting John's approval</p>;
}
