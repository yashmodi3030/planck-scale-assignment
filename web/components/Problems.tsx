"use client";
import { describe, touches, when, type Blocker, type State } from "@/lib/core";
import { KINDS } from "@/lib/lab";
import type { Dispatch } from "./Desk";

export function Problems({ blockers, state, now, dispatch }: { blockers: Blocker[]; state: State; now: number; dispatch: Dispatch }) {
  if (!blockers.length) return null;
  return (
    <section className="problems">
      <h2>Open problems</h2>
      <ul>
        {blockers.map((b) => {
          const n = state.reports.filter((r) => touches(b, r)).length;
          return (
            <li key={b.id}>
              <h3>{describe(b)}</h3>
              <p>
                {b.backAt === null ? "No time yet." : b.backAt > now ? `Expected back ${when(b.backAt, now)}.` : `Was expected back ${when(b.backAt, now)}. Check again.`} Holding {n} report{n === 1 ? "" : "s"}.
              </p>
              <p><b>{KINDS[b.kind].owner}:</b> {KINDS[b.kind].next}.</p>
              {b.quote && <blockquote>{b.quote}</blockquote>}
              <button className="button light" onClick={() => dispatch({ type: "clear", blockerId: b.id, readByAi: false })}>Mark as solved</button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
