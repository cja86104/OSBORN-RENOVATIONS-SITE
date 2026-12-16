// Vercel function: POST /api/estimate-requests. The logic is in server/intake/accept.ts.
// Imports end in `.js` (see server/intake/types.ts).
import { handleRequest } from "../server/intake/accept.js";
import { liveIntake } from "../server/intake/live.js";

export function POST(request: Request): Promise<Response> {
  return handleRequest(request, liveIntake(process.env));
}
