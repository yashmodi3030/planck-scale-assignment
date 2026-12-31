// What one business type must describe. The rules in core.ts know nothing about any industry.
import type { RawReading } from "./reading";

export type Lang = "en" | "hi" | "hinglish";
export const LANGS: Record<Lang, string> = { en: "English", hi: "Hindi", hinglish: "Hinglish" };
type Words = Record<Lang, string>;

export type Kind = {
  name: string;
  /** What it holds up: work at one station, only the numbers listed, or everything. */
  scope: "station" | "reports" | "all";
  owner: string;
  next: string;
  reason: Words;
  /** Nothing moves until the customer does something, so no ready time can be given. */
  needsCustomer?: true;
  /** Only the last check waits. Work before it carries on. */
  finalOnly?: true;
};
export type Station = { name: string; short: string; minutes: number; color: string };
export type Phrases = {
  open: (name: string, id: string) => string;
  willMiss: (old: string) => string;
  missed: (old: string) => string;
  reason: (why: string) => string;
  contact: string;
  newTime: (time: string) => string;
  update: (time: string) => string;
};
/** number, customer, work, station, stage, minutes until due, language, needs it by (minutes) or is waiting here */
export type SampleRow = [number, string, string, string, "queued" | "running" | "signoff", number, Lang, (number | "waiting")?];

export type Setup = {
  id: string;
  business: string;
  type: string;
  words: { item: string; items: string; person: string; people: string; prefix: string; number: string; work: string; station: string };
  marker: "tube" | "tag";
  finalMinutes: number;
  finalName: string;
  stations: Record<string, Station>;
  kinds: Record<string, Kind>;
  need: { by: string; waiting: string };
  phrases: Record<Lang, Phrases>;
  examples: string[];
  /** The saved AI answer to the first example, for the tutorial. */
  practice: RawReading;
  sample: SampleRow[];
};
