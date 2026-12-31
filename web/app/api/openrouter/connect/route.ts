import { createHash, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { cookieOptions, FLOW_COOKIE, OPENROUTER, seal } from "@/lib/openrouter";
import { origin } from "@/lib/origin";

export async function GET(req: NextRequest) {
  const verifier = randomBytes(32).toString("base64url");
  const state = randomBytes(16).toString("base64url");
  const url = new URL("/auth", OPENROUTER);
  url.search = new URLSearchParams({
    callback_url: `${origin(req)}/api/openrouter/callback`,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
    state,
    key_label: "Promise Desk",
    limit: "2",
    expiration: "7-days",
  }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set(FLOW_COOKIE, seal(JSON.stringify({ verifier, state, from: req.nextUrl.searchParams.get("from") })), { ...cookieOptions, maxAge: 600 });
  return res;
}
