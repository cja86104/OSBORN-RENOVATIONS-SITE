import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { IS_REVIEW_BUILD } from "../config/build-mode.ts";
import { CONTENT_PAGES } from "./content/pages.ts";

export default [
  index("routes/home.tsx"),
  ...CONTENT_PAGES.map((page) => route(page.path.slice(1), page.file)),
  // The review pages exist only in the local review build, never on the live site.
  ...(IS_REVIEW_BUILD
    ? [route("review/navigation", "routes/review-navigation.tsx"), route("review/anatomy", "routes/review-anatomy.tsx")]
    : []),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
