import { expect, test } from "vitest";
import { act, board, draft, MIN, type Action } from "../lib/core";
import { checkReading } from "../lib/reading";
import { sampleDay } from "../lib/sample";
import { SETUPS } from "../lib/setups";
import { resumeAt, STEPS } from "../lib/tour";

test("the tutorial can be finished in every setup, at any hour", () => {
  for (const setup of Object.values(SETUPS))
    for (let h = 0; h < 24; h++) {
      const now = new Date(2027, 0, 1, h, 7).getTime();
      const r = checkReading(setup, setup.practice, setup.examples[0], now);
      expect(r).toMatchObject({ event: "blocked", kind: "machine", backAt: now + 120 * MIN, notes: [] });
      let s = sampleDay(setup, now);
      const before = board(s, now).filter((l) => l.needsMessage).length;
      const go = (a: Action) => (s = act(s, a, now));
      go({ type: "block", readByAi: true, ...r });
      const first = board(s, now)[0];
      expect(board(s, now).filter((l) => l.needsMessage).length).toBeGreaterThan(before + 1);
      go({ type: "tell", reportId: first.report.id, next: first.suggested.at, text: draft(setup, first, now) });
      const ok = board(s, now).find((l) => l.status === "ok")!;
      go({ type: "ready", reportId: ok.report.id });
      go({ type: "clear", blockerId: 1, readByAi: false });
    }
});

test("every step has a way on, and a reload never lands on a lost form", () => {
  for (const [i, s] of STEPS.entries()) {
    expect(Boolean(s.done) !== Boolean(s.button)).toBe(true);
    expect(STEPS[resumeAt(i)].resume).toBeUndefined();
  }
});
