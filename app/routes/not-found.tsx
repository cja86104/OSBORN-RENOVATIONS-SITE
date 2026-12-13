import { Link } from "react-router";
import type { Route } from "./+types/not-found";

export function meta(): Route.MetaDescriptors {
  // The not-found page is never indexed, including after the site goes public in Phase 3.
  return [{ title: "Page not found" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <Link to="/">Go to the home page</Link>
    </main>
  );
}
