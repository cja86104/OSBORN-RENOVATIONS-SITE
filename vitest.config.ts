import { loadEnv } from "vite";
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
      {
        // `npm run test:db`: the TEST Supabase project only. Loads just the TEST_SUPABASE_ variables
        // from .env.local (git-ignored); never part of `npm run verify`.
        test: {
          name: "db",
          include: ["tests/db/**/*.test.ts"],
          environment: "node",
          env: loadEnv("test", process.cwd(), "TEST_SUPABASE_"),
          testTimeout: 30_000,
        },
      },
    ],
  },
});
