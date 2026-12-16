import { HOUSE } from "../../anatomy/house/dimensions.ts";
import type { ServiceAreaId } from "../../content/service-explorer.ts";
import { planGeometry } from "./plan-geometry.ts";
import styles from "./ServiceExplorer.module.css";

const WIDTH = HOUSE.x1 - HOUSE.x0;
const DEPTH = HOUSE.z1 - HOUSE.z0;
const GROUND = planGeometry(0);
const UPPER = planGeometry(1);

/** Walls and openings come directly from the live model; interior marks are schematic projections of
 * the framing, finishes and systems in that same model. This is not a surveyed or engineering plan. */
function FloorOutline({ upper = false }: { readonly upper?: boolean }) {
  const geometry = upper ? UPPER : GROUND;
  return (
    <>
      {geometry.walls.map(({ start, end }) => (
        <line key={`${start.join(",")}:${end.join(",")}`} className={styles.wall} x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} />
      ))}
      {geometry.openings.map(({ start, end, door }) => (
        <line key={`${start.join(",")}:${end.join(",")}`} className={door ? styles.door : styles.window} x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]} />
      ))}
      {upper ? (
        <path className={styles.partition} d="M0 -3.86V1.15M0 2.05V3.86M2.6 -3.86V-1.2H3.6M4.4 -1.2H5.86" />
      ) : (
        <path className={styles.partition} d="M-5.86 -.6H-1.2" />
      )}
    </>
  );
}

function Kitchen() {
  return (
    <>
      <rect className={styles.highlight} x={1.15} y={-3.8} width={4.65} height={3.45} />
      <FloorOutline />
      <g className={styles.detail}>
        <rect x={1.175} y={-3.81} width={.85} height={.72} />
        <rect x={2.2} y={-3.81} width={3.6} height={.66} />
        {[2.8, 3.4, 4, 4.6, 5.2].map((x) => <line key={x} x1={x} x2={x} y1={-3.81} y2={-3.15} />)}
        <rect x={2.25} y={-2.15} width={2.7} height={1.1} />
        <rect x={-4.7} y={2.1} width={2.6} height={.9} />
        <rect x={-4.1} y={.75} width={1.3} height={.7} />
        <rect x={-5.2} y={-.1} width={3.6} height={2.6} className={styles.guide} />
        {Array.from({ length: 14 }, (_, index) => <rect key={index} x={-1.04 + index * .25} y={-.15} width={.25} height={1} />)}
        <path d="M-1.9 4V5.65H1.9V4M-1.9 4.55H1.9M-1.9 5.1H1.9" />
      </g>
      <path className={styles.leader} d="M3.6 -1.6L4.5 .2H6.5" />
      <circle className={styles.marker} cx={3.6} cy={-1.6} r={.12} />
      <text className={styles.drawingLabel} x={6.4} y={.65} textAnchor="end">KITCHEN</text>
    </>
  );
}

function Bathroom() {
  return (
    <>
      <rect className={styles.highlight} x={2.6} y={-3.85} width={3.2} height={2.65} />
      <FloorOutline upper />
      <g className={styles.detail}>
        <rect x={4.2} y={-3.775} width={1.6} height={.75} rx={.12} />
        <rect x={4.32} y={-3.655} width={1.36} height={.51} rx={.18} />
        <rect x={2.88} y={-3.85} width={1.04} height={.54} />
        <ellipse cx={3.4} cy={-3.58} rx={.25} ry={.16} />
        <rect x={-3.9} y={-3.77} width={1.8} height={2.15} />
        <rect x={-3.81} y={-3.65} width={.78} height={.36} rx={.08} />
        <rect x={-2.97} y={-3.65} width={.78} height={.36} rx={.08} />
      </g>
      <path className={styles.leader} d="M4.2 -2.55L5.1 .1H6.5" />
      <circle className={styles.marker} cx={4.2} cy={-2.55} r={.12} />
      <text className={styles.drawingLabel} x={6.4} y={.55} textAnchor="end">BATHROOM</text>
    </>
  );
}

function Foundation() {
  return (
    <>
      <rect className={styles.highlight} x={HOUSE.x0} y={HOUSE.z0} width={WIDTH} height={DEPTH} />
      <rect className={styles.wall} x={HOUSE.x0} y={HOUSE.z0} width={WIDTH} height={DEPTH} />
      <rect className={styles.detail} x={HOUSE.x0 + .25} y={HOUSE.z0 + .25} width={WIDTH - .5} height={DEPTH - .5} />
      <g className={styles.guide}>
        {Array.from({ length: 19 }, (_, index) => <line key={index} x1={-5.4 + index * .6} x2={-5.4 + index * .6} y1={-3.6} y2={3.6} />)}
        {Array.from({ length: 12 }, (_, index) => <line key={index} y1={-3.4 + index * .6} y2={-3.4 + index * .6} x1={-5.6} x2={5.6} />)}
      </g>
    </>
  );
}

function Exterior() {
  return (
    <>
      <rect className={styles.envelope} x={HOUSE.x0 - .27} y={-HOUSE.roofRun} width={WIDTH + .54} height={HOUSE.roofRun * 2} />
      <FloorOutline />
      <line className={styles.guide} x1={HOUSE.x0 - .27} x2={HOUSE.x1 + .27} y1={0} y2={0} />
      <path className={styles.highlight} d="M-1.9 4H1.9V6H-1.9Z" />
      <path className={styles.detail} d="M-1.9 4.5H1.9M-1.9 5H1.9M-1.9 5.5H1.9" />
    </>
  );
}

function Structure() {
  return (
    <>
      <rect className={styles.highlight} x={HOUSE.x0} y={HOUSE.z0} width={WIDTH} height={DEPTH} />
      <rect className={styles.wall} x={HOUSE.x0} y={HOUSE.z0} width={WIDTH} height={DEPTH} />
      <g className={styles.partition}>
        {Array.from({ length: 30 }, (_, index) => <line key={index} x1={HOUSE.x0 + .2 + index * .4} x2={HOUSE.x0 + .2 + index * .4} y1={HOUSE.z0 + .1} y2={HOUSE.z1 - .1} />)}
      </g>
      <path className={styles.leader} d="M2.2 1.5L4.2 4.6H6.5" />
      <circle className={styles.marker} cx={2.2} cy={1.5} r={.12} />
      <text className={styles.drawingLabel} x={6.4} y={5.05} textAnchor="end">FLOOR FRAMING</text>
    </>
  );
}

function Systems() {
  return (
    <>
      <FloorOutline />
      <g className={styles.detail}>
        <rect x={-5.225} y={-3.625} width={.65} height={.75} />
        <circle cx={-3.95} cy={-3.35} r={.275} />
        <path className={styles.systemDuct} d="M-4.9 -3.1V-2H4.6M-3 -2V3.1M0 -2V3.1M3 -2V3.1" />
        <path className={styles.systemWater} d="M-3.95 -3.72H5.6M3.3 -3.72V-3.2" />
        <path className={styles.systemWire} d="M-5.8 -1.8V3.75H-.75M.75 3.75H5.8V-3.6M-5.8 3.75V-3.6" />
      </g>
    </>
  );
}

const DRAWINGS = { kitchen: Kitchen, bathroom: Bathroom, basement: Foundation, exterior: Exterior, structure: Structure, systems: Systems };

export function ServicePlan({ area, label }: { readonly area: ServiceAreaId; readonly label: string }) {
  const Drawing = DRAWINGS[area];
  return (
    <svg className={styles.plan} viewBox="-7 -5.5 14 12.5" role="img" aria-label={`${label}, schematic of the architectural model`}>
      <g className={styles.guide}>
        <line x1={HOUSE.x0} x2={HOUSE.x0} y1={-4.35} y2={-5.1} />
        <line x1={HOUSE.x1} x2={HOUSE.x1} y1={-4.35} y2={-5.1} />
        <line x1={HOUSE.x0} x2={HOUSE.x1} y1={-4.85} y2={-4.85} />
        <path d="M-6.15 -4.7l.3 -.3M5.85 -4.7l.3 -.3" />
        <line x1={-6.25} x2={-6.9} y1={HOUSE.z0} y2={HOUSE.z0} />
        <line x1={-6.25} x2={-6.9} y1={HOUSE.z1} y2={HOUSE.z1} />
        <line x1={-6.65} x2={-6.65} y1={HOUSE.z0} y2={HOUSE.z1} />
        <path d="M-6.8 -3.85l.3 -.3M-6.8 4.15l.3 -.3" />
      </g>
      <Drawing />
    </svg>
  );
}
