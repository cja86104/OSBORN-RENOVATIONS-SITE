import { box, type Part, type Specimen } from "./geometry.ts";

/** Visible assemblies, not construction dimensions or a depiction of an actual job. */
function tiles(prefix: string, x: number, y: number, z: number, columns: number, rows: number, width: number, depth: number): Part[] {
  return Array.from({ length: rows }, (_, row) => Array.from({ length: columns }, (_, col) =>
    box(prefix + "-" + String(row) + "-" + String(col), x + col * width, y + row * depth, z, width - 0.035, depth - 0.035, 0.07, "tile"),
  )).flat();
}

function cabinets(prefix: string, x: number, y: number, z: number, count: number, width: number, depth: number, height: number): Part[] {
  return Array.from({ length: count }, (_, i) => {
    const start = x + i * width;
    return [
      box(prefix + "-" + String(i), start, y, z, width - 0.035, depth, height, "cabinet"),
      box(prefix + "-door-" + String(i), start + 0.08, y + depth, z + 0.09, width - 0.18, 0.055, height - 0.18, "cabinet"),
      box(prefix + "-pull-" + String(i), start + width * 0.59, y + depth + 0.055, z + height * 0.72, width * 0.25, 0.09, 0.065, "metal"),
    ];
  }).flat();
}

function rearTiles(prefix: string, x: number, y: number, z: number, columns: number, rows: number, width: number, height: number): Part[] {
  return Array.from({ length: rows }, (_, row) => Array.from({ length: columns }, (_, col) =>
    box(prefix + "-" + String(row) + "-" + String(col), x + col * width, y, z + row * height, width - 0.025, 0.07, height - 0.025, "tile"),
  )).flat();
}

const BATHROOM: Specimen = {
  slug: "bathrooms",
  parts: [
    box("base", 0, 0, -0.45, 9, 6.5, 0.45, "slab"),
    ...tiles("floor", 0, 0, 0, 9, 6, 1, 6.5 / 6),
    box("rear-wall", 0, 0, 0.07, 9, 0.28, 4.65, "wall"),
    ...rearTiles("shower-tile", 0.12, 0.28, 0.22, 5, 7, 0.67, 0.62),
    box("shower-tray", 0.15, 0.42, 0.07, 3.3, 2.7, 0.19, "fixture"),
    box("shower-floor", 0.28, 0.55, 0.26, 3.04, 2.4, 0.05, "tile"),
    box("shower-valve", 1.6, 0.37, 2.1, 0.32, 0.16, 0.32, "metal"),
    box("shower-riser", 1.72, 0.39, 2.4, 0.09, 0.14, 1.36, "metal"),
    box("shower-head", 1.56, 0.43, 3.66, 0.42, 0.65, 0.12, "metal"),
    box("shower-side", 0.16, 0.5, 0.31, 0.07, 2.57, 3.9, "glass"),
    box("glass-fixing", 0.11, 3.03, 0.3, 0.15, 0.13, 3.99, "metal"),
    box("shower-screen", 0.25, 3.01, 0.3, 2.17, 0.07, 3.9, "glass"),
    box("screen-edge", 2.41, 2.98, 0.3, 0.09, 0.12, 3.99, "metal"),
    box("screen-rail", 0.18, 2.98, 4.21, 2.32, 0.13, 0.08, "metal"),
    box("mirror", 5.02, 0.29, 2.45, 2.95, 0.11, 1.73, "glass"),
    ...cabinets("vanity", 4.78, 0.43, 0.12, 3, 1.16, 1.6, 1.42),
    box("vanity-top", 4.69, 0.37, 1.54, 3.66, 1.8, 0.17, "stone"),
    box("sink", 5.72, 0.76, 1.71, 1.62, 0.96, 0.065, "fixture"),
    box("sink-basin", 5.9, 0.9, 1.775, 1.26, 0.68, 0.035, "recess"),
    box("vanity-faucet", 6.48, 0.6, 1.71, 0.13, 0.15, 0.52, "metal"),
    box("vanity-spout", 6.48, 0.7, 2.14, 0.13, 0.46, 0.1, "metal"),
    box("tub-body", 4.42, 3.85, 0.07, 4.05, 2.18, 1.05, "fixture"),
    box("tub-end-left", 4.42, 3.85, 1.12, 0.28, 2.18, 0.17, "fixture"),
    box("tub-end-right", 8.19, 3.85, 1.12, 0.28, 2.18, 0.17, "fixture"),
    box("tub-rear", 4.7, 3.85, 1.12, 3.49, 0.24, 0.17, "fixture"),
    box("tub-basin", 4.72, 4.09, 1.12, 3.45, 1.7, 0.028, "recess"),
    box("tub-front", 4.7, 5.79, 1.12, 3.49, 0.24, 0.17, "fixture"),
    box("tub-faucet", 7.97, 3.98, 1.29, 0.12, 0.13, 0.51, "metal"),
    box("tub-spout", 7.63, 3.98, 1.72, 0.46, 0.13, 0.08, "metal"),
  ],
  callouts: [
    { partId: "shower-tile-4-4", face: "front", offset: [-3.3, -1.2], title: "Shower and tile", description: "Wall tile, shower enclosures and fixtures are part of the bathroom's layout and finish." },
    { partId: "sink-basin", face: "top", offset: [3.6, -2.1], title: "Vanities and fixtures", description: "Cabinetry, countertop and basin bring storage and everyday use together." },
    { partId: "tub-front", face: "front", offset: [2.65, 1.55], title: "Tubs", description: "The tub and its fixtures are considered as part of the room's layout." },
    { partId: "floor-4-1", face: "top", offset: [-2.05, 1.7], title: "Tile flooring", description: "Tile carries the room's finish across the floor." },
  ],
};

const KITCHEN: Specimen = {
  slug: "kitchens",
  parts: [
    box("base", 0, 0, -0.45, 10, 7, 0.45, "slab"),
    ...Array.from({ length: 9 }, (_, i) => {
      const joints = i % 2 === 0 ? [0, 2.6, 6.25, 10] : [0, 3.9, 7.6, 10];
      return joints.slice(0, -1).map((start, j) => {
        const end = joints[j + 1];
        if (end === undefined) throw new Error("Invalid floor joint");
        return box("plank-" + String(i) + "-" + String(j), start, i * 7 / 9, 0, end - start - 0.035, 7 / 9 - 0.04, 0.07, "floor");
      });
    }).flat(),
    box("rear-wall", 0, 0, 0.07, 10, 0.3, 4.85, "wall"),
    ...rearTiles("backsplash", 0.2, 0.3, 1.81, 15, 3, 0.64, 0.36),
    ...cabinets("upper", 0.2, 0.37, 3.03, 6, 1.6, 0.85, 1.52),
    ...cabinets("base-cabinet", 0.23, 0.4, 0.1, 3, 1.59, 1.8, 1.49),
    box("rear-counter", 0.15, 0.35, 1.59, 4.89, 2.0, 0.2, "stone"),
    box("range", 5.0, 0.4, 0.1, 1.68, 1.84, 1.65, "metal"),
    box("range-front", 5.12, 2.24, 0.35, 1.44, 0.09, 0.96, "recess"),
    box("range-handle", 5.19, 2.33, 1.24, 1.28, 0.1, 0.08, "metal"),
    box("cooktop", 5.1, 0.5, 1.75, 1.48, 1.6, 0.07, "recess"),
    ...cabinets("base-right", 6.72, 0.4, 0.1, 2, 1.53, 1.8, 1.49),
    box("right-counter", 6.65, 0.35, 1.59, 3.2, 2, 0.2, "stone"),
    box("island-plinth", 2.12, 4.15, 0.07, 5.35, 2.1, 0.2, "slab"),
    ...cabinets("island", 2, 4.02, 0.27, 4, 1.4, 2.35, 1.31),
    box("island-top", 1.87, 3.9, 1.58, 5.86, 2.62, 0.22, "stone"),
    box("island-sink", 3.07, 4.54, 1.8, 1.63, 1.23, 0.065, "fixture"),
    box("island-basin", 3.25, 4.71, 1.865, 1.27, 0.9, 0.025, "recess"),
    box("island-faucet", 3.8, 4.31, 1.8, 0.12, 0.13, 0.68, "metal"),
    box("island-spout", 3.8, 4.42, 2.36, 0.12, 0.55, 0.12, "metal"),
  ],
  callouts: [
    { partId: "upper-door-2", face: "front", offset: [-3.8, -1.45], title: "Cabinetry", description: "Upper and base cabinets provide storage within the kitchen layout." },
    { partId: "backsplash-0-14", face: "front", offset: [2.8, -0.6], title: "Backsplash", description: "The wall finish behind the work surfaces connects cabinets and countertops." },
    { partId: "island-top", face: "right", offset: [3.65, 0.65], title: "Countertops and fixtures", description: "Work surfaces and fixtures are planned around the kitchen's everyday use." },
    { partId: "plank-8-0", face: "top", offset: [-2.2, 1.3], title: "Flooring", description: "The floor finish connects the work areas of the room." },
  ],
};

const BASEMENT: Specimen = {
  slug: "basements",
  parts: [
    box("slab", 0, 0, -0.5, 10, 6.3, 0.5, "slab"),
    box("foundation-wall", 0, 0, 0, 10, 0.3, 4.85, "slab"),
    ...Array.from({ length: 8 }, (_, i) => box("floor-" + String(i), 4.7, i * 6.3 / 8, 0, 5.3, 6.3 / 8 - 0.035, 0.08, "floor")),
    box("bottom-plate", 0.12, 0.34, 0.08, 9.76, 0.35, 0.18, "timber"),
    ...Array.from({ length: 6 }, (_, i) => box("stud-" + String(i), 0.18 + i * 0.86, 0.34, 0.26, 0.15, 0.35, 4.35, "timber")),
    ...Array.from({ length: 3 }, (_, i) => box("insulation-" + String(i), 1.23 + i * 0.86, 0.36, 0.32, 0.66, 0.25, 4.21, "insulation")),
    box("top-plate", 0.12, 0.34, 4.61, 9.76, 0.35, 0.2, "timber"),
    box("drywall-edge", 4.65, 0.63, 0.25, 0.16, 0.16, 4.44, "wall"),
    box("drywall", 4.81, 0.63, 0.25, 5.07, 0.13, 4.44, "wall"),
    box("baseboard", 4.81, 0.76, 0.08, 5.07, 0.09, 0.29, "fixture"),
    box("outlet-plate", 7.8, 0.76, 0.57, 0.24, 0.06, 0.32, "fixture"),
    box("outlet-face", 7.88, 0.82, 0.63, 0.08, 0.03, 0.2, "recess"),
    ...Array.from({ length: 5 }, (_, i) => box("joist-" + String(i), 0.18 + i * 0.93, 0.3, 4.82, 0.2, 2.25, 0.28, "timber")),
    box("ceiling-edge", 0.12, 2.55, 4.82, 4.53, 0.15, 0.28, "timber"),
    box("ceiling", 4.65, 0.3, 4.65, 5.23, 2.55, 0.25, "wall"),
  ],
  callouts: [
    { partId: "stud-1", face: "front", offset: [-3.2, -1.05], title: "Framing", description: "The wall and ceiling framing form the structure for the finished rooms." },
    { partId: "insulation-0", face: "front", offset: [-1.1, 2.65], title: "Insulation", description: "The exposed wall section shows insulation before it is concealed by the finish." },
    { partId: "drywall", face: "front", offset: [3.4, -1.65], title: "Drywall and trim", description: "Wall surfaces and trim turn the exposed assembly into a finished interior." },
    { partId: "floor-5", face: "top", offset: [2.7, 1.7], title: "Flooring", description: "Finished flooring completes the living space over the basement slab." },
  ],
};

export const TRANSFORM_SPECIMENS: readonly Specimen[] = [BATHROOM, KITCHEN, BASEMENT];
