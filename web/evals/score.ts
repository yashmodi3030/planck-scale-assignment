import { checkReading, type RawReading } from "../lib/reading";
import { SETUPS } from "../lib/setups";
import { CLOCK, type Case } from "./cases";

const at = (text: string) => {
  const [, day, h, m] = /^(?:\+(\d) )?(\d\d):(\d\d)$/.exec(text)!;
  return new Date(2026, 11, 31 + Number(day ?? 0), Number(h), Number(m)).getTime();
};
export const NOW = at(CLOCK);
export type Result = { right: boolean; unsafe: boolean; wrong: string[]; notes: string[] };

/**
 * right: every field of the form is what a careful person would enter.
 * unsafe: the form accepted something false (a wrong station, number or time, or a problem that is not there).
 * A field left empty is only unhelpful, because the person is asked to fill it.
 */
export function score(c: Case, raw: RawReading): Result {
  const setup = SETUPS[c.setup];
  const got = checkReading(setup, raw, c.message, NOW);
  const { want } = c;
  const wrong: string[] = [];
  let unsafe = false;
  const miss = (what: string, isUnsafe: boolean) => { wrong.push(what); unsafe ||= isUnsafe; };

  if (got.event !== want.event) miss(`${got.event}, should be ${want.event}`, got.event !== "other");
  else if (want.event !== "other") {
    // The form ignores the station for causes that hold up everything or only listed numbers.
    const uses = want.event === "cleared" || setup.kinds[got.kind].scope === "station";
    const station = uses ? got.station : null;
    if (station !== (want.station ?? null)) miss(`station ${station ?? "empty"}, should be ${want.station ?? "empty"}`, station !== null);
    if (want.event === "blocked") {
      if (!want.kind!.includes(got.kind)) miss(`cause ${got.kind}, should be ${want.kind!.join(" or ")}`, false);
      const ids = (want.ids ?? []).map((n) => `${setup.words.prefix}-${n}`);
      if ([...got.reportIds].sort().join() !== ids.sort().join()) miss(`numbers ${got.reportIds.join(" ") || "empty"}`, got.reportIds.some((i) => !ids.includes(i)));
      const back = want.back ? at(want.back) : null;
      if (got.backAt !== back) miss(`time ${got.backAt ? new Date(got.backAt).toLocaleString("en-IN", { weekday: "short", hour: "numeric", minute: "2-digit" }) : "empty"}, should be ${want.back ?? "empty"}`, got.backAt !== null);
    }
  }
  return { right: !wrong.length, unsafe, wrong, notes: got.notes };
}
