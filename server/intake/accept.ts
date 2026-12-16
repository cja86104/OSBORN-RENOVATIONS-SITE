// Accepting estimate requests: the two server functions' logic, kept apart from Supabase and
// Vercel so it can be tested with in-memory stores. Imports end in `.js` (see types.ts).
import { createHmac } from "node:crypto";
import { newReference } from "../../app/intake/reference.js";
import {
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  PRIVACY_NOTICE_VERSION,
  type RequestFields,
  isDowntownHarrisburg,
  validateRequest,
} from "../../app/intake/request.js";
import { SERVICE_SLUGS } from "../../app/intake/services.js";
import type { IntakeConfig } from "./config.js";
import type { IntakeStore, PhotoRecord, PhotoStore } from "./types.js";

export interface IntakeDeps {
  readonly config: IntakeConfig;
  readonly store: IntakeStore;
  readonly photos: PhotoStore;
  /** Milliseconds since 1970. */
  readonly now: () => number;
  /** A number in [0, 1), from a cryptographic source in production. */
  readonly random: () => number;
}

export const MAX_BODY_BYTES = 64 * 1024;
/** A form sent sooner than this after the page loaded is treated as automated. */
const MIN_FILL_MS = 3000;
const TEN_MINUTES = 10 * 60_000;
const ONE_DAY = 24 * 60 * 60_000;
const LIMIT_PER_TEN_MINUTES = 5;
const LIMIT_PER_DAY = 20;
const REFERENCE_TRIES = 3;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const JPEG_START = [0xff, 0xd8, 0xff];
const FIELD_NAMES: readonly (keyof RequestFields)[] = [
  "name",
  "phone",
  "email",
  "location",
  "service",
  "description",
  "timeline",
  "budget",
];

/** Thrown inside a handler for a request the browser should never send; answered 400 or 413. */
class BadRequest extends Error {
  constructor(readonly status: 400 | 413) {
    super(status === 413 ? "too-large" : "bad-request");
  }
}

function reply(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

const UNAVAILABLE = (): Response => reply(503, { error: "unavailable" });

function allowedOrigin(request: Request, config: IntakeConfig): boolean {
  const origin = request.headers.get("origin");
  return origin !== null && config.allowedOrigins.includes(origin);
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) {
    throw new BadRequest(413);
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) {
    throw new BadRequest(413);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new BadRequest(400);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new BadRequest(400);
  }
  return Object.fromEntries(Object.entries(parsed));
}

function operationIdOf(body: Record<string, unknown>): string {
  const id = body.operationId;
  if (typeof id !== "string" || !UUID.test(id)) {
    throw new BadRequest(400);
  }
  return id;
}

function integerOf(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new BadRequest(400);
  }
  return value;
}

function fieldsOf(value: unknown): RequestFields {
  if (typeof value !== "object" || value === null) {
    throw new BadRequest(400);
  }
  const entries = Object.fromEntries(Object.entries(value));
  const read = (name: keyof RequestFields): string => {
    const field: unknown = entries[name] ?? "";
    if (typeof field !== "string") {
      throw new BadRequest(400);
    }
    return field;
  };
  const [name, phone, email, location, service, description, timeline, budget] = FIELD_NAMES.map(read);
  return {
    name: name ?? "",
    phone: phone ?? "",
    email: email ?? "",
    location: location ?? "",
    service: service ?? "",
    description: description ?? "",
    timeline: timeline ?? "",
    budget: budget ?? "",
  };
}

/** The visitor's address as Vercel reports it; only ever stored as a keyed hash. */
function visitorAddress(request: Request): string {
  const real = request.headers.get("x-real-ip");
  if (real !== null && real.trim() !== "") {
    return real.trim();
  }
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

/** True when this address has used up its attempts of this kind; otherwise records one. */
async function rateLimited(request: Request, deps: IntakeDeps, kind: "uploads" | "requests"): Promise<boolean> {
  const ipHash = createHmac("sha256", deps.config.hashSecret).update(`${kind}:${visitorAddress(request)}`).digest("hex");
  const now = deps.now();
  const [lastTen, lastDay] = await Promise.all([
    deps.store.recentAttempts(ipHash, now - TEN_MINUTES),
    deps.store.recentAttempts(ipHash, now - ONE_DAY),
  ]);
  if (lastTen >= LIMIT_PER_TEN_MINUTES || lastDay >= LIMIT_PER_DAY) {
    return true;
  }
  await deps.store.recordAttempt(ipHash);
  return false;
}

/** Where the photo in `position` of an operation is uploaded; the server never takes a path from the browser. */
export function photoPath(operationId: string, position: number): string {
  return `pending/${operationId}/${String(position)}.jpg`;
}

/** Runs `work`, answering 400/413 for a malformed request and 503 (logged without customer details) for a failure. */
async function guarded(stage: string, work: () => Promise<Response>): Promise<Response> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof BadRequest) {
      return reply(error.status, { error: error.message });
    }
    console.error(`estimate intake: ${stage} failed`, error instanceof Error ? error.name : "unknown");
    return UNAVAILABLE();
  }
}

/** POST /api/estimate-uploads: one-time upload links for the photos of one operation. */
export function handleUploads(request: Request, deps: IntakeDeps | null): Promise<Response> {
  return guarded("uploads", async () => {
    if (deps === null) {
      return UNAVAILABLE();
    }
    if (!allowedOrigin(request, deps.config)) {
      return reply(403, { error: "forbidden" });
    }
    const body = await readBody(request);
    const operationId = operationIdOf(body);
    const count = integerOf(body.count);
    if (!Number.isInteger(count) || count < 1 || count > MAX_PHOTOS) {
      throw new BadRequest(400);
    }
    if (await rateLimited(request, deps, "uploads")) {
      return reply(429, { error: "rate-limited" });
    }
    const positions = Array.from({ length: count }, (_, index) => index + 1);
    const urls = await Promise.all(positions.map((position) => deps.photos.uploadUrl(photoPath(operationId, position))));
    return reply(200, { uploads: positions.map((position, index) => ({ position, url: urls[index] })) });
  });
}

async function checkPhotos(
  deps: IntakeDeps,
  operationId: string,
  count: number,
): Promise<{ readonly records: PhotoRecord[] } | { readonly problem: string }> {
  const positions = Array.from({ length: count }, (_, index) => index + 1);
  const checks = await Promise.all(positions.map((position) => deps.photos.inspect(photoPath(operationId, position))));
  const records: PhotoRecord[] = [];
  for (const [index, check] of checks.entries()) {
    if (check === null) {
      return { problem: "A photo did not finish uploading. Please add it again." };
    }
    if (check.bytes > MAX_PHOTO_BYTES) {
      return { problem: "Each photo must be 3 MB or smaller." };
    }
    if (!JPEG_START.every((byte, at) => check.head[at] === byte)) {
      return { problem: "Photos must be JPEG images." };
    }
    const position = index + 1;
    records.push({ path: photoPath(operationId, position), bytes: check.bytes, position });
  }
  return { records };
}

/**
 * POST /api/estimate-requests: checks a request again (never trusting the browser), checks its
 * photos, and saves it once. Answers 201 with the reference when saved, 200 with the same
 * reference for a repeat; never repeats what the visitor typed.
 */
export function handleRequest(request: Request, deps: IntakeDeps | null): Promise<Response> {
  return guarded("request", async () => {
    if (deps === null) {
      return UNAVAILABLE();
    }
    if (!allowedOrigin(request, deps.config)) {
      return reply(403, { error: "forbidden" });
    }
    const body = await readBody(request);
    const operationId = operationIdOf(body);
    const fields = fieldsOf(body.fields);
    const photoCount = integerOf(body.photoCount);
    const startedAt = integerOf(body.startedAt);
    const website = body.website ?? "";
    const sourcePath = body.sourcePath ?? "/request-estimate";
    if (typeof website !== "string" || typeof sourcePath !== "string" || !/^\/[a-z0-9/-]{0,199}$/.test(sourcePath)) {
      throw new BadRequest(400);
    }
    if (await rateLimited(request, deps, "requests")) {
      return reply(429, { error: "rate-limited" });
    }
    if (website.trim() !== "" || deps.now() - startedAt < MIN_FILL_MS) {
      return reply(422, { error: "refused" });
    }
    const checked = validateRequest(fields, photoCount, SERVICE_SLUGS);
    if (!checked.ok) {
      return reply(422, { errors: checked.errors });
    }
    const photos = await checkPhotos(deps, operationId, photoCount);
    if ("problem" in photos) {
      return reply(422, { errors: { photos: photos.problem } });
    }
    for (let attempt = 0; attempt < REFERENCE_TRIES; attempt += 1) {
      const result = await deps.store.accept(
        {
          ...checked.value,
          operationId,
          reference: newReference(deps.random),
          sourcePath,
          downtownHarrisburg: isDowntownHarrisburg(checked.value.location),
          privacyNoticeVersion: PRIVACY_NOTICE_VERSION,
        },
        photos.records,
      );
      if (result.kind === "saved") {
        return reply(result.created ? 201 : 200, { reference: result.reference });
      }
    }
    console.error("estimate intake: no free reference after retries");
    return UNAVAILABLE();
  });
}
