import { expect, test } from "vitest";
import { clock, MIN } from "../lib/core";
import { checkReading, type RawReading } from "../lib/reading";
import { lab } from "../lib/setups/lab";

const now = new Date(2026, 11, 31, 14, 0).getTime();
const raw = (r: Partial<RawReading>): RawReading => ({ event: "blocked", kind: "machine", station: "chem", report_numbers: [], quote: "", time_quote: "", time_means: "works_again", back_in_minutes: 0, back_at_clock: "", ...r });

test("a supported reading passes whole", () => {
  const m = "Biochem analyser band ho gaya, 2 ghante mein theek hoga";
  const r = checkReading(lab, raw({ quote: "biochem analyser band ho gaya", time_quote: "2 ghante mein", back_in_minutes: 120 }), m, now);
  expect(r).toMatchObject({ event: "blocked", station: "chem", backAt: now + 120 * MIN, notes: [] });
});
test("an engineer arriving is not the machine working", () => {
  const m = "Biochem band hai, engineer 2 ghante mein aayega";
  const r = checkReading(lab, raw({ quote: "Biochem band hai", time_quote: "2 ghante mein", time_means: "help_arrives", back_in_minutes: 120 }), m, now);
  expect(r.backAt).toBeNull();
  expect(r.notes[0]).toMatch(/Help is expected 4:00 pm/);
});
test("an invented quote throws the whole answer away", () => {
  const r = checkReading(lab, raw({ quote: "machine exploded" }), "Aaj lunch kaun la raha hai?", now);
  expect(r.event).toBe("other");
  expect(r.notes.length).toBe(1);
});
test("an invented or mismatched time is dropped, the rest kept", () => {
  const m = "Biochem band hai, 5 baje tak theek hoga";
  const invented = checkReading(lab, raw({ quote: "Biochem band hai", time_quote: "in 3 hours", back_in_minutes: 180 }), m, now);
  const wrong = checkReading(lab, raw({ quote: "Biochem band hai", time_quote: "5 baje tak", back_at_clock: "19:00" }), m, now);
  for (const r of [invented, wrong]) expect(r).toMatchObject({ event: "blocked", backAt: null });
  const right = checkReading(lab, raw({ quote: "Biochem band hai", time_quote: "5 baje tak", back_at_clock: "17:00" }), m, now);
  expect(clock(right.backAt!)).toBe("5:00 pm");
});
test("spoken times: paune, dedh, Hindi digits, tomorrow", () => {
  const t = (time_quote: string, x: Partial<RawReading>) => checkReading(lab, raw({ quote: "band hai", time_quote, ...x }), `band hai ${time_quote}`, now).backAt;
  expect(clock(t("paune 5 baje", { back_at_clock: "16:45" })!)).toBe("4:45 pm");
  expect(t("dedh ghanta", { back_in_minutes: 90 })).toBe(now + 90 * MIN);
  expect(t("२ घंटे", { back_in_minutes: 120 })).toBe(now + 120 * MIN);
  expect(t("kal subah 10 baje", { back_at_clock: "10:00" })).toBe(now + 20 * 60 * MIN);
});
test("report numbers must be in the message", () => {
  const r = checkReading(lab, raw({ kind: "sample", station: "none", quote: "sample clot ho gaya", report_numbers: ["R-1042", "1099"] }), "R-1042 ka sample clot ho gaya", now);
  expect(r.reportIds).toEqual(["R-1042"]);
  expect(r.notes.length).toBe(1);
});
test("a missing machine is asked for, not guessed", () => {
  expect(checkReading(lab, raw({ station: "none", quote: "machine band hai" }), "machine band hai", now).notes[0]).toMatch(/does not say which/);
});
test("a time given two ways: the one that matches the words is used, a real disagreement uses neither", () => {
  const t = (time_quote: string, x: Partial<RawReading>) => checkReading(lab, raw({ quote: "band hai", time_quote, ...x }), `band hai ${time_quote}`, now).backAt;
  expect(clock(t("4 baje tak", { back_in_minutes: 120, back_at_clock: "16:00" })!)).toBe("4:00 pm");
  expect(clock(t("5:30 tak", { back_in_minutes: 210, back_at_clock: "17:30" })!)).toBe("5:30 pm");
  expect(t("4 baje tak", { back_in_minutes: 240, back_at_clock: "16:00" })).toBeNull();
});
