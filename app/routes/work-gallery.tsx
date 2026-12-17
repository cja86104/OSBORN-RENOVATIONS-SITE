import { type MetaDescriptor, useLocation } from "react-router";
import { PhotoExhibition } from "../components/work/PhotoExhibition.tsx";
import { EXHIBITION, exhibitionCategory } from "../content/exhibition.ts";
import { SERVICES } from "../content/services.ts";
import NotFound, { meta as notFoundMeta } from "./not-found.tsx";

function collectionFor(pathname: string) {
  const slug = pathname.match(/^\/work\/gallery\/([a-z0-9-]+)\/?$/)?.[1];
  return slug === undefined ? undefined : exhibitionCategory(slug);
}

export function meta({ location }: { location: { readonly pathname: string } }): MetaDescriptor[] {
  const category = collectionFor(location.pathname);
  const service = SERVICES.find((item) => item.slug === category?.service);
  if (service === undefined) return notFoundMeta();
  return [
    { title: `${service.name} | Our Work | Osborn Renovations` },
    { name: "description", content: `Explore real Osborn Renovations photographs of ${service.name.toLowerCase()}.` },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function WorkGallery() {
  const category = collectionFor(useLocation().pathname);
  return category === undefined ? <NotFound /> : <PhotoExhibition category={category} categories={EXHIBITION} indexPage={false} />;
}
