import type { NextRequest } from "next/server";

export function validateApiKey(req: NextRequest): boolean {
  const key = req.headers.get("x-api-key");
  const validKey = process.env.MARE_API_KEY;
  if (!validKey) return false;
  return key === validKey;
}

export function unauthorizedResponse() {
  return new Response(
    JSON.stringify({ error: "Unauthorized", message: "Valid x-api-key header required" }),
    { status: 401, headers: { "Content-Type": "application/json" } }
  );
}

export function errorResponse(message: string, status = 400) {
  return new Response(
    JSON.stringify({ error: message }),
    { status, headers: { "Content-Type": "application/json" } }
  );
}

export function successResponse(data: unknown) {
  return new Response(
    JSON.stringify(data),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}
