import type { MetaDescriptor } from "react-router";
import { TextPage } from "../components/content/TextPage.tsx";
import { COMPANY } from "../content/company.ts";
import { ACCESSIBILITY } from "../content/accessibility.ts";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Accessibility | Osborn Renovations" },
    { name: "description", content: ACCESSIBILITY.description },
    // Kept out of search engines until the real domain is live in Phase 8 (Chris, 2026-12-15).
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function Accessibility() {
  return <TextPage copy={ACCESSIBILITY} company={COMPANY} />;
}
