import { readFile, readdir } from "node:fs/promises";
import { basename, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { SERVICE_DIVISIONS } from "../../app/content/service-divisions.ts";

const APP_DIR = join(import.meta.dirname, "..", "..", "app");
const STYLES_DIR = join(APP_DIR, "styles");

const PALETTE = new Map<string, string>([
  ["graphite", "#242526"],
  ["granite", "#393a39"],
  ["steel", "#565857"],
  ["osborn-grey", "#828480"],
  ["pewter", "#b4b6b2"],
  ["concrete", "#d6d5d0"],
  ["chalk", "#f0efeb"],
]);
const MATERIALS = ["graphite", "granite", "steel", "concrete", "paper"];
/** The 3D house's trade colours (Phase 4): swatches beside their names in the Systems stage. */
const TRADES = ["trade-hot", "trade-cold", "trade-power", "trade-air"];
/** The home page's blueprint sheets (Chris, 2026-12-24): paper and line. */
const BLUEPRINT = ["blueprint-paper", "blueprint-line"];
const HEX_COLOUR = /#[0-9a-f]{3,8}\b/gi;

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface TextureReading {
  file: string;
  lightest: string;
  darkest: string;
}

function readStyles(name: string): Promise<string> {
  return readFile(join(STYLES_DIR, name), "utf8");
}

function hexToRgb(hex: string): Rgb {
  const v = hex.replace("#", "");
  return {
    r: Number.parseInt(v.slice(0, 2), 16),
    g: Number.parseInt(v.slice(2, 4), 16),
    b: Number.parseInt(v.slice(4, 6), 16),
  };
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance({ r, g, b }: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
}

/** Colour of `top` at `amount` (0–1) laid over `base`. */
function mix(top: Rgb, amount: number, base: Rgb): Rgb {
  const m = (t: number, b: number): number => Math.round(t * amount + b * (1 - amount));
  return { r: m(top.r, base.r), g: m(top.g, base.g), b: m(top.b, base.b) };
}

/** All declarations of every `.material-<name>` block in materials.css, later blocks overriding earlier ones. */
function materialDeclarations(css: string, name: string): Map<string, string> {
  const declarations = new Map<string, string>();
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const block of withoutComments.matchAll(new RegExp(String.raw`\.material-${name}\s*\{([^}]*)\}`, "g"))) {
    for (const declaration of (block[1] ?? "").split(";")) {
      const colon = declaration.indexOf(":");
      if (colon > 0) {
        declarations.set(declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim());
      }
    }
  }
  return declarations;
}

/** "var(--color-chalk)" → the chalk palette colour. */
function paletteColour(value: string | undefined): Rgb {
  const token = /^var\(--color-([a-z-]+)\)$/.exec(value ?? "")?.[1];
  const hex = token === undefined ? undefined : PALETTE.get(token);
  if (hex === undefined) {
    throw new Error(`Expected a palette token reference, got "${value ?? "(missing)"}"`);
  }
  return hexToRgb(hex);
}

async function textureReadings(): Promise<TextureReading[]> {
  const parsed: unknown = JSON.parse(await readStyles(join("textures", "manifest.json")));
  if (!Array.isArray(parsed)) {
    throw new Error("manifest.json must be an array");
  }
  const entries: unknown[] = parsed;
  const readings = entries.filter(isTextureReading);
  if (readings.length !== entries.length) {
    throw new Error("manifest.json has an entry without file, lightest and darkest");
  }
  return readings;
}

function isTextureReading(value: unknown): value is TextureReading {
  return (
    typeof value === "object" && value !== null &&
    "file" in value && typeof value.file === "string" &&
    "lightest" in value && typeof value.lightest === "string" &&
    "darkest" in value && typeof value.darkest === "string"
  );
}

/** Every background a material's text can sit on: its flat colour, plus the extremes of its texture with any overlay. */
async function worstCaseBackgrounds(declarations: Map<string, string>): Promise<Rgb[]> {
  const backgrounds = [paletteColour(declarations.get("background-color"))];
  const image = declarations.get("background-image") ?? "";
  const texture = /textures\/(granite|concrete)-/.exec(image)?.[1];
  if (texture === undefined) {
    return backgrounds;
  }
  const overlay = declarations.get("--surface-overlay");
  const amount = Number.parseFloat(declarations.get("--surface-overlay-amount") ?? "0") / 100;
  for (const reading of await textureReadings()) {
    if (!reading.file.startsWith(`${texture}-`)) {
      continue;
    }
    for (const extreme of [reading.lightest, reading.darkest]) {
      const pixel = hexToRgb(extreme);
      backgrounds.push(overlay === undefined ? pixel : mix(paletteColour(overlay), amount, pixel));
    }
  }
  return backgrounds;
}

async function cssFilesUnder(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries.filter((e) => e.isFile() && e.name.endsWith(".css")).map((e) => join(e.parentPath, e.name));
}

describe("design tokens", () => {
  it("defines exactly the seven Osborn Grey palette colours", async () => {
    const tokens = await readStyles("tokens.css");
    const defined = new Map(
      [...tokens.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1] ?? "", (m[2] ?? "").toLowerCase()]),
    );
    expect(defined).toEqual(PALETTE);
    expect(tokens.match(HEX_COLOUR)?.length).toBe(PALETTE.size + TRADES.length + BLUEPRINT.length + SERVICE_DIVISIONS.length + 1);
  });

  it("defines the four trade colours of the 3D house, each clear against every part of granite", async () => {
    const tokens = await readStyles("tokens.css");
    const backgrounds = await worstCaseBackgrounds(materialDeclarations(await readStyles("materials.css"), "granite"));
    for (const trade of TRADES) {
      const hex = new RegExp(String.raw`--${trade}:\s*(#[0-9a-f]{6})\s*;`, "i").exec(tokens)?.[1];
      expect(hex, trade).toBeDefined();
      for (const background of backgrounds) {
        expect(contrast(hexToRgb(hex ?? "#000000"), background), trade).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("defines blueprint paper and line, readable on each other and used only by the explorer's drawings", async () => {
    const tokens = await readStyles("tokens.css");
    const [paper, line] = BLUEPRINT.map((name) => new RegExp(String.raw`--${name}:\s*(#[0-9a-f]{6})\s*;`, "i").exec(tokens)?.[1]);
    if (paper === undefined || line === undefined) throw new Error("blueprint tokens missing");
    const sheet = hexToRgb(paper);
    expect(contrast(hexToRgb(line), sheet)).toBeGreaterThanOrEqual(4.5);
    // Lettering can cross a grid line: 18% line over the paper.
    expect(contrast(hexToRgb(line), mix(hexToRgb(line), 0.18, sheet))).toBeGreaterThanOrEqual(4.5);
    for (const file of await cssFilesUnder(APP_DIR)) {
      if (file === join(STYLES_DIR, "tokens.css") || file.endsWith("ServiceExplorer.module.css")) continue;
      expect((await readFile(file, "utf8")).includes("--blueprint-"), relative(APP_DIR, file)).toBe(false);
    }
  });

  it("defines new lumber, readable on every part of granite and graphite and used only where approved", async () => {
    const hex = /--new-lumber:\s*(#[0-9a-f]{6})\s*;/i.exec(await readStyles("tokens.css"))?.[1];
    if (hex === undefined) throw new Error("--new-lumber missing");
    for (const material of ["granite", "graphite"]) {
      for (const background of await worstCaseBackgrounds(materialDeclarations(await readStyles("materials.css"), material))) {
        expect(contrast(hexToRgb(hex), background), material).toBeGreaterThanOrEqual(4.5);
      }
    }
    const users: string[] = [];
    for (const file of await cssFilesUnder(APP_DIR)) {
      if ((await readFile(file, "utf8")).includes("var(--new-lumber)")) users.push(basename(file));
    }
    expect(users.sort()).toEqual(["AnatomySection.module.css", "NavItemLink.module.css", "home.module.css"]);
  });

  it("gives every service division its own colour, readable wherever the Services page uses it", async () => {
    const tokens = await readStyles("tokens.css");
    const divisions = await readStyles("divisions.css");
    const tint = Number(/--division-tint:\s*color-mix\(in srgb, var\(--division-color\) (\d+)%, white\)/.exec(divisions)?.[1]);
    const edge = Number(/--division-edge:\s*color-mix\(in srgb, var\(--division-color\) (\d+)%, var\(--color-chalk\)\)/.exec(divisions)?.[1]);
    const shade = Number(/--division-shade:\s*color-mix\(in srgb, var\(--division-color\) (\d+)%, var\(--color-graphite\)\)/.exec(divisions)?.[1]);
    const [chalk, graphite, granite] = ["chalk", "graphite", "granite"].map((name) => paletteColour(`var(--color-${name})`));
    if (chalk === undefined || graphite === undefined || granite === undefined) throw new Error("palette colour missing");
    const opening = await worstCaseBackgrounds(materialDeclarations(await readStyles("materials.css"), "granite"));
    const colours = new Set<string>();
    for (const { id } of SERVICE_DIVISIONS) {
      const hex = new RegExp(String.raw`--division-${id}:\s*(#[0-9a-f]{6})\s*;`, "i").exec(tokens)?.[1];
      if (hex === undefined) throw new Error(`--division-${id} missing`);
      colours.add(hex.toLowerCase());
      expect(divisions).toMatch(new RegExp(String.raw`\[data-division="${id}"\]\s*\{\s*--division-color: var\(--division-${id}\);`));
      const colour = hexToRgb(hex);
      const sheet = mix(colour, tint / 100, { r: 255, g: 255, b: 255 });
      expect(contrast(chalk, colour), `${id} lettering on its band`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(chalk, mix(colour, shade / 100, graphite)), `${id} lettering on a hovered plate`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(colour, sheet), `${id} service names on its sheet`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(graphite, sheet), `${id} text on its sheet`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(granite, sheet), `${id} muted text on its sheet`).toBeGreaterThanOrEqual(4.5);
      for (const background of opening) {
        expect(contrast(mix(colour, edge / 100, chalk), background), `${id} plate edge on granite`).toBeGreaterThanOrEqual(3);
      }
    }
    expect(colours.size).toBe(SERVICE_DIVISIONS.length);
  });

  it("keeps raw hex colours out of every stylesheet except tokens.css", async () => {
    for (const file of await cssFilesUnder(APP_DIR)) {
      if (file === join(STYLES_DIR, "tokens.css")) {
        continue;
      }
      const css = (await readFile(file, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css.match(HEX_COLOUR), relative(APP_DIR, file)).toBeNull();
    }
  });
});

describe("materials", () => {
  it("defines the five material surfaces", async () => {
    const css = await readStyles("materials.css");
    for (const name of MATERIALS) {
      expect(css, name).toMatch(new RegExp(String.raw`\.material-${name}\s*\{`));
    }
  });

  for (const name of MATERIALS) {
    it(`${name}: text, muted text and focus ring stay readable on every part of the surface`, async () => {
      const declarations = materialDeclarations(await readStyles("materials.css"), name);
      const backgrounds = await worstCaseBackgrounds(declarations);
      const text = paletteColour(declarations.get("--on-surface"));
      const muted = paletteColour(declarations.get("--on-surface-muted"));
      const focus = paletteColour(declarations.get("--surface-focus"));
      const control = paletteColour(declarations.get("--surface-control"));
      for (const background of backgrounds) {
        expect(contrast(text, background), `${name} text`).toBeGreaterThanOrEqual(4.5);
        expect(contrast(muted, background), `${name} muted text`).toBeGreaterThanOrEqual(4.5);
        expect(contrast(focus, background), `${name} focus ring`).toBeGreaterThanOrEqual(3);
        expect(contrast(control, background), `${name} control border`).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it("components take colours from their surface, never straight from the palette", async () => {
    // ButtonLink is the one exception: its tone prop picks a fixed chalk or graphite button (spec §3.6).
    const modules = (await cssFilesUnder(join(APP_DIR, "components"))).filter(
      (file) => file.endsWith(".module.css") && !file.endsWith("ButtonLink.module.css"),
    );
    expect(modules.length).toBeGreaterThan(0);
    for (const file of modules) {
      const css = (await readFile(file, "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
      expect(css.includes("var(--color-"), relative(APP_DIR, file)).toBe(false);
    }
  });

  it("graphite explorer recesses and raised steel keep foreground, control and focus readable", async () => {
    const surface = materialDeclarations(await readStyles("materials.css"), "graphite");
    const foreground = paletteColour(surface.get("--on-surface"));
    // Gallery thumbnail captions are muted text on a recess.
    const muted = paletteColour(surface.get("--on-surface-muted"));
    expect(contrast(muted, paletteColour(surface.get("--surface-recess"))), "muted text on --surface-recess").toBeGreaterThanOrEqual(4.5);
    const border = paletteColour(surface.get("--surface-control"));
    const focus = paletteColour(surface.get("--surface-focus"));
    for (const token of ["--surface-recess", "--surface-raised"]) {
      const background = paletteColour(surface.get(token));
      expect(contrast(foreground, background), token).toBeGreaterThanOrEqual(4.5);
      expect(contrast(border, background), token).toBeGreaterThanOrEqual(3);
      expect(contrast(focus, background), token).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("skip link", () => {
  it("draws its focus ring inside its own chalk box, where graphite is clearly visible", async () => {
    const css = (await readStyles("global.css")).replace(/\/\*[\s\S]*?\*\//g, "");
    const rule = /\.skip-link:focus-visible\s*\{([^}]*)\}/.exec(css)?.[1] ?? "";
    expect(rule).toContain("outline-color: var(--color-graphite)");
    expect(rule).toMatch(/outline-offset:\s*calc\(-/);
  });
});

describe("typography", () => {
  it("self-hosts only the two approved font files", async () => {
    const imports = [...(await readStyles("typography.css")).matchAll(/@import\s+"([^"]+)"/g)].map((m) => m[1]);
    expect(imports).toEqual(["@fontsource/antonio/latin-700.css", "@fontsource-variable/hanken-grotesk/index.css"]);
  });
});
