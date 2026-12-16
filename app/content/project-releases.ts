/**
 * Release references for each published project, keyed by its slug: opaque IDs ("REL-2027-001")
 * pointing into Chris's private log of John's release and the homeowner's consent. Never names or
 * dates, and never imported by page or component code (a unit test checks), so they never reach a
 * visitor's browser. Only the build-time check in react-router.config.ts reads them.
 */
import type { ProjectRelease } from "./projects.ts";

export const PROJECT_RELEASES: Readonly<Record<string, ProjectRelease>> = {};
