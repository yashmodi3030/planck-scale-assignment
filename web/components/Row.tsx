"use client";
import { useEffect, useState } from "react";
import { clock, draft, when, type Look } from "@/lib/core";
import { LANGS, type Setup } from "@/lib/setup";
import type { Dispatch } from "./Desk";
import { cap } from "./Rail";
import { fromTimeInput, toTimeInput } from "./time";

type Props = { setup: Setup; look: Look; now: number; open: boolean; onToggle: () => void; dispatch: Dispatch; onApproved: (id: string, text: string) => void };

export function Row({ setup, look: l, now, open, onToggle, dispatch, onApproved }: Props) {
  const r = l.report;
  const last = r.told.at(-1);
  return (
    <li id={r.id} className={`row ${l.status}`}>
      <button className="row-head" aria-expanded={open} onClick={onToggle}>
        <i style={cap(setup, r.station)} aria-hidden />
        <span className="who"><b>{r.customer}</b> {r.id}</span>
        <span className="test">{r.work}</span>
        <span className="due">{l.status === "ready" ? "Ready" : `${r.promiseKind === "update" ? "Update by" : "Promised"} ${when(r.promisedAt, now)}`}</span>
        {l.needsMessage && <span className="why">{l.why}</span>}
      </button>
      {open && (
        <div className="row-body">
          <p>
            {l.blocker ? `${setup.kinds[l.blocker.kind].name}. ` : l.needsMessage ? "No cause recorded yet. " : ""}
            {l.status === "ready" ? "" : l.expected === null ? "Nobody can give a ready time yet." : `Should be ready around ${when(l.expected, now)}, from the usual time at ${setup.stations[r.station].name} plus ${setup.finalName}.`}
          </p>
          {l.needsMessage && <Draft key={`${r.told.length}-${l.suggested.kind}-${l.blocker?.id}-${l.blocker?.backAt}`} setup={setup} look={l} now={now} dispatch={dispatch} onApproved={onApproved} />}
          {last && (
            <div className="told">
              <p>Approved at {when(last.at, now)}:</p>
              <blockquote lang={r.lang === "hi" ? "hi" : undefined}>{last.text}</blockquote>
              <button className="quiet" onClick={() => navigator.clipboard.writeText(last.text).catch(() => {})}>Copy again</button>
            </div>
          )}
          {l.status !== "ready" && <button className="button light" onClick={() => dispatch({ type: "ready", reportId: r.id })}>Mark {setup.words.item} ready</button>}
        </div>
      )}
    </li>
  );
}

function Draft({ setup, look: l, now, dispatch, onApproved }: Omit<Props, "open" | "onToggle">) {
  const r = l.report;
  const [next, setNext] = useState(l.suggested.at);
  const [text, setText] = useState(() => draft(setup, l, now));
  const [error, setError] = useState("");
  const [edited, setEdited] = useState(false);
  // Keep an untouched draft fresh as the clock moves; never overwrite the person's words.
  useEffect(() => {
    if (edited) return;
    setNext(l.suggested.at);
    setText(draft(setup, l, now));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [l.suggested.at, l.status, edited]);

  const changeTime = (value: string) => {
    if (!value) return;
    const t = fromTimeInput(value, now);
    setError("");
    setEdited(true);
    setText(edited ? text.replaceAll(when(next, now, r.lang), when(t, now, r.lang)) : draft(setup, l, now, { at: t, kind: l.suggested.kind }));
    setNext(t);
  };
  return (
    <form
      className="draft"
      onSubmit={(e) => {
        e.preventDefault();
        const problem = dispatch({ type: "tell", reportId: r.id, next, text: text.trim() });
        if (problem) setError(problem);
        else onApproved(r.id, text.trim());
      }}
    >
      <label>
        {l.suggested.kind === "report" ? `New time for the ${setup.words.item}` : "Next update by"}
        <input type="time" value={toTimeInput(next)} onChange={(e) => changeTime(e.target.value)} required />
      </label>
      <label>
        Message in {LANGS[r.lang]}
        <textarea lang={r.lang === "hi" ? "hi" : undefined} rows={4} maxLength={600} value={text} onChange={(e) => { setEdited(true); setError(""); setText(e.target.value); }} />
      </label>
      {l.suggested.kind === "report" && l.expected !== null && next < l.expected && <p className="warn">This is earlier than the {setup.words.item} can be ready, around {clock(l.expected)}.</p>}
      {error && <p className="warn" role="alert">{error}</p>}
      <button className="button" type="submit">Approve and copy message</button>
    </form>
  );
}
