import { blueprintLines } from "../../anatomy/house/blueprint.ts";
import type { Vec3 } from "../../anatomy/house/dimensions.ts";
import styles from "./BlueprintSketch.module.css";

/** Same view as the 3D model's opening camera: looking from front-right, slightly above. */
const AZIMUTH = (34 * Math.PI) / 180;
const ELEVATION = (30 * Math.PI) / 180;
const SCALE = 40;
const PAD = 24;

function project([x, y, z]: Vec3): readonly [number, number] {
  const across = x * Math.cos(AZIMUTH) - z * Math.sin(AZIMUTH);
  const depth = x * Math.sin(AZIMUTH) + z * Math.cos(AZIMUTH);
  const up = y * Math.cos(ELEVATION) - depth * Math.sin(ELEVATION);
  return [across * SCALE, -up * SCALE];
}

function buildSketch(): { readonly path: string; readonly viewBox: string } {
  type Point = readonly [number, number];
  const segments = blueprintLines().map(([a, b]): readonly [Point, Point] => [project(a), project(b)]);
  const xs = segments.flatMap(([a, b]) => [a[0], b[0]]);
  const ys = segments.flatMap(([a, b]) => [a[1], b[1]]);
  const minX = Math.min(...xs) - PAD;
  const minY = Math.min(...ys) - PAD;
  const width = Math.max(...xs) + PAD - minX;
  const height = Math.max(...ys) + PAD - minY;
  const round = (n: number): string => n.toFixed(1);
  const path = segments.map(([a, b]) => `M${round(a[0])} ${round(a[1])}L${round(b[0])} ${round(b[1])}`).join("");
  return { path, viewBox: `${round(minX)} ${round(minY)} ${round(width)} ${round(height)}` };
}

const SKETCH = buildSketch();

/** The finished house as a dashed chalk drawing: the stage before any 3D, and without JavaScript. */
export function BlueprintSketch() {
  return (
    <svg className={styles.sketch} viewBox={SKETCH.viewBox} role="img" aria-label="Blueprint of the house">
      <path d={SKETCH.path} />
    </svg>
  );
}
