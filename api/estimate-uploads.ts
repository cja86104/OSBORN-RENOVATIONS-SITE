// Vercel function: POST /api/estimate-uploads. The logic is in server/intake/accept.ts.
// Imports end in `.js` (see server/intake/types.ts).
import { handleUploads } from "../server/intake/accept.js";
import { liveIntake } from "../server/intake/live.js";

export function POST(request: Request): Promise<Response> {
  return handleUploads(request, liveIntake(process.env));
}
