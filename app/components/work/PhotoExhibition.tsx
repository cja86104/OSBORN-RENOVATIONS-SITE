import { Link } from "react-router";
import { galleryPath } from "../../content/exhibition-routes.ts";
import type { ExhibitionCategory, ExhibitionPhoto } from "../../content/exhibition.ts";
import { SERVICES } from "../../content/services.ts";
import { GALLERY, WORK_PAGE } from "../../content/work.ts";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Kicker } from "../ui/Kicker.tsx";
import { Surface } from "../ui/Surface.tsx";
import styles from "./PhotoExhibition.module.css";

interface PhotoExhibitionProps {
  readonly category: ExhibitionCategory;
  readonly categories: readonly ExhibitionCategory[];
  readonly indexPage: boolean;
}

/** A real, release-validated collection. Native links are the P2 baseline:
 * P3 can enhance selection while preserving these full-photo destinations. */
export function PhotoExhibition({ category, categories, indexPage }: PhotoExhibitionProps) {
  const featured = category.photos.find((entry) => entry.id === category.featuredPhotoId);
  const service = SERVICES.find((item) => item.slug === category.service);
  if (featured === undefined || service === undefined) {
    throw new Error("Exhibition collection does not match its validated publication contract");
  }
  return (
    <Surface material="graphite" className={styles.exhibition}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <Kicker>{indexPage ? GALLERY.kicker : <Link to="/work" className={styles.backLink}>{GALLERY.kicker}</Link>}</Kicker>
          <DisplayHeading level={1} size="page">{indexPage ? WORK_PAGE.heading : service.name}</DisplayHeading>
          {indexPage && <p className={styles.intro}>{GALLERY.intro}</p>}
        </div>
        <nav aria-label={GALLERY.collectionsLabel} className={styles.collections}>
          <ul>
            {categories.map((item) => {
              const name = SERVICES.find((candidate) => candidate.slug === item.service)?.name;
              const current = item.service === category.service;
              // Its own category page is the current page; on the /work index it is only the shown collection.
              const currentState = indexPage ? "true" : "page";
              return (
                <li key={item.service}>
                  <Link to={galleryPath(item.service)} aria-current={current ? currentState : undefined} className={styles.categoryLink}>
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <figure className={styles.feature} data-featured-photo={featured.id}>
          <div className={styles.mount} data-orientation={featured.photo.height > featured.photo.width ? "portrait" : "landscape"}>
            <img
              className={styles.primaryImage}
              src={featured.photo.src}
              srcSet={featured.photo.srcSet}
              sizes="(min-width: 86rem) 54rem, (min-width: 56em) 66vw, 92vw"
              width={featured.photo.width}
              height={featured.photo.height}
              alt={featured.photo.alt}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption className={styles.caption}>
            {/* On a category page the heading above already names the service. */}
            {indexPage && <p className={styles.serviceName}>{service.name}</p>}
            <h2>{featured.label}</h2>
            <p>{featured.caption}</p>
            <a href={featured.large.src} className={styles.textLink}>{GALLERY.openFullPhoto} <span aria-hidden="true">↗</span></a>
            <Link to={`/services#${service.slug}`} className={styles.serviceLink}>{GALLERY.exploreService} <span aria-hidden="true">→</span></Link>
          </figcaption>
        </figure>
        {category.photos.length > 1 && <section aria-labelledby="collection-photos-heading" className={styles.contactSheet}>
          <h2 id="collection-photos-heading" className={styles.sheetHeading}>{GALLERY.moreViews}</h2>
          <ul className={styles.thumbnails}>
            {category.photos.filter((entry) => entry.id !== featured.id).map((entry) => (
              <li key={entry.id}>
                <PhotoLink entry={entry} />
              </li>
            ))}
          </ul>
        </section>}
      </div>
    </Surface>
  );
}

function PhotoLink({ entry }: { readonly entry: ExhibitionPhoto }) {
  return (
    <a href={entry.large.src} className={styles.thumbnailLink}>
      <div className={styles.thumbnailMount}>
        <img src={entry.thumbnail.src} width={entry.thumbnail.width} height={entry.thumbnail.height} alt={entry.thumbnail.alt} loading="lazy" decoding="async" />
      </div>
      <span className={styles.thumbnailTitle}>{entry.label} <span aria-hidden="true">↗</span></span>
      <span className={styles.thumbnailCaption}>{entry.caption}</span>
    </a>
  );
}
