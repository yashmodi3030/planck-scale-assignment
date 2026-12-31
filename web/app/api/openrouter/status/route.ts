import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { MODEL, OPENROUTER, savedKey } from "@/lib/openrouter";

export async function GET() {
  const key = await savedKey();
  return NextResponse.json({
    connected: Boolean(key),
    model: MODEL,
    manageUrl: key ? `${OPENROUTER}/keys/${createHash("sha256").update(key).digest("hex")}` : null,
  });
}
