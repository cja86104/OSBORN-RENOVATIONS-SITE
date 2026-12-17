import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { IS_REVIEW_BUILD } from "../config/build-mode.ts";
import { CONTENT_PAGES } from "./content/pages.ts";
import { EXHIBITION_SERVICE_SLUGS, galleryPath } from "./content/exhibition-routes.ts";
import { PROJECTS } from "./content/projects.ts";
import { PRERENDERED_PATHS } from "./site-routes.ts";

export default [
  index("routes/home.tsx"),
  ...CONTENT_PAGES.map((page) => route(page.path.slice(1), page.file)),
  // Explicit approved collection and project routes, never a catch-all portfolio slug.
  ...(PRERENDERED_PATHS.includes("/work") ? [route("work", "routes/work.tsx")] : []),
  ...EXHIBITION_SERVICE_SLUGS.map((service) => route(galleryPath(service).slice(1), "routes/work-gallery.tsx", { id: "work-gallery-" + service })),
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
