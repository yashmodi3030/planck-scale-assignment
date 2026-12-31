// Creates .env.local with a random secret. Never overwrites an existing file.
import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
try {
  writeFileSync(".env.local", `SESSION_SECRET=${randomBytes(32).toString("hex")}\n`, { flag: "wx", mode: 0o600 });
  console.log("Created .env.local");
} catch (e) {
  if (e.code !== "EEXIST") throw e;
  console.log(".env.local already exists, left as it is");
}
