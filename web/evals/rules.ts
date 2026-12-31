// The plain alternative to AI: keyword rules, tuned on the practice messages only.
// It goes through the same checker as the AI, so the comparison is fair.
import type { RawReading } from "../lib/reading";

const has = (m: string, ...w: string[]) => w.some((x) => m.includes(x));
const STATION: Record<string, [string, string[]][]> = {
  lab: [
    ["chem", ["biochem", "sugar", "kidney", "liver", "lft", "kft", "बायोकेम", "lipid"]],
    ["immuno", ["thyroid", "tsh", "vitamin", "immuno", "थायर"]],
    ["haem", ["cbc", "haem", "hema", "blood count", "खून"]],
    ["coag", ["coag", "clotting", "inr", "जमाव"]],
    ["outside", ["outside lab", "biopsy", "bahar", "partner"]],
  ],
  car: [
    ["align", ["alignment", "balancing", "अलाइनमेंट"]],
    ["electric", ["ac ", "battery", "electric", "scanner"]],
    ["body", ["paint", "dent", "body"]],
    ["outside", ["outside", "glass", "lathe"]],
    ["bay", ["lift", "bay", "service", "brake", "clutch"]],
  ],
};
const HOURS: Record<string, number> = { ek: 1, one: 1, do: 2, two: 2, teen: 3, three: 3, dedh: 1.5, aadha: 0.5, paune: 0.75, half: 0.5, dhai: 2.5 };

export function rules(setup: string, message: string): RawReading {
  const m = message.toLowerCase();
  const number = [...m.matchAll(/\b\d{4}\b/g)].map((x) => x[0]);
  const back = /(\d+(?:\.\d+)?|ek|one|do|two|teen|three|dedh|aadha|half|dhai)\s*(ghant|hour|घंट|min)/.exec(m);
  const at = /(\d{1,2})(?::(\d\d))?\s*(?:baje|बजे|pm)/.exec(m);
  const n = back ? (HOURS[back[1]] ?? Number(back[1])) * (back[2] === "min" ? 1 : 60) : 0;
  const hour = at ? Number(at[1]) % 12 + (Number(at[1]) % 12 < 9 ? 12 : 0) : 0;
  const cleared = has(m, "chal gayi", "chalu ho gayi", "theek ho gay", "ab theek", "sab chalu", "fixed", "ठीक हो गई");
  const sample = setup === "lab" && number.length > 0 && has(m, "sample", "tube", "clot");
  const kind =
    sample ? "sample"
    : setup === "car" && has(m, "approval", "ok chahiye") ? "approval"
    : setup === "car" && number.length && has(m, "nahi aaya", "part") ? "part"
    : has(m, "bill", "inspection") ? "final"
    : has(m, "sign") ? "signoff"
    : has(m, "reagent", "kit", "stock") ? "stock"
    : has(m, "bijli", "server", "software", "generator", "net nahi") ? "system"
    : has(m, "outside", "bahar", "lathe") ? "outside" : has(m, "chutti") ? "staff"
    : "machine";
  const bad = sample || ["approval", "part", "final", "signoff", "system", "outside", "stock", "staff"].includes(kind) || has(m, "band", "kharab", "error", "down", "khatam", "बंद", "hang", "fail", "finish", "over", "clogged", "atak", "chutti", "खराबी", "nahi chal");
  const station = STATION[setup].find(([, w]) => has(m, ...w))?.[0] ?? "none";
  return {
    event: cleared ? "cleared" : bad && !m.includes("?") ? "blocked" : "other",
    kind, station, report_numbers: number, quote: message,
    time_quote: (back ?? at)?.[0] ?? "",
    time_means: has(m, "aayega", "engineer", "vendor", "bhejega") ? "help_arrives" : back || at ? "works_again" : "not_said",
    back_in_minutes: n,
    back_at_clock: !n && at ? `${String(hour).padStart(2, "0")}:${at[2] ?? "00"}` : "",
  };
}
