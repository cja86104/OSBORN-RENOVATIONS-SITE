import type { MetaDescriptor } from "react-router";
import { SiteFooter } from "../components/navigation/SiteFooter.tsx";
import { SiteHeader } from "../components/navigation/SiteHeader.tsx";
import {
  FOOTER_LEGAL_NAV,
  HEADER_NAV,
  PRIMARY_NAV,
  type NavItem,
  type NavItemDefinition,
} from "../components/navigation/nav-items.ts";
import { MAIN_CONTENT_ID } from "../components/navigation/site-shell.ts";
import { COMPANY } from "../content/company.ts";
import { ButtonLink } from "../components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../components/ui/DisplayHeading.tsx";
import { Kicker } from "../components/ui/Kicker.tsx";
import { Surface, type Material } from "../components/ui/Surface.tsx";
import styles from "./review-navigation.module.css";

/**
 * Local review page (npm run build:review only; never part of the live site). Every header and
 * footer item points at a section on this page, so the full menu can be seen and tested before
 * the real pages exist. It draws its own header and footer with those items.
 */
export const handle = { siteShell: false };

export function meta(): MetaDescriptor[] {
  return [{ title: "Navigation review" }, { name: "robots", content: "noindex, nofollow" }];
}

function anchorFor(label: string): string {
  return `review-${label.toLowerCase().replaceAll(" ", "-")}`;
}

/** Same labels, order and emphasis as the live navigation; the portal and phone keep their plain-link form. */
function reviewItems(definitions: readonly NavItemDefinition[]): NavItem[] {
  return definitions.map(({ label, destination, emphasis }) => ({
    label,
    href: `#${anchorFor(label)}`,
    external: destination.kind !== "page",
    kind: destination.kind,
    emphasis,
  }));
}

const HEADER_ITEMS = reviewItems(HEADER_NAV);
const FOOTER_ITEMS = reviewItems(PRIMARY_NAV);
const LEGAL_ITEMS = reviewItems(FOOTER_LEGAL_NAV);

interface ReviewSection {
  material: Material;
  name: string;
  tone: "on-dark" | "on-light";
  /** Navigation items whose links land on this section. */
  landing: readonly string[];
}

const SECTIONS: readonly ReviewSection[] = [
  { material: "granite", name: "Granite", tone: "on-dark", landing: ["Home", "Services"] },
  { material: "steel", name: "Steel", tone: "on-dark", landing: ["Our Work"] },
  { material: "concrete", name: "Concrete", tone: "on-light", landing: ["About"] },
  { material: "paper", name: "Paper", tone: "on-light", landing: ["Client Portal"] },
  { material: "graphite", name: "Graphite", tone: "on-dark", landing: ["Request an Estimate", "Call or text", "Privacy", "Accessibility"] },
];

function firstLanding(section: ReviewSection): string {
  const [first] = section.landing;
  if (first === undefined) {
    throw new Error(`The ${section.name} review section needs at least one navigation item.`);
  }
  return first;
}

function nextSection(index: number): ReviewSection {
  const next = SECTIONS[(index + 1) % SECTIONS.length];
  if (next === undefined) {
    throw new Error("The review page needs at least one section.");
  }
  return next;
}

export default function ReviewNavigation() {
  return (
    <>
      <a className="skip-link" href={`#${MAIN_CONTENT_ID}`}>
        Skip to content
      </a>
      <SiteHeader items={HEADER_ITEMS} phone={COMPANY.phone} />
      <main id={MAIN_CONTENT_ID} tabIndex={-1}>
        {SECTIONS.map((section, index) => {
          const next = nextSection(index);
          const isLast = index === SECTIONS.length - 1;
          return (
            <Surface key={section.material} material={section.material} className={styles.section}>
              <div className={`container ${styles.content}`}>
                <Kicker>
                  <span>
                    {section.landing.map((label, position) => (
                      <span key={label}>
                        {position > 0 && " · "}
                        <span id={anchorFor(label)} className={styles.anchor}>
                          {label}
                        </span>
                      </span>
                    ))}
                  </span>
                </Kicker>
                <DisplayHeading level={2} size="section">
                  {section.name}
                </DisplayHeading>
                <p className={styles.body}>
                  This is body text on {section.name.toLowerCase()}, shown with the button tone made for it.
                </p>
                <ButtonLink to={`#${anchorFor(firstLanding(next))}`} tone={section.tone}>
                  {isLast ? `Back to ${next.name}` : `Next: ${next.name}`}
                </ButtonLink>
              </div>
            </Surface>
          );
        })}
      </main>
      <SiteFooter items={FOOTER_ITEMS} legal={LEGAL_ITEMS} company={COMPANY} />
    </>
  );
}
