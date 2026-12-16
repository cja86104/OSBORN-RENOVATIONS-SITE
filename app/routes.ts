import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { IS_REVIEW_BUILD } from "../config/build-mode.ts";
import { CONTENT_PAGES } from "./content/pages.ts";
import { PROJECTS } from "./content/projects.ts";

export default [
  index("routes/home.tsx"),
  ...CONTENT_PAGES.map((page) => route(page.path.slice(1), page.file)),
  // The portfolio exists only once there is a real project to show (Phase 5). Each project has its
  // own route, so an unknown project address is the site's 404 in the browser as well as on the host.
  ...(PROJECTS.length > 0 ? [route("work", "routes/work.tsx")] : []),
  ...PROJECTS.map((project) => route(`work/${project.slug}`, "routes/work-project.tsx", { id: `work-${project.slug}` })),
  // The review pages exist only in the local review build, never on the live site.
  ...(IS_REVIEW_BUILD
    ? [
        route("review/navigation", "routes/review-navigation.tsx"),
        route("review/anatomy", "routes/review-anatomy.tsx"),
        route("review/work", "routes/review-work.tsx"),
      ]
    : []),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
