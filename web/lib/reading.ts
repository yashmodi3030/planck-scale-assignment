// Checks what the AI says it read. Anything that cannot be proved from the message is dropped, never guessed.
import { KINDS, STATIONS, type KindId, type StationId } from "./lab";
import { MIN, when } from "./core";

export type RawReading = {
  event: "blocked" | "cleared" | "other";
  kind: KindId;
  station: StationId | "none";
  report_numbers: string[];
  quote: string;
  time_quote: string;
  time_means: "works_again" | "help_arrives" | "not_said";
  back_in_minutes: number; // 0 = not said
  back_at_clock: string; // "HH:MM", "" = not said
};
export type Reading = {
  event: "blocked" | "cleared" | "other";
  kind: KindId;
  station: StationId | null;
  reportIds: string[];
  backAt: number | null;
  quote: string | null;
  notes: string[];
};

const plain = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
const within = (part: string, whole: string) => plain(part).length > 0 && plain(whole).includes(plain(part));
const DIGITS = "०१२३४५६७८९";
const numbers = (s: string) => (s.replace(/[०-९]/g, (d) => String(DIGITS.indexOf(d))).match(/\d+(\.\d+)?/g) ?? []).map(Number);

function backTime(raw: RawReading, now: number): number | null {
  const nums = numbers(raw.time_quote);
  const m = raw.back_in_minutes;
  if (m > 0 && m <= 48 * 60) {
    const fits = !nums.length || nums.some((n) => m === n || Math.abs(m - n * 60) <= 30) || m === nums[0] * 60 + nums[1];
    return fits ? now + m * MIN : null;
  }
  const hit = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(raw.back_at_clock);
  if (!hit) return null;
  const hour = Number(hit[1]);
  // "paune 5" is 4:45, so the spoken number may be one more than the hour.
  const spoken = nums.some((n) => Math.floor(n) % 12 === hour % 12 || (Math.floor(n) % 12 === (hour + 1) % 12 && Number(hit[2]) === 45));
  if (nums.length && !spoken) return null;
  const t = new Date(now).setHours(hour, Number(hit[2]), 0, 0);
  if (t > now) return t;
  return new Date(t).setDate(new Date(t).getDate() + 1);
}

export function checkReading(raw: RawReading, message: string, now: number): Reading {
  const notes: string[] = [];
  const nothing: Reading = { event: "other", kind: "unknown", station: null, reportIds: [], backAt: null, quote: null, notes };
  if (raw.event !== "blocked" && raw.event !== "cleared") return nothing;
  if (!within(raw.quote ?? "", message)) {
    notes.push("The AI could not point to the words it relied on, so its answer was not used.");
    return nothing;
  }
  const kind = raw.kind in KINDS ? raw.kind : "unknown";
  const station = raw.station in STATIONS ? (raw.station as StationId) : null;

  const said = numbers(message).map(String);
  const digits = (raw.report_numbers ?? []).map((n) => String(n).replace(/\D/g, ""));
  const reportIds = [...new Set(digits.filter((d) => said.includes(d)))].map((d) => `R-${d}`);
  if (reportIds.length < new Set(digits).size) notes.push("A report number was not in the message, so it was left out.");

  let backAt: number | null = null;
  if (raw.event === "blocked" && (raw.back_in_minutes > 0 || raw.back_at_clock)) {
    if (within(raw.time_quote ?? "", message)) backAt = backTime(raw, now);
    if (backAt !== null && raw.time_means !== "works_again") {
      // Help arriving is not the machine working. Turning one into the other gives patients a time the lab cannot keep.
      notes.push(`Help is expected ${when(backAt, now)}, but the message does not say when work can restart. Leave the time empty to promise patients an update, or enter your own estimate.`);
      backAt = null;
    } else if (backAt === null) notes.push("The time could not be matched to the message. Set it yourself if you know it.");
  }
  if (raw.event === "blocked" && KINDS[kind].scope === "station" && !station && !reportIds.length)
    notes.push("The message does not say which machine or lab. Choose it below.");
  return { event: raw.event, kind, station, reportIds, backAt, quote: raw.quote.trim(), notes };
}
