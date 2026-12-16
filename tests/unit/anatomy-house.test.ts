import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildHouse } from "../../app/anatomy/house/index.ts";
import { PALETTE } from "../../app/anatomy/palette.ts";

const house = buildHouse();

describe("model colours", () => {
  it("live only in palette.ts", () => {
    const folder = join(import.meta.dirname, "../../app/anatomy");
    const files = readdirSync(folder, { recursive: true, encoding: "utf8" }).filter(
      (file) => file.endsWith(".ts") && file !== "palette.ts",
    );
    expect(files.length).toBeGreaterThan(5);
    for (const file of files) {
      expect(readFileSync(join(folder, file), "utf8"), file).not.toMatch(/0x[0-9a-f]{6}\b/i);
    }
  });
});

describe("the house as data", () => {
  it("is the same house every time", () => {
    expect(buildHouse()).toEqual(house);
    expect(buildHouse(7)).toEqual(house);
  });

  it("has pieces in every stage, Foundation to Complete", () => {
    for (const stage of [0, 1, 2, 3, 4, 5]) {
      expect(house.filter((piece) => piece.stage === stage).length, `stage ${String(stage)}`).toBeGreaterThan(10);
    }
    expect(house.length).toBeLessThan(6000);
  });

  it("uses only colours from the palette", () => {
    for (const piece of house) {
      expect(PALETTE[piece.material], piece.material).toBeDefined();
    }
  });

  it("marks only the walls and roof for the cutaway, and only the systems as systems", () => {
    for (const piece of house) {
      if (piece.front) {
        expect(piece.stage).toBe(2);
      }
      expect(piece.system).toBe(piece.stage === 3);
    }
    expect(house.some((piece) => piece.front)).toBe(true);
  });

  it("gives every piece a build order between 0 and 1 and a real size", () => {
    for (const piece of house) {
      expect(piece.order).toBeGreaterThanOrEqual(0);
      expect(piece.order).toBeLessThanOrEqual(1);
      for (const value of [...piece.size, ...piece.position, ...piece.rotation]) {
        expect(Number.isFinite(value)).toBe(true);
      }
      for (const value of piece.size) {
        expect(value).toBeGreaterThan(0);
      }
    }
  });

  it("keeps everything on the site: nothing underground, nothing past the yard", () => {
    for (const piece of house) {
      const [x, y, z] = piece.position;
      expect(y, piece.material).toBeGreaterThanOrEqual(-0.1);
      expect(x, piece.material).toBeGreaterThanOrEqual(-12);
      expect(x, piece.material).toBeLessThanOrEqual(12);
      expect(z, piece.material).toBeGreaterThanOrEqual(-6);
      expect(z, piece.material).toBeLessThanOrEqual(14);
    }
  });

  it("runs every hidden system in its trade colour", () => {
    const systems = new Set<string>(house.filter((piece) => piece.stage === 3).map((piece) => piece.material));
    const trades: readonly string[] = ["pexRed", "pexBlue", "pvc", "wireY", "wireO", "duct"];
    for (const material of trades) {
      expect(systems.has(material), material).toBe(true);
    }
  });

  it("matches the page's trade swatches", () => {
    expect(PALETTE.pexRed.color).toBe(0xff6655);
    expect(PALETTE.pexBlue.color).toBe(0x5c9dff);
    expect(PALETTE.wireY.color).toBe(0xf4c22b);
    expect(PALETTE.duct.color).toBe(0xc9ced2);
  });
});
