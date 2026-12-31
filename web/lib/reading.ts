// Checks what the AI says it read. Anything that cannot be proved from the message is dropped, never guessed.
import { MIN, when } from "./core";
import type { Setup } from "./setup";

export type RawReading = {
  event: "blocked" | "cleared" | "other";
  kind: string;
  station: string;
  report_numbers: string[];
  quote: string;
  time_quote: string;
  time_means: "works_again" | "help_arrives" | "not_said";
  back_in_minutes: number; // 0 = not said
  back_at_clock: string; // "HH:MM", "" = not said
};
export type Reading = {
  event: "blocked" | "cleared" | "other";
  kind: string;
  station: string | null;
  reportIds: string[];
  backAt: number | null;
  quote: string | null;
  notes: string[];
};

const plain = (s: string) => s.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
const within = (part: string, whole: string) => plain(part).length > 0 && plain(whole).includes(plain(part));
const DIGITS = "०१२३४५६७८९";
const numbers = (s: string) => (s.replace(/[०-९]/g, (d) => String(DIGITS.indexOf(d))).match(/\d+(\.\d+)?/g) ?? []).map(Number);

function fromMinutes(raw: RawReading, nums: number[], now: number): number | null {
  const m = raw.back_in_minutes;
  if (!(m > 0 && m <= 48 * 60)) return null;
  const fits = !nums.length || nums.some((n) => m === n || Math.abs(m - n * 60) <= 30) || m === nums[0] * 60 + nums[1];
  return fits ? now + m * MIN : null;
}
function fromClock(raw: RawReading, nums: number[], now: number): number | null {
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
/** Some models fill both forms of the time. Each is checked alone; if both pass and disagree, neither is used. */
function backTime(raw: RawReading, now: number): number | null {
  const nums = numbers(raw.time_quote);
  const a = fromMinutes(raw, nums, now);
  const b = fromClock(raw, nums, now);
  return a !== null && b !== null && Math.abs(a - b) > 5 * MIN ? null : (b ?? a);
}

export function checkReading(setup: Setup, raw: RawReading, message: string, now: number): Reading {
  const notes: string[] = [];
  const nothing: Reading = { event: "other", kind: "unknown", station: null, reportIds: [], backAt: null, quote: null, notes };
  if (raw.event !== "blocked" && raw.event !== "cleared") return nothing;
  if (!within(raw.quote ?? "", message)) {
    notes.push("The AI could not point to the words it relied on, so its answer was not used.");
    return nothing;
  }
  const kind = Object.hasOwn(setup.kinds, raw.kind) ? raw.kind : "unknown";
  const station = Object.hasOwn(setup.stations, raw.station) ? raw.station : null;

  const said = numbers(message).map(String);
  const digits = (raw.report_numbers ?? []).map((n) => String(n).replace(/\D/g, ""));
  const reportIds = [...new Set(digits.filter((d) => said.includes(d)))].map((d) => `${setup.words.prefix}-${d}`);
  if (reportIds.length < new Set(digits).size) notes.push(`A ${setup.words.number.toLowerCase()} was not in the message, so it was left out.`);

  let backAt: number | null = null;
  if (raw.event === "blocked" && (raw.back_in_minutes > 0 || raw.back_at_clock)) {
    if (within(raw.time_quote ?? "", message)) backAt = backTime(raw, now);
    if (backAt !== null && raw.time_means !== "works_again") {
      // Help arriving is not work restarting. Turning one into the other gives people a time the business cannot keep.
      notes.push(`Help is expected ${when(backAt, now)}, but the message does not say when work can restart. Leave the time empty to promise an update, or enter your own estimate.`);
      backAt = null;
    } else if (backAt === null) notes.push("The time could not be matched to the message. Set it yourself if you know it.");
  }
  if (raw.event === "blocked" && setup.kinds[kind].scope === "station" && !station && !reportIds.length)
    notes.push(`The message does not say which ${setup.words.station.toLowerCase()}. Choose it below.`);
  return { event: raw.event, kind, station, reportIds, backAt, quote: raw.quote.trim(), notes };
}
