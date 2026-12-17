import { box, slopedBox, type Part, type Specimen } from "./geometry.ts";

function windowUnit(prefix: string, x: number, y: number, z: number, w: number, h: number): Part[] {
  return [
    box(prefix + "-recess", x, y, z, w, 0.07, h, "recess"),
    box(prefix + "-glazing", x + 0.14, y + 0.07, z + 0.14, w - 0.28, 0.08, h - 0.28, "glass"),
    box(prefix + "-left", x, y + 0.14, z, 0.14, 0.16, h, "fixture"),
    box(prefix + "-right", x + w - 0.14, y + 0.14, z, 0.14, 0.16, h, "fixture"),
    box(prefix + "-head", x + 0.14, y + 0.14, z + h - 0.14, w - 0.28, 0.16, 0.14, "fixture"),
    box(prefix + "-sill", x - 0.08, y + 0.14, z, w + 0.16, 0.23, 0.14, "fixture"),
    box(prefix + "-mullion", x + w / 2 - 0.06, y + 0.14, z + 0.14, 0.12, 0.15, h - 0.28, "fixture"),
    box(prefix + "-rail", x + 0.14, y + 0.16, z + h / 2 - 0.055, w - 0.28, 0.13, 0.11, "fixture"),
  ];
}

export const PROTECT_SPECIMENS: readonly Specimen[] = [
  {
    slug: "roofing",
    parts: [
      box("base", 0, 0, -0.45, 9.6, 6.3, 0.45, "slab"),
      box("rear-support", 0.2, 0.2, 0, 9.2, 0.25, 1.65, "wall"),
      box("front-support", 0.2, 5.9, 0, 9.2, 0.25, 1.65, "wall"),
      box("ridge-beam", 4.69, 0.18, 4.15, 0.22, 5.97, 0.26, "timber"),
      ...Array.from({ length: 6 }, (_, i) => [
        slopedBox("left-rafter-" + String(i), 0, 0.21 + i * 1.12, 1.65, 4.8, 0.22, 0.28, 2.5, 2.5, "timber"),
        slopedBox("right-rafter-" + String(i), 4.8, 0.21 + i * 1.12, 4.15, 4.8, 0.22, 0.28, -2.5, -2.5, "timber"),
      ]).flat(),
      slopedBox("roof-deck-left", 0, 0.15, 1.93, 4.8, 2.7, 0.16, 2.5, 2.5, "timber"),
      slopedBox("deck-right", 4.8, 0.15, 4.43, 4.8, 6.0, 0.16, -2.5, -2.5, "timber"),
      slopedBox("underlayer", 4.8, 0.15, 4.59, 4.8, 5.5, 0.08, -2.5, -2.5, "recess"),
      ...Array.from({ length: 7 }, (_, i) => {
        const x = 4.8 + i * 4.8 / 7;
        return Array.from({ length: 6 }, (_, j) => slopedBox("shingle-" + String(i) + "-" + String(j), x, 0.15 + j * 0.82, 4.67 - i * 2.5 / 7, 4.8 / 7 - 0.022, 0.795, 0.07, -2.5 / 7, -2.5 / 7, "slab"));
      }).flat(),
      box("ridge-cap", 4.62, 0.12, 4.76, 0.36, 5.02, 0.12, "metal"),
      slopedBox("front-rake", 4.8, 6.03, 4.55, 4.8, 0.14, 0.16, -2.5, -2.5, "metal"),
    ],
    callouts: [
      { partId: "left-rafter-4", face: "top", offset: [-3.6, -0.7], title: "Underlying structure", description: "The exposed roof frame makes the supporting structure easy to see." },
      { partId: "roof-deck-left", face: "top", offset: [-2.9, -2.1], title: "Roof deck", description: "Roofing sits over the underlying deck; its condition matters when a roof is repaired or replaced." },
      { partId: "shingle-3-2", face: "top", offset: [3.5, -1.3], title: "Roof covering", description: "The finished roof covering forms the exterior surface exposed to weather." },
      { partId: "front-rake", face: "front", offset: [2.9, 2], title: "Roof edge", description: "Edges and transitions are part of the overall roof repair or replacement." },
    ],
  },
  {
    slug: "siding",
    parts: [
      box("base", 0, 0, -0.45, 10, 2.6, 0.45, "slab"),
      box("wall-core", 0.1, 0.45, 0.1, 9.75, 0.35, 5.3, "wall"),
      box("bottom-plate", 0.15, 0.8, 0.1, 9.7, 0.32, 0.22, "timber"),
      ...Array.from({ length: 4 }, (_, i) => box("stud-" + String(i), 0.2 + i * 0.87, 0.8, 0.32, 0.18, 0.31, 4.83, "timber")),
      box("top-plate", 0.15, 0.8, 5.15, 9.7, 0.32, 0.25, "timber"),
      box("sheathing", 3.4, 0.81, 0.32, 2.65, 0.2, 4.83, "timber"),
      box("backing", 5.35, 1.01, 0.32, 4.5, 0.08, 4.83, "wall"),
      ...Array.from({ length: 11 }, (_, i) => box("siding-course-" + String(i), 5.65, 1.09, 0.35 + i * 0.43, 4.2, 0.16, 0.405, "floor")),
      ...windowUnit("window", 6.5, 1.25, 1.92, 2.2, 1.93),
      box("corner-trim", 9.57, 1.25, 0.32, 0.28, 0.19, 4.83, "fixture"),
      box("bottom-edge", 5.55, 1.15, 0.2, 4.3, 0.21, 0.15, "metal"),
    ],
    callouts: [
      { partId: "sheathing", face: "front", offset: [-2.9, -1.8], title: "Wall beneath", description: "The cutaway shows the underlying wall behind the exterior siding." },
      { partId: "siding-course-9", face: "front", offset: [2.9, -2.05], title: "Exterior siding", description: "Siding replacement or repairs restore the visible exterior covering." },
      { partId: "window-sill", face: "front", offset: [3.1, 0.5], title: "Window transitions", description: "The finish meets openings and trim as part of the exterior." },
      { partId: "bottom-edge", face: "front", offset: [-0.7, 2.3], title: "Finished edge", description: "The bottom edge and corner details complete the exterior finish." },
    ],
  },
  {
    slug: "windows-and-doors",
    parts: [
      box("base", 0, 0, -0.42, 10, 2.7, 0.42, "slab"),
      box("left-wall", 0.2, 0.55, 0, 1.0, 0.46, 5.4, "wall"),
      box("window-low", 1.2, 0.55, 0, 3.25, 0.46, 1.35, "wall"),
      box("window-high", 1.2, 0.55, 3.91, 3.25, 0.46, 1.49, "wall"),
      box("centre-wall", 4.45, 0.55, 0, 1.27, 0.46, 5.4, "wall"),
      box("door-high", 5.72, 0.55, 4.24, 2.78, 0.46, 1.16, "wall"),
      box("right-wall", 8.5, 0.55, 0, 1.3, 0.46, 5.4, "wall"),
      ...windowUnit("window", 1.2, 1.01, 1.35, 3.25, 2.56),
      box("door-recess", 5.72, 1.01, 0, 2.78, 0.07, 4.24, "recess"),
      box("door-frame-left", 5.67, 1.08, 0, 0.21, 0.21, 4.32, "fixture"),
      box("door-frame-right", 8.34, 1.08, 0, 0.21, 0.21, 4.32, "fixture"),
      box("door-frame-head", 5.88, 1.08, 4.12, 2.46, 0.21, 0.2, "fixture"),
      box("door", 5.9, 1.16, 0.14, 2.42, 0.18, 3.94, "cabinet"),
      box("door-panel", 6.16, 1.34, 0.48, 1.9, 0.055, 1.28, "wall"),
      box("door-glass", 6.16, 1.34, 2.06, 1.9, 0.06, 1.62, "glass"),
      box("door-handle", 7.95, 1.4, 1.79, 0.28, 0.15, 0.1, "metal"),
      box("threshold", 5.72, 1.08, 0, 2.78, 0.39, 0.14, "metal"),
      box("wall-cap", 0.15, 0.5, 5.4, 9.7, 0.56, 0.16, "stone"),
    ],
    callouts: [
      { partId: "window-rail", face: "front", offset: [-3.1, -1.7], title: "Window unit", description: "The window brings glazing and frame together in the wall opening." },
      { partId: "window-sill", face: "front", offset: [-2.6, 1.7], title: "Sill and casing", description: "The surrounding finish connects the window visually to the wall." },
      { partId: "door-frame-head", face: "front", offset: [3.0, -1.8], title: "Door opening", description: "Door installations and replacements include the frame and adjoining finish." },
      { partId: "door-panel", face: "front", offset: [3.0, 1.45], title: "Door and hardware", description: "The door, hardware and threshold are the visible everyday details." },
    ],
  },
  {
    slug: "decks-and-porches",
    parts: [
      box("grade", 0, 0, -0.35, 10, 7.4, 0.35, "slab"),
      ...[0.85, 4.65, 8.55].flatMap((x, i) => [
        box("pad-" + String(i), x - 0.22, 0.8, 0, 0.84, 0.84, 0.22, "stone"),
        box("rear-post-" + String(i), x, 1.0, 0.22, 0.38, 0.38, 1.3, "timber"),
        box("front-pad-" + String(i), x - 0.22, 4.8, 0, 0.84, 0.84, 0.22, "stone"),
        box("front-post-" + String(i), x, 5, 0.22, 0.38, 0.38, 1.3, "timber"),
      ]),
      box("rear-beam", 0.45, 0.92, 1.52, 9.1, 0.51, 0.42, "timber"),
      box("front-beam", 0.45, 4.92, 1.52, 9.1, 0.51, 0.42, "timber"),
      ...Array.from({ length: 11 }, (_, i) => box("deck-joist-" + String(i), 0.52 + i * 0.89, 0.65, 1.94, 0.22, 5.02, 0.29, "timber")),
      box("front-rim", 0.45, 5.52, 1.94, 9.1, 0.23, 0.29, "timber"),
      ...Array.from({ length: 13 }, (_, i) => box("deck-board-" + String(i), 4.26, 0.66 + i * 0.39, 2.23, 5.29, 0.365, 0.14, "floor")),
      ...[4.35, 7.05, 9.3].map((x, i) => box("rail-post-" + String(i), x, 0.75, 2.37, 0.21, 0.21, 1.33, "fixture")),
      box("rear-top-rail", 4.3, 0.71, 3.64, 5.1, 0.28, 0.16, "fixture"),
      box("rear-bottom-rail", 4.3, 0.73, 2.56, 5.1, 0.22, 0.14, "fixture"),
      ...Array.from({ length: 14 }, (_, i) => box("baluster-" + String(i), 4.57 + i * 0.34, 0.78, 2.7, 0.075, 0.1, 0.94, "metal")),
      ...[0, 1, 2].map((i) => box("stair-" + String(i), 7.03, 5.75 + i * 0.48, 0, 2.25, 0.48, 2.23 - (i + 1) * 0.54, "timber")),
      ...[0, 1, 2].map((i) => box("tread-" + String(i), 6.93, 5.75 + i * 0.48, 2.23 - (i + 1) * 0.54, 2.45, 0.5, 0.14, "floor")),
    ],
    callouts: [
      { partId: "front-post-0", face: "front", offset: [-3.0, 1.25], title: "Supports", description: "The exposed supports show the structure below the deck surface." },
      { partId: "deck-joist-2", face: "top", offset: [-3.0, -1.85], title: "Deck framing", description: "Framing provides the structure for new or rebuilt decking." },
      { partId: "deck-board-8", face: "top", offset: [2.9, 1.7], title: "Deck boards", description: "The flooring forms the finished outdoor living surface." },
      { partId: "rear-top-rail", face: "top", offset: [2.9, -2.1], title: "Rail and access", description: "Railings and steps are part of the completed deck or porch." },
    ],
  },
];
