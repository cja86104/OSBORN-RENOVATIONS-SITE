import type { Photo } from "./photos.ts";
import type { Project } from "./projects.ts";

export type ExhibitService = "kitchens" | "bathrooms" | "basements";

export interface ServiceExhibit {
  readonly service: ExhibitService;
  /** Chris selects a specific gallery photo from an already released project. Never infer its subject. */
  readonly selection: { readonly projectSlug: string; readonly photoLabel: string } | null;
}

/** Until approved project photos arrive, the existing ImageSlot shows the permitted waiting state. */
export const SERVICE_EXHIBITS: readonly ServiceExhibit[] = [
  { service: "kitchens", selection: null },
  { service: "bathrooms", selection: null },
  { service: "basements", selection: null },
];

interface ExhibitPhoto {
  readonly photo: Photo;
  readonly label: string;
  readonly caption: string;
  readonly project: Project;
}

/** Resolve only the actual, explicitly selected project gallery entry. The portfolio publication
 * checks independently enforce consent, releases, file existence and asset registration. */
export function exhibitPhoto(exhibit: ServiceExhibit, projects: readonly Project[]): ExhibitPhoto | null {
  const selection = exhibit.selection;
  if (selection === null) {
    return null;
  }
  const project = projects.find((entry) => entry.slug === selection.projectSlug);
  if (project === undefined) {
    throw new Error(`Service exhibit ${exhibit.service}: selected project is not published`);
  }
  if (!project.services.includes(exhibit.service)) {
    throw new Error(`Service exhibit ${exhibit.service}: selected project does not include this service`);
  }
  const entry = project.photos.find((candidate) => candidate.label === selection.photoLabel);
  if (entry === undefined || entry.photo === null) {
    throw new Error(`Service exhibit ${exhibit.service}: selected photo has not been supplied`);
  }
  return { photo: entry.photo, label: entry.label, caption: entry.caption, project };
}
