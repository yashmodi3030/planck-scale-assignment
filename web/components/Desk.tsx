"use client";
import { useCallback, useEffect, useState } from "react";
import { act, board, openBlockers, toldInTime, type Action, type State } from "@/lib/core";
import { LAB } from "@/lib/lab";
import { sampleDay } from "@/lib/sample";
import { AiConnection, type Ai } from "./AiConnection";
import { Composer } from "./Composer";
import { Problems } from "./Problems";
import { Rail } from "./Rail";
import { Row } from "./Row";

// shortcut: one browser holds the lab's day, move to a shared database when two people need the same desk (V2)
const STORE = "promise-desk-v1";
const load = (): State => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
    if (saved?.reports && saved.blockers && saved.history) return saved;
  } catch {} // unreadable or blocked storage: start with the sample day
  return sampleDay(Date.now());
};

export type Dispatch = (a: Action) => string | null;

export function Desk() {
  const [state, setState] = useState<State | null>(null);
  const [now, setNow] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [ai, setAi] = useState<Ai | null>(null);

  const refreshAi = useCallback(async () => {
    const r = await fetch("/api/openrouter/status").catch(() => null);
    setAi(r?.ok ? await r.json() : { connected: false, model: "", manageUrl: null });
  }, []);

  useEffect(() => {
    setState(load());
    setNow(Date.now());
    const tick = setInterval(() => setNow(Date.now()), 15_000);
    const result = new URLSearchParams(location.search).get("ai");
    if (result) {
      setNotice(
        { connected: "OpenRouter is connected. Paste a staff message to try it.", cancelled: "OpenRouter was not connected. You can still fill in the form by hand." }[result] ??
          "OpenRouter did not finish connecting. Try again.",
      );
      history.replaceState(null, "", location.pathname);
    }
    void refreshAi();
    return () => clearInterval(tick);
  }, [refreshAi]);

  useEffect(() => {
    if (!state) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch {
      setNotice("This browser is not saving changes. They will be lost when you close the page.");
    }
  }, [state]);

  if (!state) return <main className="loading">Opening the desk</main>;

  const dispatch: Dispatch = (a) => {
    const t = Date.now();
    try {
      const next = act(state, a, t);
      setState(next);
      setNow(t);
      return null;
    } catch (e) {
      return e instanceof Error ? e.message : "That did not work.";
    }
  };

  const looks = board(state, now);
  const toTell = looks.filter((l) => l.needsMessage);
  const fine = looks.filter((l) => l.status === "ok");
  const ready = looks.filter((l) => l.status === "ready");
  const score = toldInTime(state, now);

  const approved = (id: string, text: string) => {
    const next = toTell.find((l) => l.report.id !== id);
    setOpenId(next?.report.id ?? null);
    navigator.clipboard.writeText(text).then(
      () => setNotice(`Approved. The message for ${id} is copied, ready to paste.`),
      () => setNotice(`Approved. Copying was blocked, so open ${id} under "Has the right time" to copy the message.`),
    );
  };
  const rows = (list: typeof looks) => (
    <ul className="rows">
      {list.map((l) => (
        <Row key={l.report.id} look={l} now={now} open={openId === l.report.id} onToggle={() => setOpenId(openId === l.report.id ? null : l.report.id)} dispatch={dispatch} onApproved={approved} />
      ))}
    </ul>
  );

  return (
    <>
      <header className="top">
        <p className="brand">Promise Desk</p>
        <p className="lab">{LAB}, sample day with invented patients</p>
        <AiConnection ai={ai} onChange={refreshAi} />
      </header>
      <main>
        <div className="headline">
          <h1>{toTell.length === 0 ? "Every patient has the right time." : toTell.length === 1 ? "1 patient needs a message." : `${toTell.length} patients need a message.`}</h1>
          {score.slipped > 0 && (
            <p>
              Of {score.slipped} report{score.slipped === 1 ? "" : "s"} that slipped, {score.inTime} {score.inTime === 1 ? "patient was" : "patients were"} told before the promised time.
            </p>
          )}
        </div>
        <Rail looks={looks} now={now} openId={openId} onPick={setOpenId} />
        <p className="notice" role="status">{notice}</p>
        <div className="work">
          <div className="side">
            <Composer state={state} now={now} ai={ai} dispatch={dispatch} onAiLost={refreshAi} onSaved={(s) => { setNotice(s); setOpenId(null); }} />
            <Problems blockers={openBlockers(state)} state={state} now={now} dispatch={dispatch} />
          </div>
          <div className="lists">
            {toTell.length > 0 && (
              <section>
                <h2>Tell these patients first</h2>
                {rows(toTell)}
              </section>
            )}
            <section>
              <h2>Has the right time</h2>
              {fine.length ? rows(fine) : <p className="empty">Reports move here once the patient has a time you can keep.</p>}
            </section>
            {ready.length > 0 && (
              <section>
                <h2>Ready</h2>
                {rows(ready)}
              </section>
            )}
            <details className="history">
              <summary>History, {state.history.length} entries</summary>
              <ol>
                {state.history.map((h, i) => (
                  <li key={state.history.length - i}>
                    <time>{new Date(h.at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</time>
                    <span>{h.text}</span>
                    <span className="by">{h.by}</span>
                  </li>
                ))}
              </ol>
            </details>
            <button className="quiet" onClick={() => { setState(sampleDay(Date.now())); setNow(Date.now()); setOpenId(null); setNotice("A fresh sample day is loaded. Earlier changes are gone."); }}>
              Start a fresh sample day
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
