import { NextResponse, type NextRequest } from "next/server";
import { TEST_MODELS } from "@/evals/models";
import { callOpenRouter, fail, MODEL, prompt, schema } from "@/lib/openrouter";
import { SETUPS } from "@/lib/setups";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message) return fail(400, "Paste a staff message first.");
  if (message.length > 1000) return fail(400, "That message is over 1,000 characters. Paste only the part about the delay.");
  if (typeof body.clock !== "string" || !/^\d\d:\d\d$/.test(body.clock)) return fail(400, "The current time is missing.");
  if (typeof body.setup !== "string" || !Object.hasOwn(SETUPS, body.setup)) return fail(400, "Unknown business type.");
  const model = TEST_MODELS.includes(body.model) ? body.model : MODEL; // only the reading test sends a model
  const setup = SETUPS[body.setup];

  const answer = await callOpenRouter("/api/v1/chat/completions", {
    model,
    max_tokens: 1000,
    provider: { require_parameters: true, data_collection: "deny" },
    response_format: { type: "json_schema", json_schema: { name: "reading", strict: true, schema: schema(setup) } },
    messages: [
      { role: "system", content: prompt(setup, body.clock) },
      { role: "user", content: `<staff_message>\n${message}\n</staff_message>` },
    ],
  });
  if ("failed" in answer) return answer.failed;
  const { data, ms } = answer;
  try {
    const raw = JSON.parse(data.choices[0].message.content);
    if (typeof raw?.event !== "string") throw new Error("shape");
    return NextResponse.json({ raw, model: data.model ?? model, ms, cost: data.usage?.cost ?? null });
  } catch {
    return fail(502, "The AI gave an answer that could not be used. Try again, or fill in the form by hand.");
  }
}
