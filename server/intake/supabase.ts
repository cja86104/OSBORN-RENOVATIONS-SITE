// The database and photo bucket on Supabase, reached with the secret key. Server only.
// Imports end in `.js` (see types.ts).
import { PostgrestClient } from "@supabase/postgrest-js";
import { StorageClient } from "@supabase/storage-js";
import type { AcceptResult, IntakeStore, PhotoCheck, PhotoRecord, PhotoStore, SavedRequest } from "./types.js";

export const PHOTO_BUCKET = "estimate-photos";
const REFERENCE_CONSTRAINT = "estimate_requests_reference_key";

/** A Supabase failure, carrying only its code: never the request's contents. */
export class SupabaseFailure extends Error {
  constructor(
    readonly stage: string,
    readonly code: string,
  ) {
    super(`${stage}: ${code}`);
    this.name = "SupabaseFailure";
  }
}

function isAcceptRow(row: unknown): row is { reference: string; created: boolean } {
  return (
    typeof row === "object" &&
    row !== null &&
    "reference" in row &&
    typeof row.reference === "string" &&
    "created" in row &&
    typeof row.created === "boolean"
  );
}

function clients(url: string, secretKey: string) {
  const headers = { apikey: secretKey, Authorization: `Bearer ${secretKey}` };
  return {
    db: new PostgrestClient(`${url}/rest/v1`, { headers }),
    storage: new StorageClient(`${url}/storage/v1`, headers),
  };
}

export function supabaseIntake(url: string, secretKey: string): { store: IntakeStore; photos: PhotoStore } {
  const { db, storage } = clients(url, secretKey);
  const bucket = storage.from(PHOTO_BUCKET);

  const store: IntakeStore = {
    async accept(request: SavedRequest, photos: readonly PhotoRecord[]): Promise<AcceptResult> {
      const result = await db.rpc("accept_estimate_request", {
        request: {
          operation_id: request.operationId,
          reference: request.reference,
          source_path: request.sourcePath,
          name: request.name,
          phone: request.phone,
          email: request.email,
          location: request.location,
          service: request.service,
          description: request.description,
          timeline: request.timeline,
          budget: request.budget,
          privacy_notice_version: request.privacyNoticeVersion,
          downtown_harrisburg: request.downtownHarrisburg,
        },
        photos: photos.map((photo) => ({ path: photo.path, bytes: photo.bytes, position: photo.position })),
      });
      if (result.error !== null) {
        if (result.error.code === "23505" && result.error.message.includes(REFERENCE_CONSTRAINT)) {
          return { kind: "reference-taken" };
        }
        throw new SupabaseFailure("accept", result.error.code);
      }
      const rows: unknown = result.data;
      const row: unknown = Array.isArray(rows) ? rows[0] : null;
      if (!isAcceptRow(row)) {
        throw new SupabaseFailure("accept", "unexpected-response");
      }
      return { kind: "saved", reference: row.reference, created: row.created };
    },

    async recentAttempts(ipHash: string, since: number): Promise<number> {
      const result = await db
        .from("intake_attempts")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", ipHash)
        .gte("at", new Date(since).toISOString());
      if (result.error !== null || result.count === null) {
        throw new SupabaseFailure("attempts", result.error?.code ?? "no-count");
      }
      return result.count;
    },

    async recordAttempt(ipHash: string): Promise<void> {
      const result = await db.from("intake_attempts").insert({ ip_hash: ipHash });
      if (result.error !== null) {
        throw new SupabaseFailure("record-attempt", result.error.code);
      }
    },
  };

  const photos: PhotoStore = {
    async uploadUrl(path: string): Promise<string> {
      const result = await bucket.createSignedUploadUrl(path);
      if (result.error !== null) {
        throw new SupabaseFailure("upload-url", result.error.statusCode ?? String(result.error.status ?? "unknown"));
      }
      return result.data.signedUrl;
    },

    async inspect(path: string): Promise<PhotoCheck | null> {
      const result = await bucket.download(path);
      if (result.error !== null) {
        const { status, statusCode } = result.error;
        if (status === 404 || statusCode === "404") {
          return null;
        }
        throw new SupabaseFailure("inspect", statusCode ?? String(status ?? "unknown"));
      }
      const head = new Uint8Array(await result.data.slice(0, 3).arrayBuffer());
      return { bytes: result.data.size, head };
    },
  };

  return { store, photos };
}
