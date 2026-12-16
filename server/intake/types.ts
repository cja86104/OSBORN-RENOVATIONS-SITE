// Server code imports with `.js` endings: Vercel compiles each file to JavaScript and keeps the
// import paths as written, so a `.ts` ending would not be found at run time (enforced by ESLint).
import type { CleanRequest } from "../../app/intake/request.js";

/** What the server adds to a visitor's request before saving it. */
export interface RequestMeta {
  /** From the visitor's browser: one per filled-in form, so a repeat is saved once. */
  readonly operationId: string;
  readonly reference: string;
  /** The page the form was sent from. */
  readonly sourcePath: string;
  readonly downtownHarrisburg: boolean;
  readonly privacyNoticeVersion: string;
}

export type SavedRequest = CleanRequest & RequestMeta;

/** A photo saved with a request, in the private bucket. */
export interface PhotoRecord {
  readonly path: string;
  readonly bytes: number;
  readonly position: number;
}

/** A saved request as read back for delivery (Task 5). */
export type StoredRequest = SavedRequest & { readonly createdAt: string };

export type AcceptResult =
  | { readonly kind: "saved"; readonly reference: string; readonly created: boolean }
  /** Another request already has this reference (rare): make a new one and try again. */
  | { readonly kind: "reference-taken" };

/** The database, as the server uses it. Every method throws when the database cannot answer. */
export interface IntakeStore {
  /** Saves the request, its photos and its pending email together, or nothing. */
  accept(request: SavedRequest, photos: readonly PhotoRecord[]): Promise<AcceptResult>;
  /** Attempts recorded for this hashed address at or after `since` (milliseconds since 1970). */
  recentAttempts(ipHash: string, since: number): Promise<number>;
  recordAttempt(ipHash: string): Promise<void>;
}

/** Size and first bytes of an uploaded photo. */
export interface PhotoCheck {
  readonly bytes: number;
  readonly head: Uint8Array;
}

/** The private photo bucket, as the server uses it. Every method throws when storage cannot answer. */
export interface PhotoStore {
  /** A one-time link the visitor's browser uploads one photo to. */
  uploadUrl(path: string): Promise<string>;
  /** `null` when nothing was uploaded at `path`. */
  inspect(path: string): Promise<PhotoCheck | null>;
}
