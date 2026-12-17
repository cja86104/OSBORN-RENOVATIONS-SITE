import { Link } from "react-router";
import { galleryPath } from "../../content/exhibition-routes.ts";
import type { ExhibitionCategory, ExhibitionPhoto } from "../../content/exhibition.ts";
import { SERVICES } from "../../content/services.ts";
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
          <Kicker>{indexPage ? "Osborn in the Making" : <Link to="/work">Osborn in the Making</Link>}</Kicker>
          <DisplayHeading level={1} size="page">{indexPage ? "Our Work" : service.name}</DisplayHeading>
          {indexPage && <p className={styles.intro}>Explore real Osborn Renovations photography, organized by service.</p>}
        </div>
        <nav aria-label="Photo collections" className={styles.collections}>
          <ul>
            {categories.map((item) => {
              const name = SERVICES.find((candidate) => candidate.slug === item.service)?.name;
              const current = item.service === category.service;
              return (
                <li key={item.service}>
                  <Link to={galleryPath(item.service)} aria-current={current ? "true" : undefined} className={styles.categoryLink}>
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
            <p className={styles.serviceName}>{service.name}</p>
            <h2>{featured.label}</h2>
            <p>{featured.caption}</p>
            <a href={featured.large.src} className={styles.textLink}>Open full photograph <span aria-hidden="true">↗</span></a>
            <Link to={`/services#${service.slug}`} className={styles.serviceLink}>Explore this service <span aria-hidden="true">→</span></Link>
          </figcaption>
        </figure>
        {category.photos.length > 1 && <section aria-labelledby="collection-photos-heading" className={styles.contactSheet}>
          <h2 id="collection-photos-heading" className={styles.sheetHeading}>More views</h2>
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
