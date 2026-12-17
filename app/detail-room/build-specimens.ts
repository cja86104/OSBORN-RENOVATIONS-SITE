import { box, slopedBox, type Part, type Specimen } from "./geometry.ts";

function studs(prefix: string, x: number, y: number, z: number, count: number, step: number, height: number): Part[] {
  return Array.from({ length: count }, (_, i) => box(prefix + "-" + String(i), x + i * step, y, z, 0.19, 0.28, height, "timber"));
}

function frontWindow(prefix: string, x: number, y: number, z: number, width: number, height: number): Part[] {
  return [
    box(prefix + "-opening", x, y, z, width, 0.08, height, "recess"),
    box(prefix + "-glass", x + 0.13, y + 0.08, z + 0.13, width - 0.26, 0.055, height - 0.26, "glass"),
    box(prefix + "-left", x, y + 0.13, z, 0.13, 0.14, height, "fixture"),
    box(prefix + "-right", x + width - 0.13, y + 0.13, z, 0.13, 0.14, height, "fixture"),
    box(prefix + "-head", x + 0.13, y + 0.13, z + height - 0.13, width - 0.26, 0.14, 0.13, "fixture"),
    box(prefix + "-sill", x - 0.05, y + 0.12, z, width + 0.1, 0.2, 0.14, "fixture"),
    box(prefix + "-mullion", x + width / 2 - 0.045, y + 0.13, z + 0.14, 0.09, 0.13, height - 0.28, "fixture"),
  ];
}

export const BUILD_SPECIMENS: readonly Specimen[] = [
  {
    slug: "new-homes",
    parts: [
      box("foundation", 0, 0, -0.6, 10, 6.5, 0.6, "slab"),
      box("subfloor", 0.12, 0.12, 0, 9.76, 6.26, 0.19, "floor"),
      box("rear", 0.18, 0.18, 0.19, 9.64, 0.24, 3.55, "wall"),
      box("side", 9.58, 0.42, 0.19, 0.24, 5.82, 3.55, "wall"),
      box("front-plate", 0.18, 6.0, 0.19, 3.55, 0.28, 0.18, "timber"),
      ...studs("front-stud", 0.18, 6, 0.37, 5, 0.82, 3.19),
      box("front-header", 0.18, 6, 3.56, 9.64, 0.28, 0.18, "timber"),
      box("finished-front", 3.86, 6, 0.19, 5.96, 0.28, 3.37, "wall"),
      ...frontWindow("picture", 4.19, 6.28, 1.25, 2.18, 1.61),
      box("door-frame", 7.15, 6.28, 0.19, 1.9, 0.14, 3.18, "fixture"),
      box("entry-door", 7.3, 6.43, 0.27, 1.6, 0.09, 2.94, "cabinet"),
      box("door-light", 7.55, 6.52, 2.15, 1.1, 0.05, 0.71, "glass"),
      box("door-handle", 8.52, 6.55, 1.62, 0.19, 0.11, 0.08, "metal"),
      slopedBox("gable-left", 0.18, 6, 3.74, 4.82, 0.28, 0.09, 0, 2.15, "wall"),
      slopedBox("gable-right", 5, 6, 3.74, 4.82, 0.28, 2.24, 0, -2.15, "wall"),
      slopedBox("roof-left", -0.22, -0.18, 3.73, 5.22, 6.86, 0.21, 2.33, 2.33, "metal"),
      slopedBox("roof-right", 5, -0.18, 6.06, 5.22, 6.86, 0.21, -2.33, -2.33, "metal"),
      ...Array.from({ length: 7 }, (_, i) => slopedBox("roof-seam-" + String(i), 5.03, 0.08 + i * 0.96, 6.27, 5.12, 0.047, 0.055, -2.29, -2.29, "slab")),
      box("ridge", 4.91, -0.18, 6.27, 0.18, 6.86, 0.12, "metal"),
      box("entry-step", 7.07, 6.38, -0.2, 2.04, 0.76, 0.24, "slab"),
    ],
    callouts: [
      { partId: "foundation", face: "front", offset: [-3.4, 2], title: "Foundation", description: "The foundation and floor establish the base for a new home." },
      { partId: "front-stud-1", face: "front", offset: [-3.6, -0.8], title: "Framing", description: "The exposed section shows the wall structure behind the finished exterior." },
      { partId: "roof-right", face: "top", offset: [3.3, -2.2], title: "Roof and envelope", description: "The roof and exterior form the home's protective shell." },
      { partId: "entry-door", face: "front", offset: [3.1, 1.35], title: "Finished details", description: "Doors, windows and finishes complete the transition from structure to living space." },
    ],
  },
  {
    slug: "additions",
    parts: [
      box("existing-base", 0, 0, -0.45, 4.5, 5.5, 0.45, "slab"),
      box("existing-floor", 0.1, 0.1, 0, 4.3, 5.3, 0.15, "floor"),
      box("old-back", 0.1, 0.1, 0.15, 4.3, 0.25, 4.3, "wall"),
      box("old-front", 0.1, 5.15, 0.15, 4.3, 0.25, 4.3, "wall"),
      ...frontWindow("existing-window", 1.25, 5.4, 1.75, 2.0, 1.7),
      box("old-roof", -0.1, -0.1, 4.45, 4.7, 5.7, 0.22, "metal"),
      box("new-foundation", 4.5, 0.65, -0.58, 5.5, 4.85, 0.58, "slab"),
      box("new-floor", 4.5, 0.65, 0, 5.5, 4.85, 0.15, "floor"),
      box("rear-plate", 4.5, 0.65, 0.15, 5.5, 0.25, 0.17, "timber"),
      ...studs("new-stud", 4.6, 0.65, 0.32, 7, 0.81, 3.24),
      box("rear-header", 4.5, 0.65, 3.56, 5.5, 0.25, 0.22, "timber"),
      box("joining-post", 4.5, 0.92, 0.15, 0.28, 0.28, 3.63, "timber"),
      box("joining-beam", 4.5, 0.9, 3.58, 0.28, 4.35, 0.22, "timber"),
      ...Array.from({ length: 5 }, (_, i) => box("ceiling-joist-" + String(i), 5.0 + i * 0.95, 0.9, 3.77, 0.22, 4.39, 0.26, "timber")),
      box("new-front-beam", 4.5, 5.15, 3.76, 5.5, 0.29, 0.26, "timber"),
      box("new-side", 9.73, 0.91, 0.15, 0.27, 4.24, 3.61, "wall"),
      box("new-front-finished", 7.45, 5.18, 0.15, 2.55, 0.25, 3.61, "wall"),
      ...frontWindow("addition-window", 7.79, 5.43, 1.35, 1.85, 1.6),
      box("new-front-post", 5.22, 5.18, 0.15, 0.22, 0.25, 3.61, "timber"),
      box("new-front-post-2", 6.35, 5.18, 0.15, 0.22, 0.25, 3.61, "timber"),
    ],
    callouts: [
      { partId: "existing-window-sill", face: "front", offset: [-3, 0.15], title: "Existing home", description: "An addition begins with the home already there and the space the owner wants to gain." },
      { partId: "new-foundation", face: "front", offset: [0.7, 2.1], title: "New foundation", description: "The new room has its own foundation and floor assembly." },
      { partId: "new-front-beam", face: "front", offset: [2.5, -2.1], title: "Connected structure", description: "The exposed framing illustrates how new space connects visually to the existing home." },
      { partId: "addition-window-mullion", face: "front", offset: [3.1, 0.85], title: "Matching finishes", description: "Windows and finished surfaces help the addition feel like part of the home." },
    ],
  },
];
