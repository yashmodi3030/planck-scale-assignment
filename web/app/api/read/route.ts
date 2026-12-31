import { NextResponse, type NextRequest } from "next/server";
import { KEY_COOKIE, MODEL, OPENROUTER, prompt, savedKey, schema } from "@/lib/openrouter";

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) return fail(400, "Paste a staff message first.");
  if (message.length > 1000) return fail(400, "That message is over 1,000 characters. Paste only the part about the delay.");
  if (typeof body.clock !== "string" || !/^\d\d:\d\d$/.test(body.clock)) return fail(400, "The current time is missing.");

  const key = await savedKey();
  if (!key) return fail(401, "Connect OpenRouter to have messages read for you, or fill in the form by hand.");

  const started = Date.now();
  let r: Response;
  let data;
  try {
    r = await fetch(new URL("/api/v1/chat/completions", OPENROUTER), {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "X-Title": "Promise Desk" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1000,
        provider: { require_parameters: true, data_collection: "deny" },
        response_format: { type: "json_schema", json_schema: { name: "reading", strict: true, schema } },
        messages: [
          { role: "system", content: prompt(body.clock) },
          { role: "user", content: `<staff_message>\n${message}\n</staff_message>` },
        ],
      }),
      signal: AbortSignal.timeout(30_000),
    });
    data = await r.json();
  } catch (e) {
    const slow = e instanceof Error && e.name === "TimeoutError";
    return fail(504, slow ? "The AI took over 30 seconds. Try again, or fill in the form by hand." : "Could not reach OpenRouter. Fill in the form by hand for now.");
  }
  if (r.status === 401) {
    const res = fail(401, "OpenRouter no longer accepts this connection. Connect again.");
    res.cookies.delete(KEY_COOKIE);
    return res;
  }
  if (r.status === 402) return fail(402, "This OpenRouter key has no credit left. Raise its limit on OpenRouter, or fill in the form by hand.");
  if (r.status === 429) return fail(429, "OpenRouter is busy. Wait a minute, or fill in the form by hand.");
  if (!r.ok || data.error) {
    console.error("OpenRouter error", r.status, data.error?.code);
    return fail(502, "OpenRouter could not run the model. Fill in the form by hand for now.");
  }
  try {
    const raw = JSON.parse(data.choices[0].message.content);
    if (typeof raw?.event !== "string") throw new Error("shape");
    return NextResponse.json({ raw, model: data.model ?? MODEL, ms: Date.now() - started, cost: data.usage?.cost ?? null });
  } catch {
    return fail(502, "The AI gave an answer that could not be used. Try again, or fill in the form by hand.");
  }
}
