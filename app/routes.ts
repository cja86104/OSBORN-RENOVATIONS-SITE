import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { IS_REVIEW_BUILD } from "../config/build-mode.ts";
import { isApproved } from "./content/approval.ts";
import { APPROVALS } from "./content/approvals.ts";
import { CONTENT_PAGES } from "./content/pages.ts";

/** Live routes: home, content pages John has approved, and the not-found page. */
const publishedPages = CONTENT_PAGES.filter((page) => isApproved(APPROVALS[page.key]));

/** Local review build only: every page with its drafts under /review, plus the navigation review. */
const reviewRoutes = [
  route("review", "routes/review-index.tsx"),
  route("review/home", "routes/home.tsx", { id: "review-home" }),
  ...CONTENT_PAGES.map((page) => route(`review${page.path}`, page.file, { id: `review-${page.path.slice(1)}` })),
  route("review/navigation", "routes/review-navigation.tsx"),
];

export default [
  index("routes/home.tsx"),
  ...publishedPages.map((page) => route(page.path.slice(1), page.file)),
  ...(IS_REVIEW_BUILD ? reviewRoutes : []),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
