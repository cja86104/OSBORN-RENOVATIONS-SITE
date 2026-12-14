import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Generates an exact type declaration for every CSS Module in app/, so that under
 * strict TypeScript (noUncheckedIndexedAccess) each class lookup is a plain string
 * and a misspelled class fails typecheck. Requires "allowArbitraryExtensions".
 *
 *   node scripts/css-module-types.ts           write/refresh all declarations
 *   node scripts/css-module-types.ts --check   exit 1 if any is missing or stale
 */

const CAMEL_CASE_CLASS = /^[a-z][A-Za-z0-9]*$/;
const APP_DIR = join(import.meta.dirname, "..", "app");

/** Replaces comments, quoted strings and url(...) contents, which can hold class-like text. */
function withoutNonSelectorText(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/url\([^)]*\)/gi, "url()");
}

/** Sorted, unique class names used in the stylesheet's selectors. */
export function extractClassNames(css: string): string[] {
  const names = new Set<string>();
  const cleaned = withoutNonSelectorText(css);
  // Each rule's prelude is the text since the previous "{", "}" or ";" up to its "{".
  for (const prelude of cleaned.matchAll(/([^{};]*)\{/g)) {
    const selector = prelude[1] ?? "";
    if (selector.trimStart().startsWith("@")) {
      continue;
    }
    for (const match of selector.matchAll(/\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)/g)) {
      const name = match[1] ?? "";
      if (!CAMEL_CASE_CLASS.test(name)) {
        throw new Error(`CSS Module class "${name}" must be a camelCase identifier (for example "navLink").`);
      }
      names.add(name);
    }
  }
  return [...names].sort();
}

export function renderDeclaration(classNames: readonly string[]): string {
  const members = classNames.map((name) => `  readonly ${name}: string;\n`).join("");
  return `declare const styles: {\n${members}};\nexport default styles;\n`;
}

/** "Header.module.css" is typed by "Header.module.d.css.ts". */
export function declarationPathFor(cssPath: string): string {
  return cssPath.replace(/\.css$/, ".d.css.ts");
}

export async function findCssModules(root: string): Promise<string[]> {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".module.css"))
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();
}

/**
 * True when a declaration on disk matches what the generator would write. Line endings are
 * ignored, so a Windows checkout (Git may convert files to CRLF) is not reported as stale.
 */
export function declarationIsCurrent(current: string | null, expected: string): boolean {
  return current !== null && current.replaceAll("\r\n", "\n") === expected;
}

async function readIfExists(path: string): Promise<string | null> {
  try {
    return await readFile(path, "utf8");
  } catch {
    return null;
  }
}

async function run(check: boolean): Promise<void> {
  const problems: string[] = [];
  for (const cssPath of await findCssModules(APP_DIR)) {
    const expected = renderDeclaration(extractClassNames(await readFile(cssPath, "utf8")));
    const declarationPath = declarationPathFor(cssPath);
    const current = await readIfExists(declarationPath);
    if (declarationIsCurrent(current, expected)) {
      continue;
    }
    const label = relative(join(APP_DIR, ".."), declarationPath);
    if (check) {
      problems.push(`${current === null ? "missing" : "stale"}: ${label}`);
    } else {
      await writeFile(declarationPath, expected);
      console.log(`wrote ${label}`);
    }
  }
  if (problems.length > 0) {
    console.error(`CSS Module declarations are out of date. Run "npm run css-types".\n${problems.join("\n")}`);
    process.exitCode = 1;
  }
}

const invokedPath = process.argv[1];
if (invokedPath !== undefined && import.meta.url === pathToFileURL(invokedPath).href) {
  await run(process.argv.includes("--check"));
}
