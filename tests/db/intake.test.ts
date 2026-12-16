// Runs against the TEST Supabase project only (`npm run test:db`), never production.
// Needs TEST_SUPABASE_URL, TEST_SUPABASE_SECRET_KEY and TEST_SUPABASE_PUBLISHABLE_KEY in
// .env.local (git-ignored), and supabase/migrations applied to that project (supabase/README.md).
// Every row it creates is test-only data and is deleted at the end.
import { randomInt, randomUUID } from "node:crypto";
import { PostgrestClient } from "@supabase/postgrest-js";
import { StorageClient } from "@supabase/storage-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { newReference } from "../../app/intake/reference.ts";
import { supabaseIntake } from "../../server/intake/supabase.ts";
import type { SavedRequest } from "../../server/intake/types.ts";

const PROJECT_URL = process.env.TEST_SUPABASE_URL ?? "";
const SECRET_KEY = process.env.TEST_SUPABASE_SECRET_KEY ?? "";
const PUBLISHABLE_KEY = process.env.TEST_SUPABASE_PUBLISHABLE_KEY ?? "";
const CONFIGURED = PROJECT_URL !== "" && SECRET_KEY !== "" && PUBLISHABLE_KEY !== "";
const TABLES = ["estimate_requests", "estimate_request_photos", "estimate_deliveries", "intake_attempts"];
const BUCKET = "estimate-photos";
const JPEG_START = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);

interface Accepted {
  readonly reference: string;
  readonly created: boolean;
}

function isAccepted(row: unknown): row is Accepted {
  return (
    typeof row === "object" &&
    row !== null &&
    "reference" in row &&
    typeof row.reference === "string" &&
    "created" in row &&
    typeof row.created === "boolean"
  );
}

function freshReference(): string {
  return newReference(() => randomInt(0, 2 ** 30) / 2 ** 30);
}

// Test-only data: describes no real customer.
function requestFor(operationId: string, reference = freshReference()): Record<string, string | boolean | null> {
  return {
    operation_id: operationId,
    reference,
    source_path: "/request-estimate",
    name: "Test Person",
    phone: "7175550100",
    email: null,
    location: "Carlisle, PA",
    service: "kitchens",
    description: "Test request from the database tests.",
    timeline: null,
    budget: null,
    privacy_notice_version: "2026-12-16",
    downtown_harrisburg: false,
  };
}

function photoFor(operationId: string, position: number): Record<string, string | number> {
  return { path: `pending/${operationId}/${String(position)}.jpg`, bytes: 1000, position };
}

/** Supabase's database and storage clients, signed in with one key, as Supabase's own client does. */
function connect(key: string) {
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  return {
    db: new PostgrestClient(`${PROJECT_URL}/rest/v1`, { headers }),
    storage: new StorageClient(`${PROJECT_URL}/storage/v1`, headers),
  };
}

it("has the test project's URL and keys", () => {
  expect(
    CONFIGURED,
    "Set TEST_SUPABASE_URL, TEST_SUPABASE_SECRET_KEY and TEST_SUPABASE_PUBLISHABLE_KEY in .env.local",
  ).toBe(true);
});

describe.runIf(CONFIGURED)("estimate request database (test project)", () => {
  let admin: ReturnType<typeof connect>;
  let visitor: ReturnType<typeof connect>;
  const operations: string[] = [];

  beforeAll(() => {
    admin = connect(SECRET_KEY);
    visitor = connect(PUBLISHABLE_KEY);
  });

  afterAll(async () => {
    if (operations.length > 0) {
      const result = await admin.db.from("estimate_requests").delete().in("operation_id", operations);
      expect(result.error).toBeNull();
    }
  });

  function newOperation(): string {
    const id = randomUUID();
    operations.push(id);
    return id;
  }

  async function accept(request: object, photos: object[]): Promise<{ rows: unknown; code: string | null }> {
    const result = await admin.db.rpc("accept_estimate_request", { request, photos });
    const rows: unknown = result.data;
    return { rows, code: result.error?.code ?? null };
  }

  async function countFor(table: string, column: string, value: string): Promise<number | null> {
    const result = await admin.db.from(table).select("id", { count: "exact", head: true }).eq(column, value);
    expect(result.error).toBeNull();
    return result.count;
  }

  async function requestId(operationId: string): Promise<string | null> {
    const result = await admin.db.from("estimate_requests").select("id").eq("operation_id", operationId);
    expect(result.error).toBeNull();
    const rows: unknown = result.data;
    if (!Array.isArray(rows)) {
      return null;
    }
    const first: unknown = rows[0];
    return typeof first === "object" && first !== null && "id" in first && typeof first.id === "string" ? first.id : null;
  }

  it("saves a request once per operation and returns the same reference on a repeat", async () => {
    const operation = newOperation();
    const request = requestFor(operation);
    const photos = [photoFor(operation, 1), photoFor(operation, 2)];

    const first = await accept(request, photos);
    const repeat = await accept(request, photos);

    expect(first.code).toBeNull();
    expect(repeat.code).toBeNull();
    expect(Array.isArray(first.rows) && first.rows.every(isAccepted)).toBe(true);
    expect(first.rows).toEqual([{ reference: request.reference, created: true }]);
    expect(repeat.rows).toEqual([{ reference: request.reference, created: false }]);
    expect(await countFor("estimate_requests", "operation_id", operation)).toBe(1);

    const id = await requestId(operation);
    expect(id).not.toBeNull();
    expect(await countFor("estimate_request_photos", "request_id", id ?? "")).toBe(2);
    const deliveries = await admin.db.from("estimate_deliveries").select("destination, state, attempts").eq("request_id", id ?? "");
    expect(deliveries.error).toBeNull();
    expect(deliveries.data).toEqual([{ destination: "email", state: "pending", attempts: 0 }]);
  });

  it("keeps a request for two years", async () => {
    const operation = newOperation();
    expect((await accept(requestFor(operation), [])).code).toBeNull();
    const result = await admin.db.from("estimate_requests").select("created_at, delete_after").eq("operation_id", operation);
    expect(result.error).toBeNull();
    const rows: unknown = result.data;
    const row: unknown = Array.isArray(rows) ? rows[0] : null;
    if (
      typeof row !== "object" ||
      row === null ||
      !("created_at" in row) ||
      !("delete_after" in row) ||
      typeof row.created_at !== "string" ||
      typeof row.delete_after !== "string"
    ) {
      throw new Error("expected created_at and delete_after");
    }
    const days = (Date.parse(row.delete_after) - Date.parse(row.created_at)) / 86_400_000;
    expect([730, 731]).toContain(days);
  });

  it("saves nothing when any part of the request is refused", async () => {
    const operation = newOperation();
    const result = await accept(requestFor(operation), [photoFor(operation, 1), photoFor(operation, 5)]);
    expect(result.code).toBe("23514");
    expect(await countFor("estimate_requests", "operation_id", operation)).toBe(0);
  });

  it("refuses a reference already used by another request", async () => {
    const first = newOperation();
    const second = newOperation();
    const reference = freshReference();
    expect((await accept(requestFor(first, reference), [])).code).toBeNull();
    expect((await accept(requestFor(second, reference), [])).code).toBe("23505");
    expect(await countFor("estimate_requests", "operation_id", second)).toBe(0);
  });

  it("refuses a request with neither phone nor email", async () => {
    const operation = newOperation();
    const result = await accept({ ...requestFor(operation), phone: null }, []);
    expect(result.code).toBe("23514");
  });

  it("gives the publishable key no access to any table", async () => {
    for (const table of TABLES) {
      expect((await visitor.db.from(table).select("*")).error, `${table} select`).not.toBeNull();
      expect((await visitor.db.from(table).delete().neq("id", randomUUID())).error, `${table} delete`).not.toBeNull();
      expect((await visitor.db.from(table).update({ id: randomUUID() }).neq("id", randomUUID())).error, `${table} update`).not.toBeNull();
    }
    expect((await visitor.db.from("intake_attempts").insert({ ip_hash: "test" })).error).not.toBeNull();
    const operation = newOperation();
    const call = await visitor.db.rpc("accept_estimate_request", { request: requestFor(operation), photos: [] });
    expect(call.error).not.toBeNull();
    expect(await countFor("estimate_requests", "operation_id", operation)).toBe(0);
  });

  it("keeps the photo bucket private to the secret key", async () => {
    const bucket = await admin.storage.getBucket(BUCKET);
    expect(bucket.error).toBeNull();
    expect(bucket.data).toMatchObject({ public: false, file_size_limit: 3145728, allowed_mime_types: ["image/jpeg"] });

    const path = `pending/${randomUUID()}/1.jpg`;
    const upload = await visitor.storage.from(BUCKET).upload(path, JPEG_START, { contentType: "image/jpeg" });
    expect(upload.error).not.toBeNull();
    const listing = await visitor.storage.from(BUCKET).list("pending");
    expect(listing.data ?? []).toEqual([]);
    expect((await visitor.storage.from(BUCKET).createSignedUrl(path, 60)).error).not.toBeNull();
  });

  it("accepts only JPEG photos of at most 3 MB", async () => {
    const folder = `pending/${randomUUID()}`;
    const png = await admin.storage.from(BUCKET).upload(`${folder}/1.jpg`, JPEG_START, { contentType: "image/png" });
    expect(png.error).not.toBeNull();
    const tooBig = new Uint8Array(3 * 1024 * 1024 + 1);
    tooBig.set(JPEG_START);
    const big = await admin.storage.from(BUCKET).upload(`${folder}/2.jpg`, tooBig, { contentType: "image/jpeg" });
    expect(big.error).not.toBeNull();
    const small = await admin.storage.from(BUCKET).upload(`${folder}/3.jpg`, JPEG_START, { contentType: "image/jpeg" });
    expect(small.error).toBeNull();
    expect((await admin.storage.from(BUCKET).remove([`${folder}/3.jpg`])).error).toBeNull();
  });

  describe("the server's Supabase store", () => {
    let intake: ReturnType<typeof supabaseIntake>;
    const attemptHash = `test-${randomUUID()}`;
    const uploaded: string[] = [];

    beforeAll(() => {
      intake = supabaseIntake(PROJECT_URL, SECRET_KEY);
    });

    afterAll(async () => {
      expect((await admin.db.from("intake_attempts").delete().eq("ip_hash", attemptHash)).error).toBeNull();
      if (uploaded.length > 0) {
        expect((await admin.storage.from(BUCKET).remove(uploaded)).error).toBeNull();
      }
    });

    function saved(operationId: string, reference = freshReference()): SavedRequest {
      return {
        operationId,
        reference,
        sourcePath: "/request-estimate",
        name: "Test Person",
        phone: "7175550100",
        email: null,
        location: "Carlisle, PA",
        service: "kitchens",
        description: "Test request from the database tests.",
        timeline: null,
        budget: null,
        privacyNoticeVersion: "2026-12-16",
        downtownHarrisburg: false,
      };
    }

    it("saves once, answers a repeat with the same reference, and reports a taken reference", async () => {
      const operation = newOperation();
      const request = saved(operation);
      expect(await intake.store.accept(request, [])).toEqual({ kind: "saved", reference: request.reference, created: true });
      expect(await intake.store.accept(request, [])).toEqual({ kind: "saved", reference: request.reference, created: false });
      expect(await intake.store.accept(saved(newOperation(), request.reference), [])).toEqual({ kind: "reference-taken" });
    });

    it("counts recorded attempts for one hashed address", async () => {
      const before = Date.now() - 60_000;
      expect(await intake.store.recentAttempts(attemptHash, before)).toBe(0);
      await intake.store.recordAttempt(attemptHash);
      await intake.store.recordAttempt(attemptHash);
      expect(await intake.store.recentAttempts(attemptHash, before)).toBe(2);
      expect(await intake.store.recentAttempts(attemptHash, Date.now() + 60_000)).toBe(0);
    });

    it("gives an upload link a browser can send a JPEG to with no key, then reads its size and first bytes", async () => {
      const path = `pending/${randomUUID()}/1.jpg`;
      const url = await intake.photos.uploadUrl(path);
      const photo = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]);
      const upload = await fetch(url, { method: "PUT", headers: { "content-type": "image/jpeg" }, body: photo });
      expect(upload.ok, `upload answered ${String(upload.status)}`).toBe(true);
      uploaded.push(path);
      const check = await intake.photos.inspect(path);
      expect(check?.bytes).toBe(photo.length);
      expect(Array.from(check?.head ?? [])).toEqual([0xff, 0xd8, 0xff]);
    });

    it("refuses a second upload to the same link's path", async () => {
      const path = `pending/${randomUUID()}/1.jpg`;
      const photo = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
      const first = await fetch(await intake.photos.uploadUrl(path), { method: "PUT", headers: { "content-type": "image/jpeg" }, body: photo });
      expect(first.ok).toBe(true);
      uploaded.push(path);
      const again = await fetch(await intake.photos.uploadUrl(path), { method: "PUT", headers: { "content-type": "image/jpeg" }, body: photo });
      expect(again.ok).toBe(false);
    });

    it("reports a photo that was never uploaded as missing", async () => {
      expect(await intake.photos.inspect(`pending/${randomUUID()}/1.jpg`)).toBeNull();
    });
  });
});
