import type { Photo } from "./photos.ts";
import type { Project } from "./projects.ts";

export type ExhibitService = "kitchens" | "bathrooms" | "basements";

export interface HomepageExhibitPhoto {
  readonly homepagePhoto: Photo;
  readonly label: string;
  readonly caption: string;
}

export interface ServiceExhibit {
  readonly service: ExhibitService;
  /** Explicit published gallery selection or separately released homepage photograph. */
  readonly selection: { readonly projectSlug: string; readonly photoLabel: string } | HomepageExhibitPhoto | null;
}

export const SERVICE_EXHIBITS: readonly ServiceExhibit[] = [
  {
    service: "kitchens",
    selection: {
      homepagePhoto: {
        src: "/services/exhibits/kitchen-720.webp",
        srcSet: "/services/exhibits/kitchen-720.webp 720w, /services/exhibits/kitchen-1440.webp 1440w",
        width: 720, height: 480,
        alt: "Open kitchen with wood cabinets, a wood range hood, gray mosaic tile backsplash, dark countertops and stainless steel appliances.",
      },
      label: "Kitchen renovation",
      caption: "Wood cabinetry, mosaic backsplash, dark countertops and plank flooring.",
    },
  },
  {
    service: "bathrooms",
    selection: {
      homepagePhoto: {
        src: "/services/exhibits/bathroom-720.webp",
        srcSet: "/services/exhibits/bathroom-720.webp 720w, /services/exhibits/bathroom-1440.webp 1440w",
        width: 720, height: 480,
        alt: "Bathroom with a freestanding white tub, two grey vanities and large-format floor tile.",
      },
      label: "Bathroom renovation",
      caption: "Freestanding tub, dual vanities and tiled floor.",
    },
  },
  {
    service: "basements",
    selection: {
      homepagePhoto: {
        src: "/services/exhibits/basement-720.webp",
        srcSet: "/services/exhibits/basement-720.webp 720w, /services/exhibits/basement-1440.webp 1440w",
        width: 720, height: 480,
        alt: "Finished basement with grey walls, wood-look flooring, recessed lighting, staircase and daylight through glass doors.",
      },
      label: "Basement finishing",
      caption: "Finished walls, flooring, recessed lighting and stair railing.",
    },
  },
];

interface ExhibitPhoto {
  readonly photo: Photo;
  readonly label: string;
  readonly caption: string;
  readonly project: Project | null;
}

/** Resolve only an explicit selection. The build independently checks each photo's publication
 * authorization, registered derivatives and files. Homepage photos do not create portfolio entries. */
export function exhibitPhoto(exhibit: ServiceExhibit, projects: readonly Project[]): ExhibitPhoto | null {
  const selection = exhibit.selection;
  if (selection === null) {
    return null;
  }
  if ("homepagePhoto" in selection) {
    return { photo: selection.homepagePhoto, label: selection.label, caption: selection.caption, project: null };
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
