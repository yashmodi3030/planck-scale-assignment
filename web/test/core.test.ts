import { expect, test } from "vitest";
import { act, board, clock, draft, look, MIN, toldInTime, type BlockInput, type State } from "../lib/core";
import { sampleDay } from "../lib/sample";
import { lab } from "../lib/setups/lab";

const now = new Date(2026, 11, 31, 14, 0).getTime();
const chemDown: BlockInput = { kind: "machine", station: "chem", reportIds: [], quote: null, backAt: now + 120 * MIN };
const block = (s: State, b: Partial<BlockInput>, t = now) => act(s, { type: "block", readByAi: false, ...chemDown, ...b }, t);
const of = (s: State, id: string, t = now) => look(s, s.reports.find((r) => r.id === id)!, t);

test("the sample day starts with only the one overdue report needing a message", () => {
  expect(board(sampleDay(lab, now), now).filter((l) => l.needsMessage).map((l) => l.report.id)).toEqual(["R-1033"]);
});

test("a machine stop touches its own open reports and no others", () => {
  const s = block(sampleDay(lab, now), {});
  const held = board(s, now).filter((l) => l.blocker);
  expect(held.length).toBe(9);
  expect(held.every((l) => l.report.station === "chem")).toBe(true);
  // back at 4:00, queued report needs 60 + 15 minutes
  expect(clock(of(s, "R-1036").expected!)).toBe("5:15 pm");
  expect(clock(of(s, "R-1036").suggested.at)).toBe("5:30 pm");
});

test("a doctor away holds only the sign-off, the machine keeps running", () => {
  const s = block(sampleDay(lab, now), { kind: "signoff", station: null, backAt: now + 60 * MIN });
  expect(clock(of(s, "R-1031").expected!)).toBe("3:15 pm"); // finished, waits for the doctor
  expect(clock(of(s, "R-1036").expected!)).toBe("3:15 pm"); // 60 minutes on the machine meanwhile
  expect(clock(of(s, "R-1042").expected!)).toBe("3:30 pm"); // 75 minutes, longer than the doctor is away
});

test("doctor visits before the new time come first, then people waiting here", () => {
  const top = board(block(sampleDay(lab, now), {}), now).slice(0, 4).map((l) => l.report.id);
  expect(top).toEqual(["R-1039", "R-1034", "R-1033", "R-1036"]);
});

test("with no return time the patient is promised an update, never a report time", () => {
  let s = block(sampleDay(lab, now), { backAt: null });
  const l = of(s, "R-1036");
  expect(l.suggested.kind).toBe("update");
  s = act(s, { type: "tell", reportId: "R-1036", next: l.suggested.at, text: draft(lab, l, now) }, now);
  expect(s.reports.find((r) => r.id === "R-1036")!.promiseKind).toBe("update");
  expect(of(s, "R-1036").needsMessage).toBe(false);
  expect(of(block(s, {}), "R-1036").why).toBe("A real time is now known");
  expect(of(s, "R-1036", l.suggested.at + 1).status).toBe("late");
});

test("an approved message must carry the new time and a time in the future", () => {
  const s = block(sampleDay(lab, now), {});
  const l = of(s, "R-1036");
  expect(() => act(s, { type: "tell", reportId: "R-1036", next: l.suggested.at, text: "Your report is late" }, now)).toThrow(/5:30 pm/);
  expect(() => act(s, { type: "tell", reportId: "R-1036", next: now - 1, text: clock(now - 1) }, now)).toThrow(/later than now/);
});

test("drafts carry the time and never the test name, in every language", () => {
  const s = block(sampleDay(lab, now), {});
  for (const l of board(s, now).filter((x) => x.needsMessage)) {
    expect(draft(lab, l, now)).toContain(clock(l.suggested.at));
    expect(draft(lab, l, now)).not.toContain(l.report.work);
  }
});

test("a second message about the same machine updates the problem", () => {
  const s = block(block(sampleDay(lab, now), { backAt: null }), {});
  expect(s.blockers.length).toBe(1);
  expect(s.blockers[0].backAt).toBe(chemDown.backAt);
});

test("bad input is refused", () => {
  const s = sampleDay(lab, now);
  expect(() => block(s, { station: null })).toThrow(/Choose the machine/);
  expect(() => block(s, { kind: "sample" })).toThrow(/report number/);
  expect(() => block(s, { reportIds: ["R-9999"] })).toThrow(/R-9999/);
  expect(() => block(s, { backAt: now - MIN })).toThrow(/already passed/);
  const done = act(s, { type: "ready", reportId: "R-1036" }, now);
  expect(() => act(done, { type: "ready", reportId: "R-1036" }, now)).toThrow(/already ready/);
});

test("told in time counts only patients who heard before their first promised time", () => {
  let s = block(sampleDay(lab, now), {});
  for (const id of ["R-1033", "R-1036"]) {
    const l = of(s, id);
    s = act(s, { type: "tell", reportId: id, next: l.suggested.at, text: draft(lab, l, now) }, now);
  }
  expect(toldInTime(s, now)).toEqual({ slipped: 2, inTime: 1 }); // 1033 was already late
});
