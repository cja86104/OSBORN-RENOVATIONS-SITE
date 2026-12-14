import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  declarationIsCurrent,
  declarationPathFor,
  extractClassNames,
  findCssModules,
  renderDeclaration,
} from "../../scripts/css-module-types.ts";

const APP_DIR = join(import.meta.dirname, "..", "..", "app");

describe("extractClassNames", () => {
  it("returns the sorted, unique class names and ignores comments and url() contents", () => {
    const css = ".header{}\n.navLink:hover{} /* .ignored */ a{background:url(x.y.png)}\n.header .navLink{}";
    expect(extractClassNames(css)).toEqual(["header", "navLink"]);
  });

  it("ignores class-like text inside quoted strings", () => {
    expect(extractClassNames('.label::before{content:".notAClass"}')).toEqual(["label"]);
  });

  it("rejects class names that are not camelCase identifiers, naming the class", () => {
    expect(() => extractClassNames(".nav-link{}")).toThrow("nav-link");
  });

  it("does not treat decimal numbers as classes", () => {
    expect(extractClassNames(".box{line-height:1.5;margin:.5rem}")).toEqual(["box"]);
  });
});

describe("renderDeclaration", () => {
  it("renders an exact, readonly default-export type", () => {
    expect(renderDeclaration(["a", "b"])).toBe(
      "declare const styles: {\n  readonly a: string;\n  readonly b: string;\n};\nexport default styles;\n",
    );
  });
});

describe("declarationIsCurrent", () => {
  it("treats a Windows (CRLF) checkout of an up-to-date declaration as current", () => {
    const expected = renderDeclaration(["bar", "header"]);
    expect(declarationIsCurrent(expected.replaceAll("\n", "\r\n"), expected)).toBe(true);
  });

  it("reports a missing or different declaration as out of date", () => {
    const expected = renderDeclaration(["bar"]);
    expect(declarationIsCurrent(null, expected)).toBe(false);
    expect(declarationIsCurrent(renderDeclaration(["menu"]), expected)).toBe(false);
  });
});

describe("declarationPathFor", () => {
  it("names the declaration so TypeScript pairs it with the stylesheet", () => {
    expect(declarationPathFor("/x/Header.module.css")).toBe("/x/Header.module.d.css.ts");
  });
});

describe("CSS module declarations in app/", () => {
  it("are present and match their stylesheets exactly", async () => {
    for (const cssPath of await findCssModules(APP_DIR)) {
      const css = await readFile(cssPath, "utf8");
      const declaration = await readFile(declarationPathFor(cssPath), "utf8");
      expect(declarationIsCurrent(declaration, renderDeclaration(extractClassNames(css))), cssPath).toBe(true);
    }
  });
});
