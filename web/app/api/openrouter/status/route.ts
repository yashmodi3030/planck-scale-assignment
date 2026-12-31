import { NextResponse } from "next/server";
import { MODEL, OPENROUTER, savedKey } from "@/lib/openrouter";

export async function GET() {
  const key = await savedKey();
  return NextResponse.json({
    connected: Boolean(key),
    model: MODEL,
    // The keys list, not /keys/<hash>: that page can be a 404 even for a working key.
    manageUrl: key ? `${OPENROUTER}/keys` : null,
  });
}
