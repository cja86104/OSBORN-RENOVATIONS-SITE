import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ButtonLink } from "../../app/components/ui/ButtonLink.tsx";
import { DisplayHeading } from "../../app/components/ui/DisplayHeading.tsx";
import { Kicker } from "../../app/components/ui/Kicker.tsx";
import { Surface } from "../../app/components/ui/Surface.tsx";

function renderInRouter(element: React.ReactElement): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => element }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("Surface", () => {
  it("renders a section carrying its material class first", () => {
    const html = renderToString(<Surface material="granite">x</Surface>);
    expect(html).toMatch(/^<section class="material-granite[ "]/);
  });

  it("renders the requested element and id", () => {
    const html = renderToString(<Surface material="paper" as="main" id="main-content">x</Surface>);
    expect(html).toMatch(/^<main id="main-content" class="material-paper[ "]/);
  });

  it("adds an extra class when given", () => {
    expect(renderToString(<Surface material="steel" className="extra">x</Surface>)).toContain(" extra\"");
  });
});

describe("DisplayHeading", () => {
  it("renders the heading level it is given", () => {
    expect(renderToString(<DisplayHeading level={1} size="hero">We build</DisplayHeading>)).toMatch(/^<h1 /);
    expect(renderToString(<DisplayHeading level={2} size="section">Built</DisplayHeading>)).toMatch(/^<h2 /);
    expect(renderToString(<DisplayHeading level={3} size="page">Page</DisplayHeading>)).toMatch(/^<h3 /);
  });
});

describe("Kicker", () => {
  it("renders a paragraph label", () => {
    expect(renderToString(<Kicker>01 / Label</Kicker>)).toMatch(/^<p [^>]*>01 \/ Label<\/p>$/);
  });
});

describe("ButtonLink", () => {
  it("renders a router link to the given path with its label", () => {
    const html = renderInRouter(<ButtonLink to="/x" tone="on-dark">Request an Estimate</ButtonLink>);
    expect(html).toContain('href="/x"');
    expect(html).toContain(">Request an Estimate</a>");
  });

  it("renders a plain link for a phone number, styled the same way", () => {
    const html = renderInRouter(<ButtonLink href="tel:+17177015458" tone="on-light">Call or text</ButtonLink>);
    expect(html).toMatch(/<a [^>]*href="tel:\+17177015458"[^>]*>Call or text<\/a>/);
    const routerLink = renderInRouter(<ButtonLink to="/x" tone="on-light">x</ButtonLink>);
    const classOf = (markup: string): string => /class="([^"]*)"/.exec(markup)?.[1] ?? "";
    expect(classOf(html)).toBe(classOf(routerLink));
  });
});
