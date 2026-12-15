import type { MetaDescriptor } from "react-router";
import { Link } from "react-router";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { isApproved } from "../content/approval.ts";
import { APPROVALS, CONTENT_KEYS } from "../content/approvals.ts";
import { CONTENT_PAGES } from "../content/pages.ts";
import styles from "./review-index.module.css";

/** Local review build only: every page with John's approval status, linking to its draft view. */
export function meta(): MetaDescriptor[] {
  return [{ title: "Content review" }, { name: "robots", content: "noindex, nofollow" }];
}

const HOME_KEYS = CONTENT_KEYS.filter((key) => key.startsWith("home."));
const HOME_APPROVED = HOME_KEYS.filter((key) => isApproved(APPROVALS[key])).length;

export default function ReviewIndex() {
  return (
    <Surface material="paper" className={styles.page}>
      <div className={`container ${styles.content}`}>
        <DisplayHeading level={1} size="page">
          Content review
        </DisplayHeading>
        <p className={styles.lead}>Every page as it will read, including wording John has not approved yet.</p>
        <ul className={styles.list}>
          <li>
            <Link to="/review/home">Home</Link>
            <span className={styles.status}>{`${String(HOME_APPROVED)} of ${String(HOME_KEYS.length)} blocks approved`}</span>
          </li>
          {CONTENT_PAGES.map((page) => {
            const approval = APPROVALS[page.key];
            return (
              <li key={page.path}>
                <Link to={`/review${page.path}`}>{page.title}</Link>
                <span className={styles.status}>
                  {approval.status === "approved" ? `Approved ${approval.approvedOn}` : "Draft"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Surface>
  );
}
