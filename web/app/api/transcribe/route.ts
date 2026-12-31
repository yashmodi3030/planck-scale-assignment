import { NextResponse, type NextRequest } from "next/server";
import { callOpenRouter, fail, VOICE_MODEL } from "@/lib/openrouter";

const MAX = 3_000_000; // base64 characters, far more than the 60 seconds the recorder allows

export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX + 1000) return fail(413, "That recording is too long. Keep it under a minute.");
  const body = await req.json().catch(() => null);
  if (typeof body?.audio !== "string" || !body.audio || body.audio.length > MAX || !/^[A-Za-z0-9+/]+=*$/.test(body.audio)) return fail(400, "The recording could not be used. Record it again.");
  if (!["webm", "m4a", "ogg", "wav", "mp3"].includes(body.format)) return fail(400, "This browser records in a format that cannot be read. Type the message instead.");

  const answer = await callOpenRouter("/api/v1/audio/transcriptions", {
    model: VOICE_MODEL,
    input_audio: { data: body.audio, format: body.format },
    provider: { data_collection: "deny" },
  });
  if ("failed" in answer) return answer.failed;
  const text = typeof answer.data.text === "string" ? answer.data.text.trim().slice(0, 1000) : "";
  if (!text) return fail(422, "No words were heard. Record it again, closer to the phone.");
  return NextResponse.json({ text, cost: answer.data.usage?.cost ?? null });
}
