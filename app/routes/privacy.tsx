import type { MetaDescriptor } from "react-router";
import { TextPage } from "../components/content/TextPage.tsx";
import { COMPANY } from "../content/company.ts";
import { PRIVACY } from "../content/privacy.ts";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Privacy | Osborn Renovations" },
    { name: "description", content: PRIVACY.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Privacy() {
  return <TextPage copy={PRIVACY} company={COMPANY} />;
}
