import type { NextRequest } from "next/server";

/** The address the browser used, also behind a hosting proxy. */
export const origin = (req: NextRequest) =>
  `${req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "")}://${req.headers.get("host")}`;
