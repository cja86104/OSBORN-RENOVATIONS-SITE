import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

// Hard rule (CLAUDE.md): no type assertions of any kind, including `as const`, anywhere.
const NO_TYPE_ASSERTIONS = [
  {
    selector: "TSAsExpression",
    message: "Type assertions (including `as const`) are not allowed. Type the value instead.",
  },
  {
    selector: "TSTypeAssertion",
    message: "Type assertions are not allowed. Type the value instead.",
  },
];

// Browser code must never read environment variables.
const BROWSER_ENV_BAN = [
  {
    selector: "MemberExpression[object.type='MetaProperty'][property.name='env']",
    message: "import.meta.env is not allowed in app code until an approved, validated config module exists.",
  },
  {
    selector: "MemberExpression[object.name='process'][property.name='env']",
    message: "process.env must never reach browser code.",
  },
  {
    selector: "MemberExpression[object.name='process'][property.value='env']",
    message: "process.env must never reach browser code.",
  },
  {
    selector: "MemberExpression[object.property.name='process'][property.name='env']",
    message: "process.env must never reach browser code.",
  },
  {
    selector: "VariableDeclarator[init.name='process']",
    message: "Destructuring process must never happen in browser code.",
  },
  {
    selector: "VariableDeclarator[init.type='MetaProperty']",
    message: "Destructuring import.meta (and its env) is not allowed in app code.",
  },
];

// Browser code must never import server code (it holds the secret-key clients).
const SERVER_IMPORT_BAN = [
  {
    selector: "ImportDeclaration[source.value=/(^|\\/)server\\//]",
    message: "Browser code must never import server code.",
  },
];

// Vercel compiles each server file to JavaScript and keeps import paths as written, so server code
// (and the app/intake files it shares) imports with `.js` endings, never `.ts`.
const TS_IMPORT_BAN = [
  {
    selector: "ImportDeclaration[source.value=/^\\..*\\.tsx?$/]",
    message: "Server code imports with `.js` endings: Vercel cannot load a `.ts` import at run time.",
  },
  {
    selector: "ExportAllDeclaration[source.value=/^\\..*\\.tsx?$/], ExportNamedDeclaration[source.value=/^\\..*\\.tsx?$/]",
    message: "Server code imports with `.js` endings: Vercel cannot load a `.ts` import at run time.",
  },
  {
    selector: "ImportExpression[source.value=/^\\..*\\.tsx?$/]",
    message: "Server code imports with `.js` endings: Vercel cannot load a `.ts` import at run time.",
  },
];

export default defineConfig(
  globalIgnores(["build/", "build-review/", ".react-router/", "node_modules/", "test-results/", "playwright-report/", ".superpowers/"]),
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  reactHooks.configs.flat.recommended,
  {
    rules: { "no-restricted-syntax": ["error", ...NO_TYPE_ASSERTIONS] },
  },
  {
    // Browser code never reads environment variables and never imports server code.
    // Each block repeats the assertion ban: a later block replaces the rule for its files.
    files: ["app/**/*.{ts,tsx}"],
    rules: { "no-restricted-syntax": ["error", ...NO_TYPE_ASSERTIONS, ...BROWSER_ENV_BAN, ...SERVER_IMPORT_BAN] },
  },
  {
    // Shared with the server functions, so loaded by Vercel too.
    files: ["app/intake/**/*.ts"],
    rules: {
      "no-restricted-syntax": ["error", ...NO_TYPE_ASSERTIONS, ...BROWSER_ENV_BAN, ...SERVER_IMPORT_BAN, ...TS_IMPORT_BAN],
    },
  },
  {
    files: ["api/**/*.ts", "server/**/*.ts"],
    rules: { "no-restricted-syntax": ["error", ...NO_TYPE_ASSERTIONS, ...TS_IMPORT_BAN] },
  },
);
