import { readFileSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SERVICE_EXHIBITS, type ServiceExhibit } from "../../app/content/service-exhibits.ts";
import { exhibitPhotoProblems } from "../../config/check-exhibit-photos.ts";
import { EXHIBIT_RELEASES } from "../../config/service-exhibit-releases.ts";

const register = readFileSync("docs/ASSET-REGISTER.md", "utf8");

describe("homepage exhibit publication", () => {
  it("matches all production derivatives to their authorization, files and asset register", () => {
    expect(exhibitPhotoProblems(SERVICE_EXHIBITS, EXHIBIT_RELEASES, "public", register)).toEqual([]);
  });

  it("refuses missing, unregistered or altered derivatives and missing authorization", () => {
    const problems = exhibitPhotoProblems(SERVICE_EXHIBITS, {}, "public", "");
    expect(problems).toContain("kitchens: missing or invalid homepage photo authorization");
    expect(problems).toContain("basements: missing or invalid homepage photo authorization");
    expect(problems).toContain("bathrooms: photo file /services/exhibits/bathroom-1440.webp has no row in docs/ASSET-REGISTER.md");
    const temp = mkdtempSync(join(tmpdir(), "osborn-exhibit-"));
    mkdirSync(join(temp, "services/exhibits"), { recursive: true });
    writeFileSync(join(temp, "services/exhibits/kitchen-720.webp"), "not the authorized photo");
    writeFileSync(join(temp, "services/exhibits/unreleased.webp"), "unreleased");
    const wrong = exhibitPhotoProblems(SERVICE_EXHIBITS, EXHIBIT_RELEASES, temp, register);
    expect(wrong).toContain("kitchens: photo file /services/exhibits/kitchen-720.webp does not match its authorized derivative");
    expect(wrong).toContain("kitchens: photo file /services/exhibits/kitchen-1440.webp is missing from public/");
    expect(wrong).toContain("Unexpected public service exhibit asset: unreleased.webp");
  });

  it("refuses stale authorizations and public derivatives following withdrawal", () => {
    const exhibits: readonly ServiceExhibit[] = SERVICE_EXHIBITS.map((exhibit) => ({ ...exhibit, selection: null }));
    const problems = exhibitPhotoProblems(exhibits, EXHIBIT_RELEASES, "public", register);
    expect(problems).toContain("kitchens: authorization exists without a homepage photo selection");
    expect(problems).toContain("Unexpected public service exhibit asset: kitchen-720.webp");
    expect(problems).toContain("Unexpected public service exhibit asset: basement-720.webp");
  });
});
