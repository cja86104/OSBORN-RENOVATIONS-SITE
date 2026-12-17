/** Dimensionless architectural geometry. Box order is the authored rear-to-front paint order. */
export type Vector = readonly [number, number, number];
type Point = readonly [number, number];
export type Finish = "slab" | "floor" | "tile" | "wall" | "timber" | "insulation" | "cabinet" | "stone" | "fixture" | "metal" | "glass" | "recess";
export type Face = "right" | "front" | "top";

export interface Part {
  readonly id: string;
  readonly origin: Vector;
  readonly size: Vector;
  readonly finish: Finish;
  /** Optional x-axis rises at the far end; used for roof planes and gable cutaways. */
  readonly rises?: { readonly bottom: number; readonly top: number };
}

export interface Callout {
  readonly partId: string;
  readonly face: Face;
  readonly offset: Point;
  readonly title: string;
  readonly description: string;
}

export interface Specimen {
  readonly slug: string;
  readonly parts: readonly Part[];
  readonly callouts: readonly Callout[];
}

export const BOARD = { width: 1000, height: 760 };
const PADDING = 64;

export function box(id: string, x: number, y: number, z: number, w: number, d: number, h: number, finish: Finish): Part {
  return { id, origin: [x, y, z], size: [w, d, h], finish };
}

/** A sloping solid with a flat or parallel underside. Rises are dimensionless, not roof specifications. */
export function slopedBox(id: string, x: number, y: number, z: number, w: number, d: number, h: number, bottomRise: number, topRise: number, finish: Finish): Part {
  return { ...box(id, x, y, z, w, d, h, finish), rises: { bottom: bottomRise, top: topRise } };
}

/** Parallel projection: equal axes are shortened equally; there is no perspective distortion. */
function project([x, y, z]: Vector): Point {
  return [(x - y) * Math.sqrt(3) / 2, (x + y) / 2 - z];
}

function faceVertices(part: Part): Record<Face, readonly Vector[]> {
  const [x, y, z] = part.origin;
  const [w, d, h] = part.size;
  const X = x + w, Y = y + d, Z = z + h;
  const lower = z + (part.rises?.bottom ?? 0), upper = Z + (part.rises?.top ?? 0);
  return {
    right: [[X, y, lower], [X, Y, lower], [X, Y, upper], [X, y, upper]],
    front: [[x, Y, z], [X, Y, lower], [X, Y, upper], [x, Y, Z]],
    top: [[x, y, Z], [X, y, upper], [X, Y, upper], [x, Y, Z]],
  };
}

function centre(points: readonly Point[]): Point {
  return [points.reduce((sum, p) => sum + p[0], 0) / points.length, points.reduce((sum, p) => sum + p[1], 0) / points.length];
}

/** True only inside the convex face, not on a shared edge. */
function contains(points: readonly Point[], point: Point): boolean {
  const signs = points.map((a, index) => {
    const b = points[(index + 1) % points.length];
    if (!b) throw new Error("Invalid face polygon");
    return (b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]);
  });
  return signs.every((sign) => sign > 1e-8) || signs.every((sign) => sign < -1e-8);
}

function bounds(points: readonly Point[]) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

export interface ProjectedFace {
  readonly id: string;
  readonly face: Face;
  readonly finish: Finish;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly clipPath: string;
}

export interface ProjectedMarker {
  readonly number: number;
  readonly x: number;
  readonly y: number;
  readonly anchorX: number;
  readonly anchorY: number;
  readonly length: number;
  readonly angle: number;
}

/** Shared deterministic projection for both prerendering and hydration. No DOM, device or time dependence. */
export function projectSpecimen(specimen: Specimen): { faces: readonly ProjectedFace[]; markers: readonly ProjectedMarker[] } {
  const faces = specimen.parts.flatMap((part) =>
    (["right", "front", "top"] satisfies readonly Face[]).map((face) => ({
      part, face, points: faceVertices(part)[face].map(project),
    })),
  );
  const ids = new Set<string>();
  for (const part of specimen.parts) {
    if (!part.id || ids.has(part.id) || !part.origin.every(Number.isFinite) || !part.size.every((n) => Number.isFinite(n) && n > 0)) {
      throw new Error("Invalid specimen part: " + specimen.slug + "/" + part.id);
    }
    if (part.rises && (!Number.isFinite(part.rises.bottom) || !Number.isFinite(part.rises.top) ||
      part.size[2] + part.rises.top - part.rises.bottom <= 0 ||
      Math.abs(part.rises.top) >= part.size[0] || Math.abs(part.rises.bottom) >= part.size[0])) {
      throw new Error("Invalid specimen slope: " + specimen.slug + "/" + part.id);
    }
    ids.add(part.id);
  }
  if (faces.length === 0 || specimen.callouts.length === 0) throw new Error("Empty specimen: " + specimen.slug);
  const labelled = new Set<string>();
  const leaders = specimen.callouts.map((callout, index) => {
    const face = faces.find((f) => f.part.id === callout.partId && f.face === callout.face);
    if (!face || labelled.has(callout.partId) || !callout.title.trim() || !callout.description.trim() ||
      !callout.offset.every(Number.isFinite) || Math.hypot(...callout.offset) === 0) {
      throw new Error("Invalid specimen callout: " + specimen.slug + "/" + callout.partId);
    }
    labelled.add(callout.partId);
    const anchor = centre(face.points);
    // Authored painter order defines the actual visible assembly. Translucent glazing is intentional.
    if (faces.slice(faces.indexOf(face) + 1).some((later) => later.part.finish !== "glass" && contains(later.points, anchor))) {
      throw new Error("Concealed specimen callout: " + specimen.slug + "/" + callout.partId);
    }
    const end: Point = [anchor[0] + callout.offset[0], anchor[1] + callout.offset[1]];
    return { number: index + 1, anchor, end };
  });
  const frame = bounds([...faces.flatMap((face) => face.points), ...leaders.map((leader) => leader.end)]);
  const scale = Math.min((BOARD.width - PADDING * 2) / frame.w, (BOARD.height - PADDING * 2) / frame.h);
  const fit = ([x, y]: Point): Point => [
    (x - frame.x - frame.w / 2) * scale + BOARD.width / 2,
    (y - frame.y - frame.h / 2) * scale + BOARD.height / 2,
  ];
  return {
    faces: faces.map(({ part, face, points }) => {
      const vertices = points.map(fit);
      const b = bounds(vertices);
      return {
        id: part.id, face, finish: part.finish,
        left: b.x / BOARD.width * 100, top: b.y / BOARD.height * 100,
        width: b.w / BOARD.width * 100, height: b.h / BOARD.height * 100,
        clipPath: "polygon(" + vertices.map(([x, y]) => String((x - b.x) / b.w * 100) + "% " + String((y - b.y) / b.h * 100) + "%").join(",") + ")",
      };
    }),
    markers: leaders.map(({ number, anchor, end }) => {
      const [ax, ay] = fit(anchor), [x, y] = fit(end);
      return {
        number, x: x / BOARD.width * 100, y: y / BOARD.height * 100,
        anchorX: ax / BOARD.width * 100, anchorY: ay / BOARD.height * 100,
        length: Math.hypot(x - ax, y - ay) / BOARD.width * 100,
        angle: Math.atan2(y - ay, x - ax) * 180 / Math.PI,
      };
    }),
  };
}
