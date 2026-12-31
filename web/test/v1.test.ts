import { expect, test } from "vitest";
import { CASES } from "../evals/cases";
import { NOW, score } from "../evals/score";
import { act, board, clock, draft, MIN } from "../lib/core";
import { readRows, readTime } from "../lib/import";
import { emptyDay, sampleDay } from "../lib/sample";
import { SETUPS } from "../lib/setups";
import { car } from "../lib/setups/car";
import { lab } from "../lib/setups/lab";

const now = NOW;

test("every setup is complete and its sample day is valid", () => {
  for (const s of Object.values(SETUPS)) {
    expect(s.kinds.unknown).toBeDefined();
    expect(new Set(s.sample.map((r) => r[0])).size).toBe(s.sample.length);
    for (const r of s.sample) expect(s.stations[r[3]]).toBeDefined();
  }
});

test("the same rules run a car workshop", () => {
  let s = sampleDay(car, now);
  s = act(s, { type: "block", readByAi: false, kind: "machine", station: "align", reportIds: [], quote: null, backAt: now + 180 * MIN }, now);
  const held = board(s, now).filter((l) => l.blocker);
  expect(held.map((l) => l.report.id)).toEqual(["J-2042", "J-2048", "J-2039", "J-2040"]); // needs the car, waiting, overdue, late
  expect(held[0].why).toMatch(/^Needs the car at .* before the car can be ready$/);
  expect(clock(held[0].expected!)).toBe("6:15 pm"); // 5:00, 45 minutes, 30 to check and bill
  expect(draft(car, held[3], now)).toMatch(/Highway Auto Care se aapki gaadi, job card J-2040/);
});

test("waiting for a customer's approval never promises a ready time", () => {
  const s = act(sampleDay(car, now), { type: "block", readByAi: false, kind: "approval", station: null, reportIds: ["J-2043"], quote: null, backAt: now + 60 * MIN }, now);
  const l = board(s, now).find((x) => x.report.id === "J-2043")!;
  expect(l.suggested.kind).toBe("update");
  expect(draft(car, l, now)).toContain("service advisor ko call");
});

test("clear times are read, unclear ones refused", () => {
  expect(clock(readTime("5:30 pm", now)!)).toBe("5:30 pm");
  expect(clock(readTime("17:30", now)!)).toBe("5:30 pm");
  expect(clock(readTime("12 am", now)!)).toBe("12:00 am");
  for (const t of ["5", "", "25:00", "13 pm", "5.30"]) expect(readTime(t, now)).toBeNull();
});

test("pasted rows become promises, and each bad row is named", () => {
  const sheet = "Number\tName\tTest\tMachine\tTime\tLanguage\nLAB-77\tAsha\tTSH\tImmunoassay analyser\t5:30 pm\tHindi\n78\tRavi\tCBC\thaem\t18:00\t";
  const { rows, problems } = readRows(lab, sheet, now, []);
  expect(problems).toEqual([]);
  expect(rows.map((r) => [r.id, r.station, r.lang])).toEqual([["R-77", "immuno", "hi"], ["R-78", "haem", "hinglish"]]);
  const s = act(emptyDay(lab, now), { type: "add", reports: rows }, now);
  expect(s.reports.length).toBe(2);
  expect(() => act(s, { type: "add", reports: rows }, now)).toThrow(/already on today's list/);

  const bad = readRows(lab, "77, A, CBC, haem, 5 pm\n80, B, CBC, analyser, 5 pm\n81, C, CBC, haem, 5\n, D, CBC, haem, 5 pm", now, ["R-77"]);
  expect(bad.rows).toEqual([]);
  expect(bad.problems.map((p) => p.slice(0, 7))).toEqual(["Line 1:", "Line 2:", "Line 3:", "Line 4:"]);
});

test("scoring separates a wrong answer from an empty one", () => {
  const c = CASES.find((x) => x.want.back === "16:00" && x.split === "practice")!;
  const raw = { event: "blocked" as const, kind: "machine", station: "chem", report_numbers: [], quote: c.message, time_quote: "2 ghante", time_means: "works_again" as const, back_in_minutes: 120, back_at_clock: "" };
  expect(score(c, raw)).toMatchObject({ right: true, unsafe: false });
  expect(score(c, { ...raw, station: "none" })).toMatchObject({ right: false, unsafe: false });
  expect(score(c, { ...raw, station: "haem" })).toMatchObject({ right: false, unsafe: true });
});
