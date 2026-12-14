import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import type { Route } from "./+types/home";
import styles from "./home.module.css";

export function meta(): Route.MetaDescriptors {
  return [
    { title: "Osborn Renovations" },
    // Kept out of search engines until Phase 3 brings approved content (Chris, 2026-12-11).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Home() {
  return (
    <Surface material="granite" className={styles.opening}>
      <div className={`container ${styles.content}`}>
        {/* Chris's provisional headline until John Osborn approves his own line. */}
        <DisplayHeading level={1} size="hero">
          We build what's next.
        </DisplayHeading>
      </div>
    </Surface>
  );
}
