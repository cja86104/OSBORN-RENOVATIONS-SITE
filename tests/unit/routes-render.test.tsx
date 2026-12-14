import { renderToString } from "react-dom/server";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import Home, { meta as homeMeta } from "../../app/routes/home.tsx";
import NotFound, { meta as notFoundMeta } from "../../app/routes/not-found.tsx";

// Mirrors app/routes.ts by hand to render components in isolation; it does not guard the real route
// table. The build-output and e2e tests check the actual routes.
function renderAt(path: string): string {
  const Stub = createRoutesStub([
    { path: "/", Component: Home },
    { path: "*", Component: NotFound },
  ]);
  return renderToString(<Stub initialEntries={[path]} />);
}

describe("home route", () => {
  it("renders the provisional headline as the page heading", () => {
    expect(renderAt("/")).toMatch(/<h1 class="[^"]*">We build what&#x27;s next\.<\/h1>/);
  });

  it("titles the page with the company name and keeps it out of search until Phase 3", () => {
    expect(homeMeta()).toEqual([{ title: "Osborn Renovations" }, { name: "robots", content: "noindex, nofollow" }]);
  });
});

describe("not-found route", () => {
  it("renders the not-found heading and a link home for unknown paths", () => {
    const html = renderAt("/does-not-exist");
    expect(html).toMatch(/<h1 class="[^"]*">Page not found<\/h1>/);
    expect(html).toContain('href="/"');
    expect(html).toContain("Go to the home page");
  });

  it("titles the page Page not found and is never indexed", () => {
    expect(notFoundMeta()).toEqual([{ title: "Page not found" }, { name: "robots", content: "noindex" }]);
  });
});
