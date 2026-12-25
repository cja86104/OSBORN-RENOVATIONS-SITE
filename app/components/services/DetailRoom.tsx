import { Fragment, useSyncExternalStore, type CSSProperties } from "react";
import { useLocation } from "react-router";
import { SPECIMEN_DIVISIONS } from "../../detail-room/catalog.ts";
import { resolveDetailSelection } from "../../detail-room/selection.ts";
import { Surface } from "../ui/Surface.tsx";
import { ServiceSpecimen } from "./ServiceSpecimen.tsx";
import styles from "./DetailRoom.module.css";

function subscribeToFragment(notify: () => void): () => void {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
  };
}

function fragment(): string { return window.location.hash; }
function nativeTarget(): string { return document.querySelector(":target")?.id ?? ""; }
function serverFragment(): null { return null; }

interface ScheduleStyle extends CSSProperties {
  readonly "--service-count": number;
}

interface DetailStyle extends CSSProperties {
  readonly "--service-row": number;
}

/**
 * Native links own the URL and history. CSS makes the prerendered reading panels work without
 * scripts; once hydrated the hash is also the single source for the selected drawing.
 */
export function DetailRoom() {
  // Subscribe to Router navigation as well as native hash changes. Reading the actual fragment
  // after a Router render handles links from Anatomy and the gallery (pushState sends no event).
  useLocation();
  const hash = useSyncExternalStore(subscribeToFragment, fragment, serverFragment);
  const selection = resolveDetailSelection(hash ?? "");
  const enhanced = hash !== null;

  // Native :target changes before the browser jumps; let CSS switch the layout at that
  // point, not after hydration's subsequent render. Router pushState can leave an old
  // :target behind, so only that case defers to the actual hash-driven React attributes.
  const target = useSyncExternalStore(subscribeToFragment, nativeTarget, serverFragment);
  const staleTarget = target !== null && target !== "" && hash !== "#" + target;

  return (
    <div className={styles.room} data-enhanced={enhanced ? "" : undefined} data-stale-target={staleTarget ? "" : undefined}>
      {SPECIMEN_DIVISIONS.map((division) => {
        const activeDivision = division.id === selection.divisionId;
        const scheduleStyle: ScheduleStyle = { "--service-count": division.entries.length };
        return (
          <Surface key={division.id} id={"division-" + division.id}
            material="paper" division={division.id} className={styles.division}>
            <div className={styles.band} data-division-band="">
              <div className="container">
                <h2 className={styles.divisionName}>{division.name}</h2>
              </div>
            </div>
            <div className={"container " + styles.sheet}>
              <div className={styles.schedule} style={scheduleStyle} data-active={enhanced && activeDivision ? "" : undefined}>
                {division.entries.map(({ service, specimen }, serviceIndex) => {
                  const selected = selection.serviceSlug === service.slug;
                  const headingId = "service-heading-" + service.slug;
                  const detailId = "service-detail-" + service.slug;
                  const detailStyle: DetailStyle = { "--service-row": serviceIndex + 1 };
                  return (
                    <Fragment key={service.slug}>
                      <article id={service.slug} className={styles.service} data-selected={enhanced && selected ? "" : undefined}>
                        <h3 id={headingId} className={styles.name}>
                          <a href={"#" + service.slug} aria-current={enhanced && selected ? "location" : undefined}
                            aria-controls={detailId} aria-expanded={enhanced ? selected : undefined} className={styles.serviceLink}>
                            <span>{service.name}</span><span className={styles.chevron} aria-hidden="true" />
                          </a>
                        </h3>
                        <p className={styles.summary}>{service.summary}</p>
                      </article>
                      <div id={detailId} className={styles.detail} style={detailStyle} data-detail-for={service.slug} role="region" aria-labelledby={headingId}>
                        <ServiceSpecimen specimen={specimen} showBoard={selected} compact />
                      </div>
                    </Fragment>
                  );
                })}
              </div>
            </div>
          </Surface>
        );
      })}
    </div>
  );
}
