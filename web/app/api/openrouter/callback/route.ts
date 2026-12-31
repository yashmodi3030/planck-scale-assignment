import { NextResponse, type NextRequest } from "next/server";
import { cookieOptions, FLOW_COOKIE, KEY_COOKIE, OPENROUTER, seal, unseal } from "@/lib/openrouter";
import { origin } from "@/lib/origin";

export async function GET(req: NextRequest) {
  const back = (result: "connected" | "cancelled" | "failed") => {
    const res = NextResponse.redirect(`${origin(req)}/?ai=${result}`);
    res.cookies.delete(FLOW_COOKIE);
    return res;
  };
  const code = req.nextUrl.searchParams.get("code");
  if (!code) return back("cancelled");

  const sealed = req.cookies.get(FLOW_COOKIE)?.value;
  const flow = sealed ? unseal(sealed) : null;
  if (!flow) return back("failed");
  const { verifier, state } = JSON.parse(flow) as { verifier: string; state: string };
  if (req.nextUrl.searchParams.get("state") !== state) return back("failed");

  try {
    const r = await fetch(new URL("/api/v1/auth/keys", OPENROUTER), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, code_verifier: verifier, code_challenge_method: "S256" }),
      signal: AbortSignal.timeout(20_000),
    });
    const key = r.ok ? ((await r.json()) as { key?: string }).key : undefined;
    if (!key) {
      console.error("OpenRouter code exchange failed with status", r.status);
      return back("failed");
    }
    const res = back("connected");
    res.cookies.set(KEY_COOKIE, seal(key), { ...cookieOptions, maxAge: 7 * 24 * 3600 });
    return res;
  } catch (e) {
    console.error("OpenRouter code exchange failed:", e instanceof Error ? e.name : "unknown");
    return back("failed");
  }
}
