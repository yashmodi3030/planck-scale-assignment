import { NextResponse } from "next/server";
import { KEY_COOKIE } from "@/lib/openrouter";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(KEY_COOKIE);
  return res;
}
