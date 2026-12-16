/** The server's settings, from Vercel environment variables. Never sent to the browser. */
export interface IntakeConfig {
  readonly supabaseUrl: string;
  readonly supabaseSecretKey: string;
  readonly resendApiKey: string;
  /** Where requests are emailed: John in production, Chris on previews. */
  readonly emailTo: string;
  readonly emailFrom: string;
  /** Who is told when a request still has not been emailed after 24 hours. */
  readonly alertTo: readonly string[];
  /** Pages allowed to send requests: INTAKE_ALLOWED_ORIGINS plus this deployment's own Vercel addresses. */
  readonly allowedOrigins: readonly string[];
  /** Key for hashing visitors' addresses for rate limits; the addresses themselves are never stored. */
  readonly hashSecret: string;
  /** Vercel sends it with each scheduled run. */
  readonly cronSecret: string;
}

type Env = Readonly<Record<string, string | undefined>>;

function value(env: Env, name: string): string {
  return (env[name] ?? "").trim();
}

function list(text: string): string[] {
  return text
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item !== "");
}

/** `null` unless every required setting is present, so a half-configured server accepts nothing. */
export function readIntakeConfig(env: Env): IntakeConfig | null {
  const supabaseUrl = value(env, "SUPABASE_URL");
  const supabaseSecretKey = value(env, "SUPABASE_SECRET_KEY");
  const resendApiKey = value(env, "RESEND_API_KEY");
  const emailTo = value(env, "INTAKE_EMAIL_TO");
  const emailFrom = value(env, "INTAKE_EMAIL_FROM");
  const alertTo = list(value(env, "INTAKE_ALERT_TO"));
  const hashSecret = value(env, "INTAKE_HASH_SECRET");
  const cronSecret = value(env, "CRON_SECRET");
  const required = [supabaseUrl, supabaseSecretKey, resendApiKey, emailTo, emailFrom, hashSecret, cronSecret];
  if (required.includes("") || alertTo.length === 0) {
    return null;
  }
  const vercelHosts = ["VERCEL_URL", "VERCEL_BRANCH_URL", "VERCEL_PROJECT_PRODUCTION_URL"]
    .map((name) => value(env, name))
    .filter((host) => host !== "")
    .map((host) => `https://${host}`);
  return {
    supabaseUrl,
    supabaseSecretKey,
    resendApiKey,
    emailTo,
    emailFrom,
    alertTo,
    allowedOrigins: [...list(value(env, "INTAKE_ALLOWED_ORIGINS")), ...vercelHosts],
    hashSecret,
    cronSecret,
  };
}
