import type { MetaDescriptor } from "react-router";
import { TextPage } from "../components/content/TextPage.tsx";
import { COMPANY } from "../content/company.ts";
import { ACCESSIBILITY } from "../content/accessibility.ts";
import { canonicalLink } from "../site-config.ts";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Accessibility | Osborn Renovations" },
    { name: "description", content: ACCESSIBILITY.description },
    canonicalLink("/accessibility"),
  ];
}

export default function Accessibility() {
  return <TextPage copy={ACCESSIBILITY} company={COMPANY} />;
}
