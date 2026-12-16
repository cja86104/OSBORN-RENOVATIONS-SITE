/**
 * Colours of the 3D house (Phase 4). The model is in full colour against the grey site; these are
 * model materials, not CSS, so they live here and not in tokens.css. The four trade colours match
 * the page's swatches (--trade-hot, --trade-cold, --trade-power, --trade-air in tokens.css).
 */
export type MaterialKey =
  | "gravel" | "concrete" | "rebar" | "flag"
  | "treated" | "timber" | "osb"
  | "siding" | "trim" | "roof" | "roofdeck" | "frame" | "door" | "glass"
  | "pexRed" | "pexBlue" | "pvc" | "wireY" | "wireO" | "ebox" | "panel" | "duct" | "furnace" | "heater"
  | "oak" | "drywall" | "sage" | "cab" | "quartz" | "walnut" | "porcelain" | "sofa" | "rug" | "teal" | "steelApp" | "tile"
  | "asphalt" | "paver" | "shrub" | "bloom" | "leaf" | "autumn" | "bark" | "lamp";

export interface MaterialSpec {
  readonly color: number;
  readonly roughness: number;
  readonly metalness: number;
  /** Glow colour; its strength is set by the timeline (dusk, systems). */
  readonly emissive?: number;
  readonly transparent?: boolean;
  readonly opacity?: number;
}

const matte = (color: number, roughness = 0.85, metalness = 0): MaterialSpec => ({ color, roughness, metalness });

export const PALETTE: Readonly<Record<MaterialKey, MaterialSpec>> = {
  gravel: matte(0x7d7a74, 1),
  concrete: matte(0x9a9a93, 0.95),
  rebar: matte(0xa24a1f, 0.55, 0.1),
  flag: matte(0xff5a1f, 0.6),
  treated: matte(0x8f9b67, 0.85),
  timber: matte(0xc98f4c, 0.78),
  osb: matte(0xa9773c, 0.9),
  siding: matte(0x94502d, 0.62),
  trim: matte(0xf3f0e9, 0.6),
  roof: matte(0x35383c, 0.75),
  roofdeck: matte(0x4a4036, 0.9),
  frame: matte(0x1b1c1e, 0.4, 0.1),
  door: matte(0xa1301f, 0.45),
  glass: { color: 0x8fb0c4, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.5, emissive: 0xffaa55 },
  pexRed: { ...matte(0xff6655, 0.4), emissive: 0xff6655, transparent: true },
  pexBlue: { ...matte(0x5c9dff, 0.4), emissive: 0x5c9dff, transparent: true },
  pvc: { ...matte(0xf4f4f0, 0.5), emissive: 0xf4f4f0, transparent: true },
  wireY: { ...matte(0xf4c22b, 0.45), emissive: 0xf4c22b, transparent: true },
  wireO: { ...matte(0xf07a1c, 0.45), emissive: 0xf07a1c, transparent: true },
  ebox: { ...matte(0x2a6fdb, 0.5), emissive: 0x2a6fdb, transparent: true },
  panel: { ...matte(0x8b9095, 0.4, 0.2), emissive: 0x8b9095, transparent: true },
  duct: { ...matte(0xc9ced2, 0.35, 0.25), emissive: 0xc9ced2, transparent: true },
  furnace: { ...matte(0x9aa0a6, 0.5, 0.15), emissive: 0x9aa0a6, transparent: true },
  heater: { ...matte(0xeeeeea, 0.4), emissive: 0xeeeeea, transparent: true },
  oak: matte(0xc68c52, 0.55),
  drywall: matte(0xf0ebe2, 0.95),
  sage: matte(0x89a48b, 0.92),
  cab: matte(0x203852, 0.5),
  quartz: matte(0xf7f6f2, 0.25),
  walnut: matte(0x6e462a, 0.6),
  porcelain: matte(0xffffff, 0.15),
  sofa: matte(0xb8542c, 0.95),
  rug: matte(0xd9ccb4, 1),
  teal: matte(0x2f7c7a, 0.9),
  steelApp: matte(0xc7cacd, 0.35, 0.25),
  tile: matte(0xdedad2, 0.4),
  asphalt: matte(0x2b2c2e, 0.95),
  paver: matte(0xbcb4a6, 0.9),
  shrub: matte(0x3f6e34, 0.95),
  bloom: matte(0xc4628f, 0.9),
  leaf: matte(0x45733a, 0.95),
  autumn: matte(0xcc7426, 0.95),
  bark: matte(0x5a3f2b, 1),
  lamp: { color: 0x2a2a2a, roughness: 0.4, metalness: 0, emissive: 0xffb466 },
};

/** Scene colours outside the house's materials: sky and sun (day to dusk), the Systems cutaway greys, ground and lights. */
export const SKY_DAY = 0xe4e9ef;
export const SKY_DUSK = 0x7a88ad;
/** The hemisphere light's colour from below (warm earth). */
export const SKY_GROUND = 0x4c443a;
export const SUN_DAY = 0xfff0da;
export const SUN_DUSK = 0xff9a52;
/** Frame and deck during the Systems cutaway, so the trade colours stand out. */
export const GREY_FRAME = 0x77797a;
export const GREY_DECK = 0x5e605f;
/** The chalk blueprint outline (the site's chalk). */
export const BLUEPRINT_CHALK = 0xf0efeb;
export const GROUND = 0x5e554b;
export const LAWN = 0x5c8a3a;
/** Porch and window lights at dusk. */
export const WARM_LIGHT = 0xffa857;
