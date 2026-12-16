import type { MetaDescriptor } from "react-router";
import { ButtonLink } from "../components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import styles from "./not-found.module.css";

export function meta(): MetaDescriptor[] {
  // Never indexed, and its links not followed, like every page until the real domain is live in Phase 8.
  return [{ title: "Page not found" }, { name: "robots", content: "noindex, nofollow" }];
}

export default function NotFound() {
  return (
    <Surface material="paper" className={styles.page}>
      <div className={`container ${styles.content}`}>
        <DisplayHeading level={1} size="page">
          Page not found
        </DisplayHeading>
        <ButtonLink to="/" tone="on-light">
          Go to the home page
        </ButtonLink>
      </div>
    </Surface>
  );
}
