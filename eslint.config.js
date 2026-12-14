import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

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
    // Phase 1 has no environment variables; browser code must never read them directly.
    files: ["app/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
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
      ],
    },
  },
);
