import type { MetaDescriptor } from "react-router";
import { TextPage } from "../components/content/TextPage.tsx";
import { COMPANY } from "../content/company.ts";
import { PRIVACY } from "../content/privacy.ts";
import { canonicalLink } from "../site-config.ts";

export function meta(): MetaDescriptor[] {
  return [
    { title: "Privacy | Osborn Renovations" },
    { name: "description", content: PRIVACY.description },
    canonicalLink("/privacy"),
  ];
}

export default function Privacy() {
  return <TextPage copy={PRIVACY} company={COMPANY} />;
}
