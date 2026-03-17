import type { NextRequest } from "next/server";
import { validateApiKey } from "@/lib/auth";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const authed = validateApiKey(req);
  return new Response(
    JSON.stringify({
      status: "ok",
      version: "1.0.0",
      engine: "MARE",
      authenticated: authed,
      timestamp: new Date().toISOString(),
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
