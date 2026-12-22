import { type MetaDescriptor, useLocation } from "react-router";
import { ProjectPage } from "../components/work/ProjectPage.tsx";
import { PROJECTS, type Project } from "../content/projects.ts";
import { canonicalLink } from "../site-config.ts";
import NotFound, { meta as notFoundMeta } from "./not-found.tsx";

/** The project whose page this address is (/work/<slug>, with or without a trailing slash). */
function projectFor(pathname: string): Project | undefined {
  const slug = pathname.replace(/^\/work\//, "").replace(/\/$/, "");
  return PROJECTS.find((project) => project.slug === slug);
}

export function meta({ location }: { location: { readonly pathname: string } }): MetaDescriptor[] {
  const project = projectFor(location.pathname);
  if (project === undefined) {
    return notFoundMeta();
  }
  return [
    { title: `${project.title} | Osborn Renovations` },
    { name: "description", content: project.summary },
    canonicalLink(location.pathname),
  ];
}

/** One project's page. Each project has its own route; the not-found branch is a safeguard. */
export default function WorkProject() {
  const project = projectFor(useLocation().pathname);
  return project === undefined ? <NotFound /> : <ProjectPage project={project} />;
}
