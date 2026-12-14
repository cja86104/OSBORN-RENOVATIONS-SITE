import { ButtonLink } from "../components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import type { Route } from "./+types/not-found";
import styles from "./not-found.module.css";

export function meta(): Route.MetaDescriptors {
  // The not-found page is never indexed, including after the site goes public in Phase 3.
  return [{ title: "Page not found" }, { name: "robots", content: "noindex" }];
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
