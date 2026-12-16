// Wires the request handlers to the real Supabase project from Vercel's environment variables.
// Imports end in `.js` (see types.ts).
import { randomInt } from "node:crypto";
import type { IntakeDeps } from "./accept.js";
import { readIntakeConfig } from "./config.js";
import { supabaseIntake } from "./supabase.js";

const RANDOM_RANGE = 2 ** 30;

/** A number in [0, 1) from Node's cryptographic source. */
export function secureRandom(): number {
  return randomInt(0, RANDOM_RANGE) / RANDOM_RANGE;
}

/** `null` when the deployment is missing a setting: the handlers then answer 503 and save nothing. */
export function liveIntake(env: Readonly<Record<string, string | undefined>>): IntakeDeps | null {
  const config = readIntakeConfig(env);
  if (config === null) {
    return null;
  }
  return {
    config,
    ...supabaseIntake(config.supabaseUrl, config.supabaseSecretKey),
    now: () => Date.now(),
    random: secureRandom,
  };
}
