import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXHIBITION } from "../../app/content/exhibition.ts";
import {
  CELL,
  FRAME_SPACE,
  VIEW,
  type LayoutCollection,
  type TilePlacement,
  clampOffset,
  collectionBands,
  nearestBand,
  nearestTile,
  offsetRange,
  reelLayout,
  restingOffset,
  visibleWidth,
  wallLayout,
  wallCamera,
  wallOffsetRange,
  WALL_ROWS,
} from "../../app/gallery/layout.ts";


function overlaps(a: TilePlacement, b: TilePlacement): boolean {
  return Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2;
}

function expectNoOverlaps(tiles: readonly TilePlacement[]): void {
  for (const [index, a] of tiles.entries()) {
    for (const b of tiles.slice(index + 1)) expect(overlaps(a, b), a.photoId + " / " + b.photoId).toBe(false);
  }
}

const curated = EXHIBITION.flatMap((category) => category.photos.map((photo) => photo.id));

const mixed: readonly LayoutCollection[] = [
  { slug: "a", photos: [
    { id: "wide", photo: { width: 720, height: 360 } },
    { id: "tall", photo: { width: 360, height: 720 } },
    { id: "square", photo: { width: 500, height: 500 } },
  ] },
  { slug: "b", photos: [{ id: "only", photo: { width: 720, height: 540 } }] },
];

describe("gallery wall layout", () => {
  it("places every photo exactly once, grouped by collection in order, with no overlaps", () => {
    const tiles = wallLayout(EXHIBITION);
    expect(tiles.map((tile) => tile.photoId).sort()).toEqual([...curated].sort());
    const byX = [...tiles].sort((a, b) => a.x - b.x || b.y - a.y);
    const order = byX.map((tile) => tile.collection).filter((slug, index, all) => all[index - 1] !== slug);
    expect(order).toEqual(EXHIBITION.map((category) => category.slug));
    // Within a collection the curated order reads down each column, then across.
    for (const category of EXHIBITION) {
      expect(byX.filter((tile) => tile.collection === category.slug).map((tile) => tile.photoId))
        .toEqual(category.photos.map((photo) => photo.id));
    }
    expectNoOverlaps(tiles);
  });

  it("keeps each photo's shape inside its cell", () => {
    for (const tile of wallLayout(mixed)) {
      expect(tile.w).toBeLessThan(CELL);
      expect(tile.h).toBeLessThan(CELL);
    }
    const [wide, tall, square] = wallLayout(mixed);
    expect(wide && wide.w / wide.h).toBeCloseTo(2);
    expect(tall && tall.w / tall.h).toBeCloseTo(0.5);
    expect(square && square.w / square.h).toBeCloseTo(1);
  });

  it("uses three rows: a wider window shows more columns, not more rows", () => {
    expect(WALL_ROWS).toBe(3);
    expect(new Set(wallLayout(EXHIBITION).map((tile) => tile.y)).size).toBe(3);
  });

  it("frames the photos between the controls at the top and the label below, on any wall size", () => {
    for (const viewport of [{ width: 1288, height: 578 }, { width: 1440, height: 800 }, { width: 1024, height: 700 }, { width: 2400, height: 896 }]) {
      const camera = wallCamera(viewport);
      const scale = viewport.height / (2 * camera.z * Math.tan((VIEW.fov * Math.PI) / 360));
      // Pixels from the top of the wall.
      const screen = (y: number): number => viewport.height / 2 - (y - camera.y) * scale;
      for (const tiles of [wallLayout(EXHIBITION), reelLayout(EXHIBITION)]) {
        const top = Math.min(...tiles.map((tile) => screen(tile.y + tile.h / 2)));
        const bottom = Math.max(...tiles.map((tile) => screen(tile.y - tile.h / 2)));
        expect(top, JSON.stringify(viewport)).toBeGreaterThanOrEqual(FRAME_SPACE.topPx);
        expect(bottom, JSON.stringify(viewport)).toBeLessThanOrEqual(viewport.height - FRAME_SPACE.bottomPx);
      }
      // The wall's three rows fill the space between them.
      const wall = wallLayout(EXHIBITION);
      const used = Math.max(...wall.map((tile) => screen(tile.y - tile.h / 2))) - Math.min(...wall.map((tile) => screen(tile.y + tile.h / 2)));
      expect(used).toBeGreaterThan(0.9 * (viewport.height - FRAME_SPACE.topPx - FRAME_SPACE.bottomPx));
    }
  });

  it("gives each collection a band whose centres increase", () => {
    const tiles = wallLayout(EXHIBITION);
    const bands = collectionBands(tiles, EXHIBITION.map((category) => category.slug));
    expect(bands.map((band) => band.collection)).toEqual(EXHIBITION.map((category) => category.slug));
    for (const [index, band] of bands.entries()) {
      expect(band.start).toBeLessThanOrEqual(band.centre);
      expect(band.centre).toBeLessThanOrEqual(band.end);
      const previous = bands[index - 1];
      if (previous !== undefined) {
        expect(band.centre).toBeGreaterThan(previous.centre);
        expect(band.start).toBeGreaterThan(previous.end);
      }
    }
  });
});

describe("gallery reel layout", () => {
  it("is one row of every photo in curated order, with no overlaps", () => {
    const tiles = reelLayout(EXHIBITION);
    expect(tiles.map((tile) => tile.photoId)).toEqual(curated);
    expect(new Set(tiles.map((tile) => tile.y)).size).toBe(1);
    expect(new Set(tiles.map((tile) => tile.h)).size).toBe(1);
    for (const [index, tile] of tiles.entries()) {
      const previous = tiles[index - 1];
      if (previous !== undefined) expect(tile.x).toBeGreaterThan(previous.x);
    }
    expectNoOverlaps(tiles);
  });
});

describe("gallery selection", () => {
  const tiles = wallLayout(EXHIBITION);
  const bands = collectionBands(tiles, EXHIBITION.map((category) => category.slug));

  it("names the collection the offset falls in, or the nearest edge between collections", () => {
    const [first, second] = bands;
    if (first === undefined || second === undefined) throw new Error("bands missing");
    expect(nearestBand(bands, first.centre).collection).toBe(first.collection);
    expect(nearestBand(bands, second.centre - 0.01).collection).toBe(second.collection);
    expect(nearestBand(bands, first.end + 0.01).collection).toBe(first.collection);
    expect(nearestBand(bands, second.start - 0.01).collection).toBe(second.collection);
    expect(nearestBand(bands, -1000).collection).toBe(first.collection);
    expect(nearestBand(bands, 1000).collection).toBe(bands.at(-1)?.collection);
  });

  it("maps every photo to its own collection", () => {
    const placed = wallLayout(EXHIBITION);
    const placedBands = collectionBands(placed, EXHIBITION.map((category) => category.slug));
    for (const tile of placed) expect(nearestBand(placedBands, tile.x).collection, tile.photoId).toBe(tile.collection);
  });

  it("picks the tile nearest the offset, preferring the middle row", () => {
    const reel = reelLayout(EXHIBITION);
    const third = reel[2];
    if (third === undefined) throw new Error("reel too short");
    expect(nearestTile(reel, third.x).photoId).toBe(third.photoId);
    const picked = nearestTile(tiles, bands[0]?.centre ?? 0);
    expect(picked.collection).toBe(bands[0]?.collection);
    // Two photos in the same column: the one nearer the middle row wins.
    const column: TilePlacement[] = [
      { photoId: "top", collection: "a", x: 2, y: 1.77, w: 1, h: 1 },
      { photoId: "middle", collection: "a", x: 2, y: 0.59, w: 1, h: 1 },
      { photoId: "near-top", collection: "a", x: 2.4, y: 1.77, w: 1, h: 1 },
    ];
    expect(nearestTile(column, 2).photoId).toBe("middle");
    expect(nearestTile(column, 2.4).photoId).toBe("middle");
  });

  it("rests on a collection narrower than the window at its centre, a wider one at its left edge", () => {
    const viewport = { width: 1440, height: 800 };
    const half = visibleWidth(wallCamera(viewport).z, viewport) / 2;
    const placed = wallLayout(EXHIBITION);
    const placedBands = collectionBands(placed, EXHIBITION.map((category) => category.slug));
    const wide = placedBands.find((band) => band.end - band.start > 2 * (half - VIEW.edgeMargin));
    const narrow = placedBands.find((band) => band.end - band.start < 2 * (half - VIEW.edgeMargin));
    if (wide === undefined || narrow === undefined) throw new Error("expected a wide and a narrow collection");
    expect(restingOffset(narrow, viewport)).toBe(narrow.centre);
    // The wide collection's first column is fully on screen, a margin in from the left edge.
    expect(restingOffset(wide, viewport) - half).toBeCloseTo(wide.start - VIEW.edgeMargin);
    // The sweep reaches the wall's outer edges.
    const [low, high] = wallOffsetRange(placedBands, viewport);
    expect(low - half).toBeLessThanOrEqual((placedBands[0]?.start ?? 0) - VIEW.edgeMargin + 1e-9);
    expect(high + half).toBeGreaterThanOrEqual((placedBands.at(-1)?.end ?? 0) + VIEW.edgeMargin - 1e-9);
  });

  it("clamps the offset between the first and last stop", () => {
    const range = offsetRange(bands.map((band) => band.centre));
    expect(range).toEqual([bands[0]?.centre, bands.at(-1)?.centre]);
    expect(clampOffset(-50, range)).toBe(range[0]);
    expect(clampOffset(500, range)).toBe(range[1]);
    expect(clampOffset((range[0] + range[1]) / 2, range)).toBe((range[0] + range[1]) / 2);
  });
});

describe("gallery code", () => {
  it("keeps raw colours out of app/gallery: the frame colours come from the design tokens", () => {
    for (const file of readdirSync("app/gallery").filter((name) => name.endsWith(".ts"))) {
      const source = readFileSync(join("app/gallery", file), "utf8");
      expect(source, file).not.toMatch(/#[0-9a-f]{3,8}\b|0x[0-9a-f]{6}\b/i);
    }
  });
});
