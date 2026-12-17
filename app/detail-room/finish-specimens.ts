import { box, slopedBox, type Part, type Specimen } from "./geometry.ts";

function planks(prefix: string, x: number, y: number, z: number, w: number, depth: number, count: number): Part[] {
  return Array.from({ length: count }, (_, i) => {
    const split = i % 2 === 0 ? 0.37 : 0.63;
    return [
      box(prefix + "-" + String(i) + "-a", x, y + i * depth / count, z, w * split - 0.025, depth / count - 0.025, 0.075, "floor"),
      box(prefix + "-" + String(i) + "-b", x + w * split, y + i * depth / count, z, w * (1 - split), depth / count - 0.025, 0.075, "floor"),
    ];
  }).flat();
}

function studWall(prefix: string, width: number): Part[] {
  return [
    box(prefix + "-bottom", 0.15, 0.48, 0.15, width, 0.35, 0.2, "timber"),
    ...Array.from({ length: 6 }, (_, i) => box(prefix + "-stud-" + String(i), 0.18 + i * (width - 0.22) / 5, 0.48, 0.35, 0.17, 0.35, 4.45, "timber")),
    box(prefix + "-top", 0.15, 0.48, 4.8, width, 0.35, 0.22, "timber"),
  ];
}

export const FINISH_SPECIMENS: readonly Specimen[] = [
  {
    slug: "flooring",
    parts: [
      box("foundation", 0, 0, -0.65, 10, 6.7, 0.65, "slab"),
      box("subfloor", 0.15, 0.15, 0, 9.7, 6.4, 0.23, "timber"),
      box("prep-exposed", 2.25, 0.15, 0.23, 2.2, 6.4, 0.16, "wall"),
      box("prep-covered", 4.45, 0.15, 0.23, 5.4, 6.4, 0.16, "wall"),
      box("underlay", 4.45, 0.15, 0.39, 5.4, 6.4, 0.14, "insulation"),
      ...planks("finish-plank", 6.22, 0.15, 0.53, 3.63, 6.4, 10),
      box("back-wall", 0.15, 0, 0.23, 9.7, 0.15, 2.1, "wall"),
      box("baseboard", 6.22, 0.15, 0.605, 3.63, 0.15, 0.32, "fixture"),
      box("transition", 6.05, 0.15, 0.53, 0.17, 6.4, 0.09, "metal"),
      ...Array.from({ length: 3 }, (_, i) => box("loose-plank-" + String(i), 6.35 + i * 0.25, 3.25 + i * 0.16, 0.605 + i * 0.075, 3.12, 0.4, 0.075, "floor")),
    ],
    callouts: [
      { partId: "subfloor", face: "front", offset: [-3.1, 1.6], title: "Supporting floor", description: "The cutaway exposes the surface below the new flooring." },
      { partId: "prep-exposed", face: "top", offset: [-2.6, -1.9], title: "Floor preparation", description: "Preparation underneath is an important part of installing a new floor." },
      { partId: "finish-plank-1-b", face: "top", offset: [3.15, -1.65], title: "Finished flooring", description: "The finished surface gives the room its appearance and everyday character." },
      { partId: "transition", face: "front", offset: [2.65, 2.0], title: "Edges and transitions", description: "The finished floor meets walls and adjacent surfaces at its edges." },
    ],
  },
  {
    slug: "drywall-and-painting",
    parts: [
      box("base", 0, 0, -0.45, 10, 3.4, 0.45, "slab"),
      box("floor", 0.12, 0.12, 0, 9.76, 3.16, 0.15, "floor"),
      box("rear-wall", 0.15, 0.18, 0.15, 9.7, 0.3, 4.87, "wall"),
      ...studWall("frame", 9.65),
      box("sheet-one", 2.5, 0.83, 0.35, 2.35, 0.13, 4.45, "wall"),
      box("sheet-two", 4.86, 0.83, 0.35, 2.35, 0.13, 4.45, "wall"),
      box("joint", 4.64, 0.96, 0.35, 0.4, 0.045, 4.45, "fixture"),
      ...[1.23, 2.42, 3.59].map((z, i) => box("fastener-finish-" + String(i), 3.55, 0.96, z, 0.15, 0.035, 0.15, "fixture")),
      box("patch-region", 5.58, 0.96, 1.42, 0.87, 0.045, 0.85, "fixture"),
      box("patch-centre", 5.77, 1.005, 1.61, 0.49, 0.028, 0.47, "wall"),
      box("painted", 7.21, 0.83, 0.35, 2.63, 0.15, 4.45, "cabinet"),
      box("painted-baseboard", 7.21, 0.98, 0.15, 2.63, 0.12, 0.32, "fixture"),
      box("paint-tray", 7.35, 1.78, 0.15, 1.45, 0.91, 0.11, "metal"),
      box("tray-well", 7.46, 1.91, 0.26, 1.22, 0.65, 0.045, "recess"),
      box("roller", 7.51, 2.07, 0.305, 1.1, 0.24, 0.24, "fixture"),
      box("roller-shaft", 8.61, 2.14, 0.39, 0.28, 0.09, 0.09, "metal"),
      box("roller-handle", 8.83, 2.18, 0.39, 0.12, 0.56, 0.12, "cabinet"),
    ],
    callouts: [
      { partId: "sheet-one", face: "front", offset: [-3.1, -1.65], title: "Drywall sheets", description: "The wall surface is formed with sheets over the framing." },
      { partId: "joint", face: "front", offset: [0.0, -2.25], title: "Joint finishing", description: "Finishing the joints creates a continuous wall surface." },
      { partId: "patch-centre", face: "front", offset: [-2.1, 2.0], title: "Patching", description: "Localized repairs restore damaged areas before the final finish." },
      { partId: "painted", face: "front", offset: [3.2, 0.1], title: "Painting", description: "The painted section shows how the finished wall changes the look of the room." },
    ],
  },
  {
    slug: "carpentry-and-trim",
    parts: [
      box("base", 0, 0, -0.45, 10, 5.3, 0.45, "slab"),
      ...planks("floor", 0.1, 0.1, 0, 9.8, 5.1, 8),
      box("back-wall", 0.1, 0.18, 0.08, 9.8, 0.28, 5.0, "wall"),
      box("window-recess", 0.95, 0.46, 2.0, 3.25, 0.08, 2.08, "recess"),
      box("window-glass", 1.13, 0.54, 2.18, 2.89, 0.07, 1.72, "glass"),
      box("casing-left", 0.9, 0.61, 1.95, 0.23, 0.2, 2.18, "fixture"),
      box("casing-right", 4.02, 0.61, 1.95, 0.23, 0.2, 2.18, "fixture"),
      box("casing-head", 0.9, 0.61, 4.13, 3.35, 0.2, 0.24, "fixture"),
      box("window-stool", 0.76, 0.58, 1.89, 3.63, 0.39, 0.17, "fixture"),
      box("apron", 1.06, 0.64, 1.65, 3.03, 0.18, 0.24, "fixture"),
      box("baseboard", 0.15, 0.46, 0.075, 4.9, 0.13, 0.35, "fixture"),
      box("base-cap", 0.15, 0.46, 0.425, 4.9, 0.17, 0.09, "fixture"),
      box("crown-lower", 0.1, 0.46, 4.73, 9.8, 0.13, 0.17, "fixture"),
      box("crown-upper", 0.1, 0.46, 4.9, 9.8, 0.26, 0.18, "fixture"),
      box("built-in-back", 5.2, 0.48, 0.075, 4.42, 0.13, 4.55, "cabinet"),
      box("built-in-left", 5.2, 0.61, 0.075, 0.2, 1.5, 4.55, "cabinet"),
      box("built-in-right", 9.42, 0.61, 0.075, 0.2, 1.5, 4.55, "cabinet"),
      box("built-in-plinth", 5.4, 0.61, 0.075, 4.02, 1.5, 0.22, "cabinet"),
      box("built-in-centre", 7.31, 0.61, 0.295, 0.18, 1.5, 4.11, "cabinet"),
      ...[1.42, 2.6, 3.76].map((z, i) => box("shelf-" + String(i), 5.4, 0.61, z, 4.02, 1.5, 0.14, "fixture")),
      box("built-in-top", 5.2, 0.61, 4.406, 4.42, 1.5, 0.22, "fixture"),
      box("built-in-door-left", 5.49, 2.11, 0.37, 1.72, 0.09, 0.93, "cabinet"),
      box("built-in-door-right", 7.59, 2.11, 0.37, 1.73, 0.09, 0.93, "cabinet"),
      box("pull-left", 6.72, 2.2, 1.0, 0.26, 0.13, 0.08, "metal"),
      box("pull-right", 8.85, 2.2, 1.0, 0.26, 0.13, 0.08, "metal"),
    ],
    callouts: [
      { partId: "casing-head", face: "front", offset: [-3.0, -1.05], title: "Window casing", description: "Casing and the finished sill frame the window and connect it to the wall." },
      { partId: "baseboard", face: "front", offset: [-2.9, 1.85], title: "Baseboards", description: "Baseboards finish the junction between walls and flooring." },
      { partId: "crown-upper", face: "front", offset: [1.4, -2.35], title: "Crown molding", description: "Crown molding adds a finished transition near the ceiling." },
      { partId: "shelf-1", face: "front", offset: [3.05, 1.1], title: "Built-ins", description: "Built-in cabinetry and shelving make storage part of the room itself." },
    ],
  },
  {
    slug: "repairs-and-service-calls",
    parts: [
      box("base", 0, 0, -0.4, 10, 5.3, 0.4, "slab"),
      ...planks("floor", 0.1, 0.1, 0, 9.8, 5.1, 8),
      box("left-wall", 0.15, 0.25, 0.075, 3.0, 0.31, 4.8, "wall"),
      box("door-header", 3.15, 0.25, 3.92, 2.7, 0.31, 0.955, "wall"),
      box("right-wall", 5.85, 0.25, 0.075, 4.0, 0.31, 4.8, "wall"),
      box("door-recess", 3.15, 0.56, 0.075, 2.7, 0.05, 3.845, "recess"),
      box("door", 3.36, 0.61, 0.14, 2.28, 0.16, 3.57, "cabinet"),
      box("door-jamb-left", 3.14, 0.77, 0.075, 0.18, 0.17, 3.92, "fixture"),
      box("door-jamb-right", 5.68, 0.77, 0.075, 0.18, 0.17, 3.92, "fixture"),
      box("door-jamb-top", 3.32, 0.77, 3.81, 2.36, 0.17, 0.18, "fixture"),
      box("hinge-low", 3.35, 0.77, 0.8, 0.22, 0.09, 0.3, "metal"),
      box("hinge-high", 3.35, 0.77, 2.9, 0.22, 0.09, 0.3, "metal"),
      box("handle-backplate", 5.07, 0.77, 1.6, 0.29, 0.06, 0.46, "metal"),
      box("handle", 4.88, 0.83, 1.82, 0.49, 0.11, 0.11, "fixture"),
      box("wall-patch-outer", 1.0, 0.56, 2.24, 1.2, 0.055, 1.18, "fixture"),
      box("wall-patch", 1.2, 0.615, 2.44, 0.8, 0.04, 0.78, "wall"),
      box("trim-left", 0.15, 0.56, 0.075, 3.0, 0.14, 0.33, "fixture"),
      box("trim-right", 5.85, 0.56, 0.075, 4.0, 0.14, 0.33, "fixture"),
      box("trim-repair", 7.3, 0.7, 0.075, 1.1, 0.035, 0.33, "stone"),
      box("threshold", 3.15, 0.8, 0.075, 2.7, 0.36, 0.105, "metal"),
      box("floor-patch", 6.42, 3.0, 0.075, 2.25, 0.62, 0.055, "stone"),
    ],
    callouts: [
      { partId: "wall-patch", face: "front", offset: [-2.95, -1.1], title: "Local wall repairs", description: "A small repair can focus on a single damaged area rather than the whole room." },
      { partId: "handle", face: "front", offset: [2.5, -1.7], title: "Door adjustments", description: "Door hardware and everyday wear are examples of smaller household repair needs." },
      { partId: "trim-repair", face: "front", offset: [3.0, 0.7], title: "Trim touch-ups", description: "A localized trim repair can restore the appearance of a finished room." },
      { partId: "floor-patch", face: "top", offset: [0.6, 2.2], title: "Surface repairs", description: "Smaller jobs around the home are welcome; call to discuss the work needed." },
    ],
  },
  {
    slug: "storm-damage-repairs",
    parts: [
      box("base", 0, 0, -0.45, 10, 6, 0.45, "slab"),
      box("wall-core", 0.18, 5.27, 0, 9.64, 0.35, 3.75, "wall"),
      box("side-wall", 9.46, 0.24, 0, 0.36, 5.03, 3.75, "wall"),
      ...Array.from({ length: 8 }, (_, i) => [
        box("siding-left-" + String(i), 0.18, 5.62, 0.13 + i * 0.43, i === 3 || i === 4 ? 2.6 : 4.71, 0.14, 0.405, "floor"),
        box("siding-right-" + String(i), 5.09, 5.62, 0.13 + i * 0.43, 4.73, 0.14, 0.405, "floor"),
      ]).flat(),
      box("exposed-wall", 2.78, 5.62, 1.42, 2.11, 0.055, 0.835, "timber"),
      box("replacement-siding", 5.09, 5.76, 0.99, 4.73, 0.055, 0.41, "stone"),
      box("corner", 9.55, 5.76, 0.08, 0.27, 0.14, 3.55, "fixture"),
      slopedBox("gable-left", 0.18, 5.27, 3.75, 4.82, 0.35, 0.09, 0, 2.05, "wall"),
      slopedBox("gable-right", 5, 5.27, 3.75, 4.82, 0.35, 2.14, 0, -2.05, "wall"),
      slopedBox("deck-left", -0.1, 0.05, 3.76, 5.1, 5.8, 0.15, 2.16, 2.16, "timber"),
      slopedBox("deck-right", 5, 0.05, 5.92, 5.1, 5.8, 0.15, -2.16, -2.16, "timber"),
      ...Array.from({ length: 7 }, (_, i) =>
        Array.from({ length: 6 }, (_, j) => {
          if ((i === 2 || i === 3) && (j === 2 || j === 3)) return [];
          const w = 5.1 / 7;
          const x = 5 + i * w;
          return [slopedBox("cover-" + String(i) + "-" + String(j), x, 0.08 + j * 0.95, 6.07 - i * 2.16 / 7, w - 0.025, 0.925, 0.085, -2.16 / 7, -2.16 / 7, "slab")];
        }).flat(),
      ).flat(),
      slopedBox("left-cover", -0.1, 0.05, 3.91, 5.1, 5.8, 0.09, 2.16, 2.16, "slab"),
      box("ridge", 4.9, 0.05, 6.16, 0.2, 5.8, 0.12, "metal"),
      slopedBox("repaired-roof-strip", 5 + 5 * 5.1 / 7, 0.08, 6.155 - 5 * 2.16 / 7, 5.1 / 7 - 0.025, 1.875, 0.065, -2.16 / 7, -2.16 / 7, "metal"),
    ],
    callouts: [
      { partId: "deck-right", face: "top", offset: [3.1, -1.8], title: "Exposed roof area", description: "The missing covering represents a localized area that may need repair after a storm." },
      { partId: "exposed-wall", face: "front", offset: [-3.0, 0.1], title: "Exterior damage", description: "Damage to siding and exterior surfaces can expose the underlying wall." },
      { partId: "repaired-roof-strip", face: "top", offset: [3.1, 0.4], title: "Roof repairs", description: "The highlighted roof section illustrates restoring a damaged portion of the covering." },
      { partId: "replacement-siding", face: "front", offset: [1.45, 2.25], title: "Restoring the exterior", description: "Storm-damage repairs may include work covered by an insurance claim; the illustration does not represent a claim decision." },
    ],
  },
];
