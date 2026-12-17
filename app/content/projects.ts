import type { Photo } from "./photos.ts";

/**
 * A project's release references: opaque IDs ("REL-2027-001") pointing into Chris's private log of
 * John's release and the homeowner's consent. The records live in project-releases.ts, which page
 * code never imports.
 */
export interface ProjectRelease {
  readonly owner: string;
  readonly homeowner: string;
}

/** One photo place on a project page: the photo once supplied, otherwise "Image coming soon". */
export interface ProjectPhoto {
  /** What the photo shows ("Finished kitchen"); named to screen readers while it waits. */
  readonly label: string;
  readonly photo: Photo | null;
  readonly caption: string;
}

/**
 * A published Osborn project: the public projection only (blueprint §08.4). No homeowner name,
 * street address, exact date, price or private link ever goes here.
 */
export interface Project {
  /** Lower-case words joined by hyphens; the page is /work/<slug>. */
  readonly slug: string;
  readonly title: string;
  /** One or two sentences for the portfolio grid. */
  readonly summary: string;
  /** Service slugs from app/content/services.ts. */
  readonly services: readonly string[];
  /** Town only: "<Town>, PA". */
  readonly town: string;
  readonly story: readonly string[];
  readonly photos: readonly ProjectPhoto[];
  /** A real matched before/after pair, only when both photos are supplied. */
  readonly comparison: { readonly before: Photo; readonly after: Photo; readonly caption: string } | null;
}

/**
 * The published projects, newest first. Empty until John supplies a real project. Add an entry only
 * with John's real details, its release IDs in project-releases.ts (John's release and the
 * homeowner's consent, recorded privately), and an asset-register row for every supplied photo. The
 * build refuses a list that fails checkProjects. To unpublish: clear any reference in service-exhibits.ts,
 * restore its pending-slot test entry, delete the project entry, its release record and its photos, then rebuild.
 */
export const PROJECTS: readonly Project[] = [];

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TOWN = /^[A-Z][A-Za-z .'-]*, PA$/;
const RELEASE_ID = /^REL-\d{4}-\d{3}$/;

function blank(text: string): boolean {
  return text.trim() === "";
}

/** Every problem with the project list, as "<slug>: <problem>"; empty when it can be published. */
export function checkProjects(
  projects: readonly Project[],
  serviceSlugs: readonly string[],
  releases: Readonly<Record<string, ProjectRelease>>,
): string[] {
  const problems: string[] = [];
  const known = new Set(serviceSlugs);
  const seen = new Set<string>();
  for (const project of projects) {
    const name = project.slug === "" ? "(no slug)" : project.slug;
    const problem = (text: string): void => {
      problems.push(`${name}: ${text}`);
    };
    if (seen.has(project.slug)) {
      problem("duplicate slug");
    }
    seen.add(project.slug);
    if (!SLUG.test(project.slug)) {
      problem("slug must be lower-case words joined by hyphens");
    }
    if (project.slug === "gallery") {
      problem("gallery is reserved for the photographic exhibition");
    }
    if (blank(project.title)) {
      problem("no title");
    }
    if (blank(project.summary)) {
      problem("no summary");
    }
    if (project.story.length === 0 || project.story.some(blank)) {
      problem("story missing or has an empty paragraph");
    }
    if (project.services.length === 0) {
      problem("no service");
    }
    for (const service of project.services) {
      if (!known.has(service)) {
        problem(`unknown service ${service}`);
      }
    }
    if (!TOWN.test(project.town)) {
      problem(`town must be "<Town>, PA" only, got "${project.town}"`);
    }
    const labels = new Set<string>();
    for (const { label, photo, caption } of project.photos) {
      if (labels.has(label)) {
        problem(`two photos labelled "${label}"`);
      }
      labels.add(label);
      if (blank(label) || blank(caption)) {
        problem("a photo has no label or caption");
      }
      if (photo !== null && blank(photo.alt)) {
        problem(`photo "${label}" has no alt text`);
      }
    }
    if (project.comparison !== null) {
      const { before, after, caption } = project.comparison;
      if (blank(before.alt) || blank(after.alt) || blank(caption)) {
        problem("comparison needs alt text on both photos and a caption");
      }
    }
    const release = Object.hasOwn(releases, project.slug) ? releases[project.slug] : undefined;
    if (release === undefined) {
      problem("no release record (John's release and the homeowner's consent) in project-releases.ts");
    } else if (!RELEASE_ID.test(release.owner) || !RELEASE_ID.test(release.homeowner)) {
      problem('release references must be IDs like "REL-2027-001", never names or dates');
    }
  }
  return problems;
}

/**
 * The photo a project's card shows: its first supplied gallery photo, else the after photo of its
 * before/after pair, else its first waiting slot (or one named after the project) as "Image coming soon".
 */
export function cardPhoto(project: Project): { readonly label: string; readonly photo: Photo | null } {
  const supplied = project.photos.find((entry) => entry.photo !== null);
  if (supplied !== undefined) {
    return { label: supplied.label, photo: supplied.photo };
  }
  if (project.comparison !== null) {
    return { label: "After", photo: project.comparison.after };
  }
  const first = project.photos[0];
  return { label: first?.label ?? project.title, photo: null };
}

/** Stops a build whose project list cannot be published, listing every problem. */
export function assertPublishable(
  projects: readonly Project[],
  serviceSlugs: readonly string[],
  releases: Readonly<Record<string, ProjectRelease>>,
): void {
  const problems = checkProjects(projects, serviceSlugs, releases);
  if (problems.length > 0) {
    throw new Error(`Project list cannot be published:\n${problems.join("\n")}`);
  }
}

/** The portfolio's paths: none while there are no projects, otherwise /work and one page per project. */
export function workPaths(projects: readonly Project[]): string[] {
  return projects.length === 0 ? [] : ["/work", ...projects.map((project) => `/work/${project.slug}`)];
}
