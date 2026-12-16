import { type MetaDescriptor, useParams } from "react-router";
import { ProjectPage } from "../components/work/ProjectPage.tsx";
import { PROJECTS, type Project } from "../content/projects.ts";
import NotFound, { meta as notFoundMeta } from "./not-found.tsx";

function projectFor(slug: string | undefined): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function meta({ params }: { params: Readonly<Record<string, string | undefined>> }): MetaDescriptor[] {
  const project = projectFor(params.slug);
  if (project === undefined) {
    return notFoundMeta();
  }
  return [
    { title: `${project.title} | Osborn Renovations` },
    { name: "description", content: project.summary },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

/** One project's page; an unknown project shows the site's not-found page. */
export default function WorkProject() {
  const project = projectFor(useParams().slug);
  return project === undefined ? <NotFound /> : <ProjectPage project={project} />;
}
