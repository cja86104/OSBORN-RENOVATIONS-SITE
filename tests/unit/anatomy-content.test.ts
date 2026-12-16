import { describe, expect, it } from "vitest";
import { ANATOMY, BEATS } from "../../app/content/anatomy.ts";
import { SERVICES } from "../../app/content/services.ts";

const FORBIDDEN = /licen[cs]ed|fully insured|\bBBB\b|accredit|\bbest\b|#1|award|guarantee|warrant|financ|cheap|lowest|price/i;

describe("anatomy of a build: beats", () => {
  it("runs from the plan to the finished house, in order", () => {
    expect(BEATS.map((beat) => beat.id)).toEqual(["plan", "foundation", "framing", "envelope", "systems", "finishes", "complete"]);
    expect(BEATS.map((beat) => beat.number)).toEqual(["00", "01", "02", "03", "04", "05", "06"]);
    expect(BEATS.map((beat) => beat.title)).toEqual([
      "The plan",
      "Foundation",
      "Framing",
      "Roof and walls",
      "Systems",
      "Finishes",
      "Complete",
    ]);
  });

  it("gives every stage after the plan a stage button", () => {
    expect(BEATS[0]?.chip).toBeNull();
    expect(BEATS.slice(1).map((beat) => beat.chip)).toEqual(["Foundation", "Framing", "Roof & walls", "Systems", "Finishes", "Complete"]);
  });

  it("links only to services that exist", () => {
    const slugs = new Set(SERVICES.map((service) => service.slug));
    for (const beat of BEATS) {
      for (const slug of beat.services) {
        expect(slugs.has(slug), `${beat.id}: ${slug}`).toBe(true);
      }
    }
    expect(BEATS[0]?.services).toEqual([]);
  });

  it("names the hidden systems in words, so the model's labels are never the only place they appear", () => {
    const systems = BEATS.find((beat) => beat.id === "systems");
    expect(systems?.services).toEqual(["plumbing", "electrical", "heating-and-air"]);
    for (const word of ["plumbing", "electrical", "heating and air"]) {
      expect(systems?.text.toLowerCase()).toContain(word);
    }
  });

  it("makes no claim John has not confirmed", () => {
    const words = [ANATOMY.kicker, ANATOMY.heading, ANATOMY.intro, ANATOMY.caption, ...BEATS.flatMap((beat) => [beat.title, beat.text, ...beat.details.flatMap((detail) => [detail.label, detail.text])])];
    for (const text of words) {
      expect(text, text).not.toMatch(FORBIDDEN);
    }
  });

  it("gives every chapter three distinct, substantive details", () => {
    for (const beat of BEATS) {
      expect(beat.details).toHaveLength(3);
      expect(new Set(beat.details.map((detail) => detail.label)).size).toBe(3);
      for (const detail of beat.details) {
        expect(detail.text.split(/\s+/).length).toBeGreaterThan(5);
      }
    }
  });

  it("always says the house is an illustration", () => {
    expect(ANATOMY.caption).toBe("Illustration, not an Osborn project");
  });
});
