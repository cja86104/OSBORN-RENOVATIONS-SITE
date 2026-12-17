import { type MetaDescriptor, useLocation } from "react-router";
import { PhotoExhibition } from "../components/work/PhotoExhibition.tsx";
import { EXHIBITION, exhibitionCategory } from "../content/exhibition.ts";
import { SERVICES } from "../content/services.ts";
import { galleryCategoryDescription, galleryCategoryTitle } from "../content/work.ts";
import NotFound, { meta as notFoundMeta } from "./not-found.tsx";

function collectionFor(pathname: string) {
  const slug = /^\/work\/gallery\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1];
  return slug === undefined ? undefined : exhibitionCategory(slug);
}

export function meta({ location }: { location: { readonly pathname: string } }): MetaDescriptor[] {
  const category = collectionFor(location.pathname);
  const service = SERVICES.find((item) => item.slug === category?.service);
  if (service === undefined) return notFoundMeta();
  return [
    { title: galleryCategoryTitle(service.name) },
    { name: "description", content: galleryCategoryDescription(service.name) },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export default function WorkGallery() {
  const category = collectionFor(useLocation().pathname);
  // Keyed by collection: the collection routes share this module, so a new collection must start fresh.
  return category === undefined ? <NotFound /> : <PhotoExhibition key={category.service} category={category} categories={EXHIBITION} indexPage={false} />;
}
