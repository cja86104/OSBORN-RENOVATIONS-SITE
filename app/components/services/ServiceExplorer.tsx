import { Link } from "react-router";
import { ANATOMY } from "../../content/anatomy.ts";
import { HOME } from "../../content/home.ts";
import { SERVICE_AREAS, servicesFor } from "../../content/service-explorer.ts";
import { PRERENDERED_PATHS } from "../../site-routes.ts";
import { BlueprintSketch } from "../anatomy/BlueprintSketch.tsx";
import { ButtonLink } from "../ui/ButtonLink.tsx";
import { DisplayHeading } from "../ui/DisplayHeading.tsx";
import { Surface } from "../ui/Surface.tsx";
import { ServicePlan } from "./ServicePlan.tsx";
import styles from "./ServiceExplorer.module.css";

const SERVICES_PUBLISHED = PRERENDERED_PATHS.includes("/services");

/** The house becomes a drawing, then a service selector. Native radios and CSS coordinate the
 * drawing and real service links; no JavaScript, image transfer or WebGL is required. */
export function ServiceExplorer() {
  return (
    <Surface material="graphite" id="explore-services" className={styles.section}>
      <div className={`container ${styles.content}`}>
        <div className={styles.header}>
          <div className={styles.introduction}>
            <DisplayHeading level={2} size="section">{HOME.services.heading}</DisplayHeading>
            <p>{HOME.services.intro}</p>
          </div>
          <div className={styles.bridge} aria-hidden="true"><BlueprintSketch /></div>
        </div>
        <div className={styles.explorer}>
          <fieldset className={styles.controls}>
            <legend>Explore an area</legend>
            <div className={styles.options}>
              {SERVICE_AREAS.map((area, index) => (
                <div key={area.id} className={styles.option}>
                  <input className={styles.radio} id={`service-area-${area.id}`} name="service-area" type="radio" value={area.id} defaultChecked={index === 0} aria-controls={`service-details-${area.id} service-plan-${area.id}`} />
                  <label className={styles.choice} htmlFor={`service-area-${area.id}`}>
                    <span>{area.label}</span><span aria-hidden="true" className={styles.chevron} />
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
          <div className={styles.drawings}>
            {SERVICE_AREAS.map((area) => (
              <figure key={area.id} id={`service-plan-${area.id}`} className={styles.drawing} data-plan={area.id}>
                <div className={styles.board}>
                  <p className={styles.viewLabel}>{area.view}</p>
                  <ServicePlan area={area.id} label={area.view} />
                  {area.id === "systems" && (
                    <ul className={styles.systemLegend} aria-label="Systems drawing legend">
                      <li><span className={styles.waterKey} aria-hidden="true" />Plumbing</li>
                      <li><span className={styles.wireKey} aria-hidden="true" />Electrical</li>
                      <li><span className={styles.ductKey} aria-hidden="true" />Heating and air</li>
                    </ul>
                  )}
                </div>
                <figcaption className={styles.caption}>
                  {ANATOMY.caption}{area.id === "basement" ? " · Foundation footprint, not a basement layout." : " · Schematic, not a construction plan."}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.details}>
            {SERVICE_AREAS.map((area) => {
              const services = servicesFor(area);
              return (
                <article key={area.id} id={`service-details-${area.id}`} className={styles.detailPanel} data-area={area.id}>
                  <h3>{services[0].name}</h3>
                  <p>{services[0].summary}</p>
                  <ul className={styles.links}>
                    {services.map((service) => (
                      <li key={service.slug}>{SERVICES_PUBLISHED ? <Link to={`/services#${service.slug}`}>{service.name}<span className={styles.chevron} aria-hidden="true" /></Link> : service.name}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
            {SERVICES_PUBLISHED && <ButtonLink to="/services" tone="on-dark">About our services</ButtonLink>}
          </div>
        </div>
      </div>
    </Surface>
  );
}
