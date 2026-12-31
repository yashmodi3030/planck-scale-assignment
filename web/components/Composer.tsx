"use client";
import { useState } from "react";
import { act, blockProblem, board, describe, openBlockers, setupOf, touches, type BlockInput, type State } from "@/lib/core";
import { checkReading, type RawReading, type Reading } from "@/lib/reading";
import type { Did } from "@/lib/tour";
import type { Ai } from "./AiConnection";
import type { Dispatch } from "./Desk";
import { Recorder } from "./Recorder";
import { fromTimeInput, toTimeInput } from "./time";

type Props = { state: State; now: number; ai: Ai | null; dispatch: Dispatch; onAiLost: () => void; onSaved: (notice: string) => void; tour: ((did: Did) => void) | null };
type Step =
  | { at: "write" }
  | { at: "reading" }
  | { at: "form"; start: BlockInput; notes: string[]; byAi: boolean }
  | { at: "cleared"; reading: Reading }
  | { at: "other"; notes: string[] };
type Cost = { model: string; ms: number; cost: number | null };


export function Composer({ state, now, ai, dispatch, onAiLost, onSaved, tour }: Props) {
  const setup = setupOf(state);
  const [message, setMessage] = useState("");
  const [step, setStep] = useState<Step>({ at: "write" });
  const [error, setError] = useState("");
  const [cost, setCost] = useState<Cost | null>(null);

  const use = (raw: RawReading, asked: number) => {
    const reading = checkReading(setup, raw, message, asked);
    if (reading.event === "other") setStep({ at: "other", notes: reading.notes });
    else if (reading.event === "cleared") setStep({ at: "cleared", reading });
    else setStep({ at: "form", start: reading, notes: reading.notes, byAi: true });
  };
  const read = async () => {
    setError("");
    setCost(null);
    const asked = Date.now();
    if (tour) {
      use(setup.practice, asked);
      return tour("read");
    }
    setStep({ at: "reading" });
    try {
      const r = await fetch("/api/read", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, clock: toTimeInput(asked), setup: setup.id }) });
      const data = await r.json();
      if (!r.ok) {
        if (r.status === 401) onAiLost();
        setError(data.error);
        return setStep({ at: "write" });
      }
      setCost(data);
      use(data.raw, asked);
    } catch {
      setError("The message could not be read. Check your connection, or fill in the form by hand.");
      setStep({ at: "write" });
    }
  };
  const done = (notice: string) => {
    setMessage("");
    setStep({ at: "write" });
    onSaved(notice);
  };
  const byHand = () => { setError(""); setCost(null); setStep({ at: "form", start: { kind: Object.keys(setup.kinds)[0], station: null, reportIds: [], quote: null, backAt: null }, notes: [], byAi: false }); };

  return (
    <section className="composer">
      <h2>What did staff say?</h2>
      <form onSubmit={(e) => { e.preventDefault(); void read(); }}>
        <textarea aria-label="Staff message" rows={3} maxLength={1000} placeholder="Paste a message in Hindi, Hinglish or English" value={message} onChange={(e) => { setMessage(e.target.value); if (step.at !== "reading") setStep({ at: "write" }); }} disabled={step.at === "reading"} />
        {step.at === "write" && !message && (
          <ul className="examples" aria-label="Example messages">
            {setup.examples.map((x) => <li key={x}><button type="button" onClick={() => { setMessage(x); tour?.("picked"); }}>{x}</button></li>)}
          </ul>
        )}
        {error && <p className="warn" role="alert">{error}</p>}
        {(step.at === "write" || step.at === "reading") && (
          <div className="actions">
            <button className="button" type="submit" disabled={!(ai?.connected || tour) || !message.trim() || step.at === "reading"}>{step.at === "reading" ? "Reading" : "Read message"}</button>
            <button className="button light" type="button" onClick={byHand} disabled={step.at === "reading"}>Fill in by hand</button>
            {ai?.connected && <Recorder disabled={step.at === "reading"} onText={(t) => { setError(""); setMessage(t); }} onError={(e, lost) => { setError(e); if (lost) onAiLost(); }} />}
          </div>
        )}
        {step.at === "write" && ai && !ai.connected && !tour && <p className="hint">Connect OpenRouter to have messages read for you. Filling in by hand works without it.</p>}
      </form>
      {step.at === "form" && <BlockForm key={JSON.stringify(step.start)} {...step} state={state} now={now} dispatch={dispatch} onSaved={done} onCancel={() => setStep({ at: "write" })} />}
      {step.at === "cleared" && <Cleared reading={step.reading} state={state} dispatch={dispatch} onSaved={done} onCancel={() => setStep({ at: "write" })} />}
      {step.at === "other" && (
        <div className="answer">
          <p>{step.notes[0] ?? "This does not look like a message about a delay. Nothing was changed."}</p>
          <button className="button light" onClick={byHand}>It is about a delay, fill in by hand</button>
        </div>
      )}
      {cost && step.at !== "write" && step.at !== "reading" && (
        <p className="hint">Read by {cost.model} in {(cost.ms / 1000).toFixed(1)} seconds{typeof cost.cost === "number" ? `, cost $${cost.cost.toFixed(5)}` : ""}.</p>
      )}
    </section>
  );
}

type FormProps = { start: BlockInput; notes: string[]; byAi: boolean; state: State; now: number; dispatch: Dispatch; onSaved: (n: string) => void; onCancel: () => void };

function BlockForm({ start, notes, byAi, state, now, dispatch, onSaved, onCancel }: FormProps) {
  const setup = setupOf(state);
  const { kinds, stations, words } = setup;
  // A problem named after a station ("outside") can only be about that station.
  const own = (k: string) => (Object.hasOwn(stations, k) ? k : null);
  const [kind, setKind] = useState(start.kind);
  const [station, setStation] = useState(start.station ?? own(start.kind) ?? "");
  const [ids, setIds] = useState(start.reportIds.join(", "));
  const [backAt, setBackAt] = useState(start.backAt);
  const [error, setError] = useState("");

  const reportIds = [...new Set((ids.match(/\d+/g) ?? []).map((n) => `${words.prefix}-${n}`))];
  const scope = kinds[kind].scope;
  const input: BlockInput = { kind, station: scope === "station" && station ? station : null, reportIds, quote: start.quote, backAt };
  const problem = blockProblem(state, input, now);
  const touched = problem ? 0 : state.reports.filter((r) => touches(setup, input, r)).length;
  const missing = (s: State) => board(s, now).filter((l) => l.needsMessage).length;
  const extra = problem ? 0 : missing(act(state, { type: "block", readByAi: byAi, ...input }, now)) - missing(state);

  return (
    <form
      className="answer"
      onSubmit={(e) => {
        e.preventDefault();
        const p = dispatch({ type: "block", readByAi: byAi, ...input });
        if (p) setError(p);
        else onSaved(`Saved. ${touched} ${touched === 1 ? `${words.item} is` : `${words.items} are`} held up.`);
      }}
    >
      <h3>{byAi ? "Is this right?" : "What is holding things up?"}</h3>
      {start.quote && <p>Based on: <q>{start.quote}</q></p>}
      {notes.map((n) => <p key={n} className="warn">{n}</p>)}
      <label>
        Problem
        <select value={kind} onChange={(e) => { const k = e.target.value; setKind(k); setStation(own(k) ?? station); }}>
          {Object.entries(kinds).map(([id, k]) => <option key={id} value={id}>{k.name}</option>)}
        </select>
      </label>
      {scope === "station" && (
        <label>
          {words.station}
          <select value={station} onChange={(e) => setStation(e.target.value)}>
            <option value="">Choose one</option>
            {Object.entries(stations).map(([id, s]) => <option key={id} value={id}>{s.name}</option>)}
          </select>
        </label>
      )}
      <label>
        {scope === "reports" ? words.number : `Only these ${words.number.toLowerCase()}s`}{scope === "reports" ? "" : " (optional)"}
        <input value={ids} onChange={(e) => setIds(e.target.value)} placeholder={setup.sample.slice(4, 6).map(([n]) => n).join(", ")} inputMode="numeric" />
      </label>
      <label>
        Work can restart at (leave empty if not known)
        <input type="time" value={backAt ? toTimeInput(backAt) : ""} onChange={(e) => setBackAt(e.target.value ? fromTimeInput(e.target.value, now) : null)} />
      </label>
      <p className={problem ? "warn" : "effect"}>{problem ?? `Holds up ${touched} ${touched === 1 ? words.item : words.items}. ${Math.max(0, extra)} more ${extra === 1 ? words.person : words.people} will need a message.`}</p>
      {error && <p className="warn" role="alert">{error}</p>}
      <div className="actions">
        <button className="button" type="submit" disabled={Boolean(problem)}>Save problem</button>
        <button className="button light" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function Cleared({ reading, state, dispatch, onSaved, onCancel }: { reading: Reading; state: State; dispatch: Dispatch; onSaved: (n: string) => void; onCancel: () => void }) {
  const [error, setError] = useState("");
  const open = openBlockers(state);
  const match = open.filter((b) => (reading.station ? b.station === reading.station : reading.reportIds.length ? reading.reportIds.some((id) => b.reportIds.includes(id)) : b.kind === reading.kind));
  const list = match.length ? match : open;
  return (
    <div className="answer">
      <h3>{open.length === 0 ? "No open problem to clear" : match.length === 1 ? "Clear this problem?" : "Which problem is over?"}</h3>
      {reading.quote && <p>Based on: <q>{reading.quote}</q></p>}
      {error && <p className="warn" role="alert">{error}</p>}
      <div className="actions">
        {list.map((b) => (
          <button key={b.id} className="button" onClick={() => { const p = dispatch({ type: "clear", blockerId: b.id, readByAi: true }); if (p) setError(p); else onSaved(`Cleared: ${describe(setupOf(state), b)}.`); }}>
            {describe(setupOf(state), b)}
          </button>
        ))}
        <button className="button light" onClick={onCancel}>{open.length ? "None of these" : "Close"}</button>
      </div>
    </div>
  );
}
