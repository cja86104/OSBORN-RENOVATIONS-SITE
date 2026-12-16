import { describe, expect, it } from "vitest";
import { SERVICES } from "../../app/content/services.ts";
import { PRIVACY_NOTICE_VERSION, type RequestFields } from "../../app/intake/request.ts";
import { SERVICE_SLUGS } from "../../app/intake/services.ts";
import { type IntakeDeps, handleRequest, handleUploads } from "../../server/intake/accept.ts";
import { type IntakeConfig, readIntakeConfig } from "../../server/intake/config.ts";
import type { AcceptResult, IntakeStore, PhotoCheck, PhotoRecord, PhotoStore, SavedRequest } from "../../server/intake/types.ts";

const ORIGIN = "https://osborn-test.vercel.app";
const NOW = Date.parse("2026-12-16T15:00:00Z");
const OPERATION = "6f1c2b9e-4d3a-4f5b-9c8d-7e6f5a4b3c2d";
const OTHER_OPERATION = "0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d";
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]);
const MINUTE = 60_000;

// Test-only values: no real keys or addresses.
const ENV: Record<string, string> = {
  SUPABASE_URL: "https://project.supabase.test",
  SUPABASE_SECRET_KEY: "test-secret-key",
  RESEND_API_KEY: "test-resend-key",
  INTAKE_EMAIL_TO: "owner@example.com",
  INTAKE_EMAIL_FROM: "sender@example.com",
  INTAKE_ALERT_TO: "builder@example.com, owner@example.com",
  INTAKE_ALLOWED_ORIGINS: ORIGIN,
  INTAKE_HASH_SECRET: "test-hash-secret",
  CRON_SECRET: "test-cron-secret",
};

function config(): IntakeConfig {
  const value = readIntakeConfig(ENV);
  if (value === null) {
    throw new Error("test config is incomplete");
  }
  return value;
}

/** An in-memory stand-in for the Supabase tables, keeping what the server stored. */
class MemoryStore implements IntakeStore {
  readonly requests: SavedRequest[] = [];
  readonly photos: PhotoRecord[][] = [];
  readonly attempts: { ipHash: string; at: number }[] = [];
  acceptCalls = 0;
  failing = false;
  /** How many of the next references to refuse as already taken. */
  refuseReferences = 0;
  readonly triedReferences: string[] = [];

  constructor(private readonly clock: () => number) {}

  accept(request: SavedRequest, photos: readonly PhotoRecord[]): Promise<AcceptResult> {
    this.acceptCalls += 1;
    if (this.failing) {
      return Promise.reject(new Error("database unavailable"));
    }
    const existing = this.requests.find((saved) => saved.operationId === request.operationId);
    if (existing !== undefined) {
      return Promise.resolve({ kind: "saved", reference: existing.reference, created: false });
    }
    this.triedReferences.push(request.reference);
    if (this.refuseReferences > 0) {
      this.refuseReferences -= 1;
      return Promise.resolve({ kind: "reference-taken" });
    }
    this.requests.push(request);
    this.photos.push([...photos]);
    return Promise.resolve({ kind: "saved", reference: request.reference, created: true });
  }

  recentAttempts(ipHash: string, since: number): Promise<number> {
    return Promise.resolve(this.attempts.filter((attempt) => attempt.ipHash === ipHash && attempt.at >= since).length);
  }

  recordAttempt(ipHash: string): Promise<void> {
    this.attempts.push({ ipHash, at: this.clock() });
    return Promise.resolve();
  }
}

/** An in-memory stand-in for the private photo bucket. */
class MemoryPhotos implements PhotoStore {
  readonly files = new Map<string, Uint8Array>();
  failing = false;

  uploadUrl(path: string): Promise<string> {
    if (this.failing) {
      return Promise.reject(new Error("storage unavailable"));
    }
    return Promise.resolve(`https://storage.test/upload/${path}?token=test`);
  }

  inspect(path: string): Promise<PhotoCheck | null> {
    if (this.failing) {
      return Promise.reject(new Error("storage unavailable"));
    }
    const file = this.files.get(path);
    return Promise.resolve(file === undefined ? null : { bytes: file.length, head: file.slice(0, 3) });
  }
}

interface Setup {
  deps: IntakeDeps;
  store: MemoryStore;
  photos: MemoryPhotos;
  advance: (ms: number) => void;
}

function setup(): Setup {
  let now = NOW;
  const clock = () => now;
  const store = new MemoryStore(clock);
  const photos = new MemoryPhotos();
  let seed = 0;
  const deps: IntakeDeps = {
    config: config(),
    store,
    photos,
    now: clock,
    random: () => {
      seed = (seed + 0.137) % 1;
      return seed;
    },
  };
  return {
    deps,
    store,
    photos,
    advance: (ms) => {
      now += ms;
    },
  };
}

// Test-only data: describes no real customer.
function fields(changes: Partial<RequestFields> = {}): RequestFields {
  return {
    name: "Test Person",
    phone: "(717) 555-0100",
    email: "Test@Example.com",
    location: "Carlisle, PA",
    service: "kitchens",
    description: "Replace the kitchen cabinets and counters.",
    timeline: "within-3-months",
    budget: "",
    ...changes,
  };
}

function body(changes: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    operationId: OPERATION,
    fields: fields(),
    photoCount: 0,
    website: "",
    startedAt: NOW - 2 * MINUTE,
    sourcePath: "/request-estimate",
    ...changes,
  };
}

function post(path: string, payload: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`${ORIGIN}${path}`, {
    method: "POST",
    headers: { origin: ORIGIN, "content-type": "application/json", "x-real-ip": "203.0.113.9", ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}

function send(deps: IntakeDeps | null, payload: unknown, headers: Record<string, string> = {}): Promise<Response> {
  return handleRequest(post("/api/estimate-requests", payload, headers), deps);
}

function uploads(deps: IntakeDeps | null, payload: unknown, headers: Record<string, string> = {}): Promise<Response> {
  return handleUploads(post("/api/estimate-uploads", payload, headers), deps);
}

async function json(response: Response): Promise<unknown> {
  const value: unknown = await response.json();
  return value;
}

describe("readIntakeConfig", () => {
  it("is complete only when every server setting is present", () => {
    expect(readIntakeConfig(ENV)).not.toBeNull();
    for (const name of Object.keys(ENV).filter((key) => key !== "INTAKE_ALLOWED_ORIGINS")) {
      expect(readIntakeConfig({ ...ENV, [name]: "" }), name).toBeNull();
      expect(readIntakeConfig({ ...ENV, [name]: undefined }), name).toBeNull();
    }
  });

  it("allows the listed origins and the deployment's own Vercel addresses", () => {
    const value = readIntakeConfig({
      ...ENV,
      INTAKE_ALLOWED_ORIGINS: "https://example.com, https://www.example.com",
      VERCEL_URL: "osborn-abc123.vercel.app",
      VERCEL_BRANCH_URL: "osborn-git-main.vercel.app",
      VERCEL_PROJECT_PRODUCTION_URL: "osborn.vercel.app",
    });
    expect(value?.allowedOrigins).toEqual([
      "https://example.com",
      "https://www.example.com",
      "https://osborn-abc123.vercel.app",
      "https://osborn-git-main.vercel.app",
      "https://osborn.vercel.app",
    ]);
    expect(readIntakeConfig({ ...ENV, INTAKE_ALLOWED_ORIGINS: undefined })?.allowedOrigins).toEqual([]);
  });

  it("reads the alert addresses as a list", () => {
    expect(config().alertTo).toEqual(["builder@example.com", "owner@example.com"]);
  });
});

describe("SERVICE_SLUGS", () => {
  it("matches the services published on the Services page", () => {
    expect(SERVICE_SLUGS).toEqual(SERVICES.map((service) => service.slug));
  });
});

describe("handleRequest", () => {
  it("saves a valid request and answers with its reference only", async () => {
    const { deps, store } = setup();
    const response = await send(deps, body());
    expect(response.status).toBe(201);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const answer = await json(response);
    expect(answer).toEqual({ reference: store.requests[0]?.reference });
    expect(store.requests[0]?.reference).toMatch(/^OR-[2-9A-HJKMNP-Z]{6}$/);
    expect(store.requests[0]).toMatchObject({
      operationId: OPERATION,
      name: "Test Person",
      phone: "7175550100",
      email: "test@example.com",
      timeline: "within-3-months",
      budget: null,
      sourcePath: "/request-estimate",
      downtownHarrisburg: false,
      privacyNoticeVersion: PRIVACY_NOTICE_VERSION,
    });
  });

  it("saves a repeat of the same operation once and returns the same reference", async () => {
    const { deps, store } = setup();
    const first = await send(deps, body());
    const repeat = await send(deps, body());
    expect(first.status).toBe(201);
    expect(repeat.status).toBe(200);
    expect(await json(repeat)).toEqual(await json(first));
    expect(store.requests).toHaveLength(1);
  });

  it("flags a downtown Harrisburg request and still saves it", async () => {
    const { deps, store } = setup();
    const response = await send(deps, body({ fields: fields({ location: "Market St, Harrisburg, PA 17101" }) }));
    expect(response.status).toBe(201);
    expect(store.requests[0]?.downtownHarrisburg).toBe(true);
  });

  it("answers each invalid field with its message and saves nothing", async () => {
    const cases: [Partial<RequestFields>, Record<string, string>][] = [
      [{ name: "" }, { name: "Enter your name." }],
      [{ phone: "", email: "" }, { contact: "Give a phone number or an email address so John can reply." }],
      [{ phone: "555" }, { phone: "Enter a phone number with 10 to 15 digits." }],
      [{ email: "test@" }, { email: "Enter an email address like name@example.com." }],
      [{ location: "" }, { location: "Enter the town or address of the project." }],
      [{ service: "pools" }, { service: "Choose a service." }],
      [{ description: "a".repeat(4001) }, { description: "Keep the description under 4,000 characters." }],
      [{ timeline: "tomorrow" }, { timeline: "Choose a timeline from the list." }],
      [{ budget: "1m" }, { budget: "Choose a budget from the list." }],
    ];
    for (const [changes, errors] of cases) {
      const { deps, store } = setup();
      const response = await send(deps, body({ fields: fields(changes) }));
      expect(response.status, JSON.stringify(changes).slice(0, 40)).toBe(422);
      expect(await json(response)).toEqual({ errors });
      expect(store.acceptCalls).toBe(0);
    }
  });

  it("refuses more than 4 photos", async () => {
    const { deps, store } = setup();
    const response = await send(deps, body({ photoCount: 5 }));
    expect(response.status).toBe(422);
    expect(await json(response)).toEqual({ errors: { photos: "Add up to 4 photos." } });
    expect(store.acceptCalls).toBe(0);
  });

  it("saves the uploaded photos with the request, in order", async () => {
    const { deps, store, photos } = setup();
    photos.files.set(`pending/${OPERATION}/1.jpg`, JPEG);
    photos.files.set(`pending/${OPERATION}/2.jpg`, JPEG);
    const response = await send(deps, body({ photoCount: 2 }));
    expect(response.status).toBe(201);
    expect(store.photos[0]).toEqual([
      { path: `pending/${OPERATION}/1.jpg`, bytes: JPEG.length, position: 1 },
      { path: `pending/${OPERATION}/2.jpg`, bytes: JPEG.length, position: 2 },
    ]);
  });

  it("refuses a photo that never arrived, is too big, or is not a JPEG, and saves nothing", async () => {
    const tooBig = new Uint8Array(3 * 1024 * 1024 + 1);
    tooBig.set(JPEG);
    const cases: [Uint8Array | null, string, string][] = [
      [null, `pending/${OPERATION}/2.jpg`, "A photo did not finish uploading. Please add it again."],
      [tooBig, `pending/${OPERATION}/2.jpg`, "Each photo must be 3 MB or smaller."],
      [PNG, `pending/${OPERATION}/2.jpg`, "Photos must be JPEG images."],
      [JPEG, `pending/${OTHER_OPERATION}/2.jpg`, "A photo did not finish uploading. Please add it again."],
    ];
    for (const [file, path, message] of cases) {
      const { deps, store, photos } = setup();
      photos.files.set(`pending/${OPERATION}/1.jpg`, JPEG);
      if (file !== null) {
        photos.files.set(path, file);
      }
      const response = await send(deps, body({ photoCount: 2 }));
      expect(response.status, message).toBe(422);
      expect(await json(response)).toEqual({ errors: { photos: message } });
      expect(store.acceptCalls).toBe(0);
    }
  });

  it("makes a new reference when the database already has the one it made", async () => {
    const { deps, store } = setup();
    store.refuseReferences = 1;
    const first = await send(deps, body());
    expect(first.status).toBe(201);
    expect(store.acceptCalls).toBe(2);
    expect(store.requests).toHaveLength(1);
    expect(store.triedReferences).toHaveLength(2);
    expect(store.triedReferences[1]).not.toBe(store.triedReferences[0]);
    expect(await json(first)).toEqual({ reference: store.triedReferences[1] });
  });

  it("gives up after three references already taken", async () => {
    const { deps, store } = setup();
    store.refuseReferences = Number.POSITIVE_INFINITY;
    const response = await send(deps, body());
    expect(response.status).toBe(503);
    expect(store.acceptCalls).toBe(3);
  });

  it("answers unavailable, and claims nothing, when the database fails", async () => {
    const { deps, store } = setup();
    store.failing = true;
    const response = await send(deps, body());
    expect(response.status).toBe(503);
    expect(await json(response)).toEqual({ error: "unavailable" });
    expect(store.acceptCalls).toBe(1);
  });

  it("answers unavailable when photo storage fails", async () => {
    const { deps, store, photos } = setup();
    photos.failing = true;
    const response = await send(deps, body({ photoCount: 1 }));
    expect(response.status).toBe(503);
    expect(store.acceptCalls).toBe(0);
  });

  it("answers unavailable when the server is not set up", async () => {
    const response = await send(null, body());
    expect(response.status).toBe(503);
    expect(await json(response)).toEqual({ error: "unavailable" });
  });

  it("refuses a request from another site, or with no origin", async () => {
    const { deps, store } = setup();
    expect((await send(deps, body(), { origin: "https://elsewhere.example" })).status).toBe(403);
    const noOrigin = new Request(`${ORIGIN}/api/estimate-requests`, { method: "POST", body: JSON.stringify(body()) });
    const response = await handleRequest(noOrigin, deps);
    expect(response.status).toBe(403);
    expect(await json(response)).toEqual({ error: "forbidden" });
    expect(store.acceptCalls).toBe(0);
  });

  it("quietly refuses a filled-in hidden field or a form sent within 3 seconds", async () => {
    for (const changes of [{ website: "https://spam.example" }, { startedAt: NOW - 2000 }]) {
      const { deps, store } = setup();
      const response = await send(deps, body(changes));
      expect(response.status).toBe(422);
      expect(await json(response)).toEqual({ error: "refused" });
      expect(store.acceptCalls).toBe(0);
    }
  });

  it("refuses a sixth attempt from one address within 10 minutes, and allows it after", async () => {
    const { deps, advance } = setup();
    for (let i = 0; i < 5; i += 1) {
      expect((await send(deps, body({ operationId: crypto.randomUUID() }))).status).toBe(201);
      advance(MINUTE);
    }
    const sixth = await send(deps, body({ operationId: crypto.randomUUID() }));
    expect(sixth.status).toBe(429);
    expect(await json(sixth)).toEqual({ error: "rate-limited" });
    expect((await send(deps, body({ operationId: crypto.randomUUID() }), { "x-real-ip": "198.51.100.7" })).status).toBe(201);
    advance(10 * MINUTE);
    expect((await send(deps, body({ operationId: crypto.randomUUID() }))).status).toBe(201);
  });

  it("refuses more than 20 attempts from one address in a day", async () => {
    const { deps, advance } = setup();
    for (let i = 0; i < 20; i += 1) {
      expect((await send(deps, body({ operationId: crypto.randomUUID() }))).status, String(i)).toBe(201);
      advance(15 * MINUTE);
    }
    expect((await send(deps, body({ operationId: crypto.randomUUID() }))).status).toBe(429);
  });

  it("keeps only a keyed hash of the visitor's address", async () => {
    const { deps, store } = setup();
    await send(deps, body());
    expect(store.attempts).toHaveLength(1);
    expect(store.attempts[0]?.ipHash).toMatch(/^[0-9a-f]{64}$/);
    expect(store.attempts[0]?.ipHash).not.toContain("203.0.113.9");
  });

  it("refuses a body over 64 KB, broken JSON or a missing operation", async () => {
    const { deps } = setup();
    const huge = await send(deps, body({ website: "x".repeat(64 * 1024) }));
    expect(huge.status).toBe(413);
    expect((await send(deps, "{not json")).status).toBe(400);
    expect((await send(deps, body({ operationId: "not-a-uuid" }))).status).toBe(400);
    expect((await send(deps, body({ fields: { name: 5 } }))).status).toBe(400);
    expect((await send(deps, body({ photoCount: "2" }))).status).toBe(400);
  });

  it("never repeats what the visitor typed in its answers", async () => {
    const typed = fields({ name: "Unique Name Zq", description: "Unique description Zq for the test." });
    for (const changes of [{}, { fields: { ...typed, phone: "", email: "" } }]) {
      const { deps } = setup();
      const response = await send(deps, body({ fields: typed, ...changes }));
      const text = await response.text();
      expect(text).not.toContain("Zq");
    }
  });
});

describe("handleUploads", () => {
  it("gives one private upload link per photo, for this operation's folder only", async () => {
    const { deps } = setup();
    const response = await uploads(deps, { operationId: OPERATION, count: 2 });
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({
      uploads: [
        { position: 1, url: `https://storage.test/upload/pending/${OPERATION}/1.jpg?token=test` },
        { position: 2, url: `https://storage.test/upload/pending/${OPERATION}/2.jpg?token=test` },
      ],
    });
  });

  it("refuses a count outside 1 to 4 or a missing operation", async () => {
    const { deps } = setup();
    for (const payload of [
      { operationId: OPERATION, count: 0 },
      { operationId: OPERATION, count: 5 },
      { operationId: OPERATION, count: 1.5 },
      { operationId: "not-a-uuid", count: 1 },
    ]) {
      expect((await uploads(deps, payload)).status, JSON.stringify(payload)).toBe(400);
    }
  });

  it("refuses another site, a server not set up, and a failing store", async () => {
    const { deps, photos } = setup();
    expect((await uploads(deps, { operationId: OPERATION, count: 1 }, { origin: "https://elsewhere.example" })).status).toBe(403);
    expect((await uploads(null, { operationId: OPERATION, count: 1 })).status).toBe(503);
    photos.failing = true;
    expect((await uploads(deps, { operationId: OPERATION, count: 1 })).status).toBe(503);
  });

  it("limits upload links separately from requests, 5 per 10 minutes", async () => {
    const { deps } = setup();
    for (let i = 0; i < 5; i += 1) {
      expect((await uploads(deps, { operationId: crypto.randomUUID(), count: 1 })).status).toBe(200);
    }
    expect((await uploads(deps, { operationId: crypto.randomUUID(), count: 1 })).status).toBe(429);
    expect((await send(deps, body())).status).toBe(201);
  });
});
