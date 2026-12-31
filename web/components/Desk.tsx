"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { act, board, openBlockers, toldInTime, type Action, type State } from "@/lib/core";
import { emptyDay, sampleDay } from "@/lib/sample";
import type { Setup } from "@/lib/setup";
import { SETUPS } from "@/lib/setups";
import { AddPromises } from "./AddPromises";
import { AiConnection, type Ai } from "./AiConnection";
import { Composer } from "./Composer";
import { Problems } from "./Problems";
import { Rail } from "./Rail";
import { Row } from "./Row";

// shortcut: one browser holds the lab's day, move to a shared database when two people need the same desk (V2)
const store = (setup: Setup) => `promise-desk-v2-${setup.id}`;
const load = (setup: Setup): State => {
  try {
    const saved = JSON.parse(localStorage.getItem(store(setup)) ?? "null");
    if (saved?.setup === setup.id && saved.reports && saved.blockers && saved.history) return saved;
  } catch {} // unreadable or blocked storage: start with the sample day
  return sampleDay(setup, Date.now());
};

export type Dispatch = (a: Action) => string | null;

export function Desk({ setupId }: { setupId: string }) {
  const setup = SETUPS[setupId];
  const { item, items, person, people } = setup.words;
  const [state, setState] = useState<State | null>(null);
  const [now, setNow] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [sure, setSure] = useState(false);
  const [ai, setAi] = useState<Ai | null>(null);

  const refreshAi = useCallback(async () => {
    const r = await fetch("/api/openrouter/status").catch(() => null);
    setAi(r?.ok ? await r.json() : { connected: false, model: "", manageUrl: null });
  }, []);

  useEffect(() => {
    setState(load(setup));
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
  }, [refreshAi, setup]);

  useEffect(() => {
    if (!state) return;
    try {
      localStorage.setItem(store(setup), JSON.stringify(state));
    } catch {
      setNotice("This browser is not saving changes. They will be lost when you close the page.");
    }
  }, [state, setup]);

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

  // Own entries cannot be loaded again, so the first click on a day with them only warns.
  const restart = (day: typeof sampleDay, done: string) => {
    if (!state.sample && state.reports.length && !sure) {
      setSure(true);
      return setNotice(`This removes your ${state.reports.length} ${items} and the history from this browser. Click again to go ahead.`);
    }
    setSure(false);
    const t = Date.now();
    setState(day(setup, t));
    setNow(t);
    setOpenId(null);
    setNotice(done);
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
        <Row key={l.report.id} setup={setup} look={l} now={now} open={openId === l.report.id} onToggle={() => setOpenId(openId === l.report.id ? null : l.report.id)} dispatch={dispatch} onApproved={approved} />
      ))}
    </ul>
  );

  return (
    <>
      <header className="top">
        <p className="brand">Promise Desk</p>
        <p className="lab">{setup.business}{state.sample ? `, sample day with invented ${people}` : ""}</p>
        <nav aria-label="Business type">
          <Link href="/" aria-current={setup.id === "lab" ? "page" : undefined}>Lab</Link>
          <Link href="/car" aria-current={setup.id === "car" ? "page" : undefined}>Car service</Link>
        </nav>
        <AiConnection ai={ai} onChange={refreshAi} />
      </header>
      <main>
        <div className="headline">
          <h1>{!state.reports.length ? `Add today's ${items} to begin.` : toTell.length === 0 ? `Every ${person} has the right time.` : toTell.length === 1 ? `1 ${person} needs a message.` : `${toTell.length} ${people} need a message.`}</h1>
          {score.slipped > 0 && (
            <p>
              Of {score.slipped} {score.slipped === 1 ? item : items} that slipped, {score.inTime} {score.inTime === 1 ? `${person} was` : `${people} were`} told before the promised time.
            </p>
          )}
        </div>
        <Rail setup={setup} looks={looks} now={now} openId={openId} onPick={setOpenId} />
        <p className="notice" role="status">{notice}</p>
        <div className="work">
          <div className="side">
            <Composer state={state} now={now} ai={ai} dispatch={dispatch} onAiLost={refreshAi} onSaved={(s) => { setNotice(s); setOpenId(null); }} />
            <Problems blockers={openBlockers(state)} state={state} now={now} dispatch={dispatch} />
          </div>
          <div className="lists">
            {toTell.length > 0 && (
              <section>
                <h2>Tell these {people} first</h2>
                {rows(toTell)}
              </section>
            )}
            {state.reports.length > 0 && <section>
              <h2>Has the right time</h2>
              {fine.length ? rows(fine) : <p className="empty">{item[0].toUpperCase() + items.slice(1)} move here once the {person} has a time you can keep.</p>}
            </section>}
            {ready.length > 0 && (
              <section>
                <h2>Ready</h2>
                {rows(ready)}
              </section>
            )}
            <details className="history">
              <summary>History ({state.history.length})</summary>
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
            <AddPromises setup={setup} state={state} dispatch={dispatch} onAdded={setNotice} />
            <div className="actions">
              <button className="button light" onClick={() => restart(sampleDay, "A fresh sample day is loaded.")}>Start a fresh sample day</button>
              <button className="button light" onClick={() => restart(emptyDay, `The day is empty. Add your own ${items} below.`)}>Start an empty day</button>
            </div>
            <Link className="quiet" href="/test">How well does the AI read messages?</Link>
          </div>
        </div>
      </main>
    </>
  );
}
