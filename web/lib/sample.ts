// An invented day at an invented business. Times are set around the moment it is loaded.
import { MIN, type State } from "./core";
import type { Setup } from "./setup";

export const emptyDay = (setup: Setup, now: number): State => ({ setup: setup.id, sample: false, blockers: [], reports: [], history: [{ at: now, text: "Empty day started", by: "Desk" }] });

export function sampleDay(setup: Setup, now: number): State {
  const base = Math.ceil(now / (5 * MIN)) * 5 * MIN;
  return {
    setup: setup.id,
    sample: true,
    blockers: [],
    history: [{ at: now, text: "Sample day loaded", by: "Desk" }],
    reports: setup.sample.map(([id, customer, work, station, stage, dueIn, lang, need]) => ({
      id: `${setup.words.prefix}-${id}`, customer, work, station, stage, lang,
      promisedAt: base + dueIn * MIN,
      promiseKind: "report",
      need: need === undefined ? null : need === "waiting" ? { kind: "waiting" } : { kind: "by", at: base + need * MIN },
      told: [],
      readyAt: null,
    })),
  };
}
