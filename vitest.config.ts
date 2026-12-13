import { defineConfig } from "vitest/config";

// Kept separate from vite.config.ts so the React Router plugin does not run under Vitest.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "unit",
          include: ["tests/unit/**/*.test.{ts,tsx}"],
          environment: "node",
        },
      },
      {
        test: {
          name: "build-output",
          include: ["tests/build-output/**/*.test.ts"],
          environment: "node",
        },
      },
    ],
  },
});
