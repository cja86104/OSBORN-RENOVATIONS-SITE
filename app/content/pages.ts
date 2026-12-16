/** A content page with its own route. A page is listed here once its route file exists. */
export interface ContentPage {
  readonly path: "/services" | "/about" | "/privacy" | "/accessibility";
  /** Route module, relative to app/. */
  readonly file: string;
}

/** Content pages, in site order (Tasks 5–7 add them with their route files). */
export const CONTENT_PAGES: readonly ContentPage[] = [
  { path: "/services", file: "routes/services.tsx" },
  { path: "/about", file: "routes/about.tsx" },
  { path: "/privacy", file: "routes/privacy.tsx" },
  { path: "/accessibility", file: "routes/accessibility.tsx" },
];
