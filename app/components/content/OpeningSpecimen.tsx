import { HOUSE, absoluteOpenings, onWall, type PlacedOpening, type Vec3, type Wall } from "../../anatomy/house/dimensions.ts";
import styles from "./OpeningSpecimen.module.css";

// Orthographic view of the approved house, looking from front-right. This deliberately
// simplifies materials and construction detail; it is an illustration, not a real photograph.
const AZIMUTH = (34 * Math.PI) / 180;
const ELEVATION = (30 * Math.PI) / 180;
const SCALE = 32;
const { x0, x1, z0, z1, sill, eave, ridge, roofRun, roofSlope, wallThickness } = HOUSE;
const roofEave = ridge - roofRun * Math.tan(roofSlope);
const roofLeft = x0 - 0.4;
const roofRight = x1 + 0.4;

function project([x, y, z]: Vec3): readonly [number, number] {
  const across = x * Math.cos(AZIMUTH) - z * Math.sin(AZIMUTH);
  const depth = x * Math.sin(AZIMUTH) + z * Math.cos(AZIMUTH);
  return [across * SCALE, (depth * Math.sin(ELEVATION) - y * Math.cos(ELEVATION)) * SCALE];
}

function points(vertices: readonly Vec3[]): string {
  return vertices.map((point) => project(point).map((coordinate) => coordinate.toFixed(1)).join(",")).join(" ");
}

const ground: readonly Vec3[] = [[x0 - 0.45, 0, z0 - 0.45], [x1 + 0.45, 0, z0 - 0.45], [x1 + 0.45, 0, z1 + 2.25], [x0 - 0.45, 0, z1 + 2.25]];
const front: readonly Vec3[] = [[x0, sill, z1], [x1, sill, z1], [x1, eave, z1], [x0, eave, z1]];
const side: readonly Vec3[] = [[x1, sill, z1], [x1, sill, z0], [x1, eave, z0], [x1, ridge, 0], [x1, eave, z1]];
const roof: readonly Vec3[] = [[roofLeft, roofEave, roofRun], [roofRight, roofEave, roofRun], [roofRight, ridge + 0.1, 0], [roofLeft, ridge + 0.1, 0]];
const bounds = [...ground, ...front, ...side, ...roof].map(project);
const minX = Math.min(...bounds.map(([x]) => x)) - 18;
const minY = Math.min(...bounds.map(([, y]) => y)) - 18;
const maxX = Math.max(...bounds.map(([x]) => x)) + 18;
const maxY = Math.max(...bounds.map(([, y]) => y)) + 18;
const VIEW_BOX = `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`;

const VISIBLE_OPENINGS = absoluteOpenings().filter((opening) => opening.wall.name === "front" || opening.wall.name === "right");
const SIDING_ROWS = Array.from({ length: Math.floor((eave - sill) / 0.4) }, (_, index) => sill + (index + 1) * 0.4);

function onFace(wall: Wall, along: number, height: number): Vec3 {
  return onWall(wall, along, height, wallThickness / 2);
}

function Opening({ opening }: { readonly opening: PlacedOpening }) {
  const { wall, a, a0, a1, y0, y1, door } = opening;
  const p = (along: number, height: number): Vec3 => onFace(wall, along, height);
  const middle = (y0 + y1) / 2;
  return (
    <g data-specimen-opening={wall.name}>
      <polygon className={styles.glazing} points={points([p(a0, y0), p(a1, y0), p(a1, y1), p(a0, y1)])} />
      {!door && <>
        <polyline className={styles.mullion} points={points([p(a, y0), p(a, y1)])} />
        <polyline className={styles.mullion} points={points([p(a0, middle), p(a1, middle)])} />
      </>}
    </g>
  );
}

/** Static, shaded axonometric drawing using the actual model's dimensions and visible openings.
 * The porch outline follows the simplified envelope geometry. No renderer, image or script load. */
export function OpeningSpecimen() {
  return (
    <svg className={styles.specimen} viewBox={VIEW_BOX} role="img" aria-label="Architectural illustration of the Anatomy house">
      <polygon className={styles.ground} points={points(ground)} />
      <polygon className={styles.foundationSide} points={points([[x1, 0, z1], [x1, 0, z0], [x1, sill, z0], [x1, sill, z1]])} />
      <polygon className={styles.foundationFront} points={points([[x0, 0, z1], [x1, 0, z1], [x1, sill, z1], [x0, sill, z1]])} />
      <polygon className={styles.side} points={points(side)} />
      <polygon className={styles.front} points={points(front)} />
      {SIDING_ROWS.map((height) => (
        <polyline key={height} className={styles.siding} points={points([[x0, height, z1], [x1, height, z1], [x1, height, z0]])} />
      ))}
      {VISIBLE_OPENINGS.map((opening) => <Opening key={`${opening.wall.name}:${String(opening.a)}:${String(opening.y0)}`} opening={opening} />)}
      <polygon className={styles.roof} points={points(roof)} />
      {[0.2, 0.4, 0.6, 0.8].map((ratio) => {
        const y = roofEave + (ridge + 0.1 - roofEave) * ratio;
        const z = roofRun * (1 - ratio);
        return <polyline key={ratio} className={styles.roofLine} points={points([[roofLeft, y, z], [roofRight, y, z]])} />;
      })}
      <polyline className={styles.fascia} points={points([[roofLeft, roofEave, roofRun], [roofRight, roofEave, roofRun], [roofRight, ridge + 0.1, 0], [roofRight, roofEave, -roofRun]])} />
      <polygon className={styles.foundationFront} points={points([[-1.8, 0.2, z1 + 1.7], [1.8, 0.2, z1 + 1.7], [1.8, 0.7, z1 + 1.7], [-1.8, 0.7, z1 + 1.7]])} />
      <polygon className={styles.foundationSide} points={points([[-1.8, 0.7, z1 + 1.7], [1.8, 0.7, z1 + 1.7], [1.8, 0.7, z1], [-1.8, 0.7, z1]])} />
      {[-1.5, 1.5].map((x) => <polyline key={x} className={styles.post} points={points([[x, 0.7, z1 + 1.55], [x, 2.95, z1 + 1.55]])} />)}
      <polygon className={styles.roof} points={points([[-1.9, 2.8, z1 + 1.9], [1.9, 2.8, z1 + 1.9], [1.9, 3.3, z1], [-1.9, 3.3, z1]])} />
    </svg>
  );
}
