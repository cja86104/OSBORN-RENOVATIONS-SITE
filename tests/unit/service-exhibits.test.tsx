import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { ServiceExhibits } from "../../app/components/services/ServiceExhibits.tsx";
import { SERVICE_EXHIBITS, exhibitPhoto, type ServiceExhibit } from "../../app/content/service-exhibits.ts";
import type { Project } from "../../app/content/projects.ts";
import { SERVICES } from "../../app/content/services.ts";

const PHOTO = { src: "/work/test-kitchen/kitchen.webp", width: 1200, height: 800, alt: "Test kitchen photo" };
const PROJECT: Project = {
  slug: "test-kitchen", title: "Test project", summary: "Test summary.", services: ["kitchens"], town: "Carlisle, PA",
  story: ["Test story."], photos: [{ label: "Kitchen", photo: PHOTO, caption: "Test caption." }], comparison: null,
};
const KITCHEN: ServiceExhibit = { service: "kitchens", selection: { projectSlug: PROJECT.slug, photoLabel: "Kitchen" } };

function render(projects: readonly Project[], exhibits: readonly ServiceExhibit[]): string {
  const Stub = createRoutesStub([{ path: "/", Component: () => <ServiceExhibits projects={projects} exhibits={exhibits} /> }]);
  return renderToString(<Stub initialEntries={["/"]} />);
}

describe("architectural service exhibits", () => {
  it("covers exactly John's three lead services", () => {
    expect(SERVICE_EXHIBITS.map((exhibit) => exhibit.service).sort()).toEqual(SERVICES.filter((service) => service.lead).map((service) => service.slug).sort());
  });

  it("renders real service copy and destinations, with only permitted image slots when no photo is selected", () => {
    const exhibits = SERVICE_EXHIBITS.map(({ service }) => ({ service, selection: null }));
    const html = render([], exhibits);
    expect(html).toContain('id="service-exhibits"');
    expect(html.match(/data-image-pending=/g)).toHaveLength(3);
    expect(html.match(/>Image coming soon</g)).toHaveLength(3);
    for (const service of SERVICES.filter((entry) => entry.lead)) {
      expect(html).toContain(service.name);
      expect(html).toContain(service.summary);
      expect(html).toContain(`href="/services#${service.slug}"`);
    }
    expect(html).not.toContain('href="/work');
    expect(html).not.toContain("<img");
  });

  it("only uses an explicitly selected photo and its existing caption and project destination", () => {
    expect(exhibitPhoto(KITCHEN, [PROJECT])).toEqual({ photo: PHOTO, label: "Kitchen", caption: "Test caption.", project: PROJECT });
    expect(exhibitPhoto({ ...KITCHEN, selection: null }, [PROJECT])).toBeNull();
    const html = render([PROJECT], [KITCHEN]);
    expect(html).toContain('src="/work/test-kitchen/kitchen.webp"');
    expect(html).toContain('alt="Test kitchen photo"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain("Test caption.");
    expect(html).toContain('href="/work/test-kitchen"');
    expect(html).not.toContain("data-image-pending");
  });

  it("renders exactly two separately authorized homepage photos without inventing a project", () => {
    const html = render([], SERVICE_EXHIBITS);
    expect(html.match(/<img /g)).toHaveLength(2);
    expect(html.match(/data-image-pending=/g)).toHaveLength(1);
    expect(html).toContain('src="/services/exhibits/kitchen-720.webp"');
    expect(html).toContain('src="/services/exhibits/bathroom-720.webp"');
    expect(html.match(/loading="lazy"/g)).toHaveLength(2);
    expect(html).not.toContain('href="/work');
    for (const exhibit of SERVICE_EXHIBITS) {
      const selected = exhibitPhoto(exhibit, []);
      if (exhibit.service === "basements") {
        expect(selected).toBeNull();
      } else {
        expect(selected?.project).toBeNull();
        expect(selected?.photo.srcSet).toContain("1440w");
      }
    }
  });

  it("fails closed if the selected project or photo is absent, unfilled or for another service", () => {
    expect(() => exhibitPhoto(KITCHEN, [])).toThrow(/project/);
    expect(() => exhibitPhoto(KITCHEN, [{ ...PROJECT, services: ["bathrooms"] }])).toThrow(/service/);
    expect(() => exhibitPhoto(KITCHEN, [{ ...PROJECT, photos: [] }])).toThrow(/photo/);
    expect(() => exhibitPhoto(KITCHEN, [{ ...PROJECT, photos: [{ label: "Kitchen", photo: null, caption: "Test caption." }] }])).toThrow(/photo/);
  });
});
