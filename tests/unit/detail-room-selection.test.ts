import { describe, expect, it } from "vitest";
import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";
import { resolveDetailSelection } from "../../app/detail-room/selection.ts";

describe("Detail Room fragment selection", () => {
  it("opens the correct verified service for every existing service fragment", () => {
    for (const division of SERVICE_DIVISIONS) {
      for (const service of division.services) {
        expect(resolveDetailSelection("#" + service.slug)).toEqual({ divisionId: division.id, serviceSlug: service.slug });
      }
    }
  });

  it("chooses the first service in each division without changing its native fragment", () => {
    for (const division of SERVICE_DIVISIONS) {
      expect(resolveDetailSelection("#division-" + division.id)).toEqual({
        divisionId: division.id, serviceSlug: division.services[0]?.slug,
      });
    }
  });

  it("uses the lead service when the fragment is missing or unrelated", () => {
    for (const hash of ["", "#", "#not-a-service", "#main-content", "#%"]) {
      expect(resolveDetailSelection(hash)).toEqual({ divisionId: "transform", serviceSlug: "bathrooms" });
    }
  });
});
