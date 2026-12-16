import type { MetaDescriptor } from "react-router";
import { stillFor } from "../anatomy/stills.ts";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Surface } from "../components/ui/Surface.tsx";
import { ProjectPage } from "../components/work/ProjectPage.tsx";
import { WorkGrid } from "../components/work/WorkGrid.tsx";
import type { Photo } from "../content/photos.ts";
import type { Project } from "../content/projects.ts";
import styles from "./review-work.module.css";

/**
 * Local review page (npm run build:review only; never part of the live site): the portfolio grid,
 * a project page and the before/after slider, so the layout can be checked before John's projects
 * exist. Every word below describes the layout, and every picture is an Anatomy of a Build
 * illustration: nothing here is an Osborn project.
 */
export function meta(): MetaDescriptor[] {
  return [{ title: "Portfolio review" }, { name: "robots", content: "noindex, nofollow" }];
}

/** Where the stand-in project page sits on this page; the cards link to it. */
const PROJECT_ANCHOR = "project-page";

function illustration(beat: "framing" | "finishes" | "complete", stage: string): Photo {
  const still = stillFor(beat, true);
  return { src: still.src, width: still.width, height: still.height, alt: `Illustration of the house: ${stage} (stand-in picture)` };
}

const STAND_IN: Project = {
  slug: "layout-check",
  // One very long unbroken word checks that a title wraps on a narrow phone instead of scrolling sideways.
  title: "Layout check with a long title and an unbrokenwordwithoutanyhyphenstocheckwrapping",
  summary: "Stand-in summary for checking the card layout. The pictures are Anatomy of a Build illustrations.",
  services: ["new-homes", "plumbing", "electrical"],
  town: "Upper Allen Township, PA",
  story: [
    "Stand-in paragraph for checking the reading width and spacing of a project story. This review page is never part of the live site.",
    "A second stand-in paragraph, so the gap between paragraphs can be checked too.",
  ],
  photos: [
    { label: "Stand-in picture: finishes", photo: illustration("finishes", "Finishes"), caption: "Stand-in picture with its caption under it." },
    { label: "Stand-in slot without a picture", photo: null, caption: "A slot whose photo has not been supplied shows Image coming soon." },
  ],
  comparison: {
    before: illustration("framing", "Framing"),
    after: illustration("complete", "Complete"),
    caption: "Stand-in pair: framing as before, complete as after.",
  },
};

const STAND_IN_NO_PHOTOS: Project = {
  ...STAND_IN,
  slug: "layout-check-no-photos",
  title: "Card without photos yet",
  summary: "Stand-in summary: a card whose photos have not been supplied shows Image coming soon.",
  photos: [],
  comparison: null,
};

export default function ReviewWork() {
  return (
    <>
      <Surface material="concrete" className={styles.banner}>
        <p className={`container ${styles.bannerText}`}>Review build: layout only, not Osborn projects</p>
      </Surface>
      <Surface material="paper" className={styles.section}>
        <div className={`container ${styles.stack}`}>
          <DisplayHeading level={2} size="section">
            Portfolio grid
          </DisplayHeading>
          <WorkGrid projects={[STAND_IN, STAND_IN_NO_PHOTOS]} headingLevel={3} hrefFor={() => `#${PROJECT_ANCHOR}`} />
        </div>
      </Surface>
      <div id={PROJECT_ANCHOR}>
        <ProjectPage project={STAND_IN} />
      </div>
    </>
  );
}
