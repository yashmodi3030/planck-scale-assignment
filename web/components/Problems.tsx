"use client";
import { describe, setupOf, touches, when, type Blocker, type State } from "@/lib/core";
import type { Dispatch } from "./Desk";

export function Problems({ blockers, state, now, dispatch }: { blockers: Blocker[]; state: State; now: number; dispatch: Dispatch }) {
  if (!blockers.length) return null;
  const setup = setupOf(state);
  const { item, items } = setup.words;
  return (
    <section className="problems">
      <h2>Open problems</h2>
      <ul>
        {blockers.map((b) => {
          const n = state.reports.filter((r) => touches(setup, b, r)).length;
          return (
            <li key={b.id}>
              <h3>{describe(setup, b)}</h3>
              <p>
                {b.backAt === null ? "No time yet." : b.backAt > now ? `Expected back ${when(b.backAt, now)}.` : `Was expected back ${when(b.backAt, now)}. Check again.`} Holding {n} {n === 1 ? item : items}.
              </p>
              <p><b>{setup.kinds[b.kind].owner}:</b> {setup.kinds[b.kind].next}.</p>
              {b.quote && <blockquote>{b.quote}</blockquote>}
              <button className="button light" onClick={() => dispatch({ type: "clear", blockerId: b.id, readByAi: false })}>Mark as solved</button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
