/**
 * The only source of paths prerendered to static HTML at build time.
 * Add a path here only when its approved route and content exist.
 * "/404" renders the not-found page, which the build turns into the root 404.html.
 */
export const PRERENDERED_PATHS: readonly string[] = ["/", "/404"];
