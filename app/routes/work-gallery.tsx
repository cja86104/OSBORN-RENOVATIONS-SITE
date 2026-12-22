import { type MetaDescriptor, useLocation } from "react-router";
import { Exhibition } from "../components/work/GalleryWall.tsx";
import { EXHIBITION, exhibitionCategory } from "../content/exhibition.ts";
import { galleryCategoryDescription, galleryCategoryTitle } from "../content/work.ts";
import { canonicalLink } from "../site-config.ts";
import NotFound, { meta as notFoundMeta } from "./not-found.tsx";

function collectionFor(pathname: string) {
  const slug = /^\/work\/gallery\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1];
  return slug === undefined ? undefined : exhibitionCategory(slug);
}

export function meta({ location }: { location: { readonly pathname: string } }): MetaDescriptor[] {
  const category = collectionFor(location.pathname);
  if (category === undefined) return notFoundMeta();
  return [
    { title: galleryCategoryTitle(category.name) },
    { name: "description", content: galleryCategoryDescription(category.name) },
    canonicalLink(location.pathname),
  ];
}

export default function WorkGallery() {
  const category = collectionFor(useLocation().pathname);
  // The viewer restarts for each collection; the wall stays and sweeps to it (see Exhibition).
  return category === undefined ? <NotFound /> : <Exhibition category={category} categories={EXHIBITION} indexPage={false} />;
}
