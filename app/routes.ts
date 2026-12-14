import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { IS_REVIEW_BUILD } from "../config/build-mode.ts";

export default [
  index("routes/home.tsx"),
  // The navigation review page exists only in the local review build, never on the live site.
  ...(IS_REVIEW_BUILD ? [route("review/navigation", "routes/review-navigation.tsx")] : []),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
