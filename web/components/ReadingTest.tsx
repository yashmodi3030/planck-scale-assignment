"use client";
import { useEffect, useRef, useState } from "react";
import { CASES, CLOCK, type Case } from "@/evals/cases";
import { TEST_MODELS } from "@/evals/models";
import { rules } from "@/evals/rules";
import { score, type Result } from "@/evals/score";

type Line = { c: Case; result: Result | null; error: string };
type Run = { reader: string; split: Case["split"]; lines: Line[]; cost: number; ms: number[] };
const RULES = "Keyword rules, no AI";

export function ReadingTest() {
  const [split, setSplit] = useState<Case["split"]>("practice");
  const [reader, setReader] = useState(RULES);
  const [runs, setRuns] = useState<Run[]>([]);
  const [busy, setBusy] = useState(0);
  const [connected, setConnected] = useState(false);
  const stop = useRef(false);
  useEffect(() => {
    fetch("/api/openrouter/status").then((r) => r.json()).then((a) => setConnected(a.connected), () => {});
    return () => { stop.current = true; };
  }, []);

  const start = async () => {
    const cases = CASES.filter((c) => c.split === split);
    const run: Run = { reader, split, lines: [], cost: 0, ms: [] };
    if (reader === RULES) run.lines = cases.map((c) => ({ c, result: score(c, rules(c.setup, c.message)), error: "" }));
    else {
      const todo = cases.map((c, i) => [c, i] as const);
      stop.current = false;
      setBusy(todo.length);
      await Promise.all([1, 2, 3, 4].map(async () => {
        for (let next; !stop.current && (next = todo.shift()); setBusy((n) => n - 1)) {
          const [c, i] = next;
          try {
            const r = await fetch("/api/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: c.message, clock: CLOCK, setup: c.setup, model: reader }) });
            const d = await r.json();
            if (r.ok) { run.cost += d.cost ?? 0; run.ms.push(d.ms); }
            if (r.status === 401 || r.status === 402) stop.current = true;
            run.lines[i] = { c, result: r.ok ? score(c, d.raw) : null, error: r.ok ? "" : d.error };
          } catch {
            run.lines[i] = { c, result: null, error: "No answer" };
          }
        }
      }));
      setBusy(0);
      run.lines = cases.map((c, i) => run.lines[i] ?? { c, result: null, error: "Not run" });
    }
    setRuns((all) => [run, ...all]);
  };

  return (
    <>
      <form className="actions" onSubmit={(e) => { e.preventDefault(); void start(); }}>
        <label>Messages
          <select value={split} onChange={(e) => setSplit(e.target.value as Case["split"])}>
            {(["practice", "unseen"] as const).map((s) => <option key={s} value={s}>{s === "practice" ? "Practice" : "Unseen"}, {CASES.filter((c) => c.split === s).length}</option>)}
          </select>
        </label>
        <label>Read by
          <select value={reader} onChange={(e) => setReader(e.target.value)}>
            {[RULES, ...TEST_MODELS].map((m) => <option key={m} disabled={m !== RULES && !connected}>{m}</option>)}
          </select>
        </label>
        <button className="button" type="submit" disabled={busy > 0}>{busy ? `${busy} left` : "Run the test"}</button>
      </form>
      {!connected && <p className="hint">Connect OpenRouter on the desk to test AI models. A run uses your own credit.</p>}
      <div className="wide">
        {runs.map((r, i) => {
          const done = r.lines.filter((l) => l.result);
          const right = done.filter((l) => l.result!.right).length;
          const unsafe = done.filter((l) => l.result!.unsafe).length;
          return (
            <section key={runs.length - i}>
              <h2>{r.reader}, {r.split}</h2>
              <p data-summary>
                {right} of {r.lines.length} forms fully right, {unsafe} accepted something false{done.length < r.lines.length ? `, ${r.lines.length - done.length} got no answer` : ""}
                {r.ms.length ? `. Middle time ${([...r.ms].sort((a, b) => a - b)[r.ms.length >> 1] / 1000).toFixed(1)} s, cost $${r.cost.toFixed(4)}` : ""}.
              </p>
              <table className="scores">
                <thead><tr><th>Message</th><th>What went wrong</th></tr></thead>
                <tbody>
                  {r.lines.filter((l) => !l.result?.right).map((l) => (
                    <tr key={l.c.message}><td>{l.c.message}</td><td className={l.result?.unsafe ? "warn" : ""}>{l.result ? l.result.wrong.join("; ") : l.error}</td></tr>
                  ))}
                </tbody>
              </table>
            </section>
          );
        })}
      </div>
    </>
  );
}
