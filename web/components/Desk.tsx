"use client";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { act, board, openBlockers, toldInTime, type Action, type State } from "@/lib/core";
import { emptyDay, sampleDay } from "@/lib/sample";
import type { Setup } from "@/lib/setup";
import { SETUPS } from "@/lib/setups";
import { resumeAt, STEPS, type Did } from "@/lib/tour";
import { AddPromises } from "./AddPromises";
import { AiConnection, type Ai } from "./AiConnection";
import { Composer } from "./Composer";
import { Problems } from "./Problems";
import { Rail } from "./Rail";
import { Row } from "./Row";
import { Tour } from "./Tour";

// shortcut: one browser holds the lab's day, move to a shared database when two people need the same desk (V2)
const store = (setup: Setup) => `promise-desk-v2-${setup.id}`;
/** The tutorial always runs on a sample day. `keep` is the day to put back when it ends. */
type Touring = { step: number; keep: State | null };
const load = (setup: Setup): { state: State; tour: Touring | null } => {
  try {
    const saved = JSON.parse(localStorage.getItem(store(setup)) ?? "null");
    if (saved?.setup === setup.id && saved.reports && saved.blockers && saved.history) {
      const t = JSON.parse(localStorage.getItem(`${store(setup)}-tour`) ?? "null");
      return { state: saved, tour: t && STEPS[t.step] ? { step: resumeAt(t.step), keep: t.keep } : null };
    }
  } catch {} // unreadable or blocked storage: start with the sample day
  return { state: sampleDay(setup, Date.now()), tour: { step: 0, keep: null } };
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

  const [tour, setTour] = useState<Touring | null>(null);
  const page = useRef<HTMLDivElement>(null);

  const refreshAi = useCallback(async () => {
    const r = await fetch("/api/openrouter/status").catch(() => null);
    setAi(r?.ok ? await r.json() : { connected: false, model: "", manageUrl: null });
  }, []);

  useEffect(() => {
    const start = load(setup);
    setState(start.state);
    setTour(start.tour);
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
      const key = `${store(setup)}-tour`;
      if (tour) localStorage.setItem(key, JSON.stringify(tour));
      localStorage.setItem(store(setup), JSON.stringify(state));
      if (!tour) localStorage.removeItem(key);
    } catch {
      setNotice("This browser is not saving changes. They will be lost when you close the page.");
    }
  }, [state, tour, setup]);

  // This step is about a report that is on time, so it opens one.
  const stepId = tour && STEPS[tour.step].id;
  useLayoutEffect(() => {
    if (state && stepId === "ready") setOpenId(board(state, Date.now()).find((l) => l.status === "ok")?.report.id ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId]);

  if (!state) return <main className="loading">Opening the desk</main>;

  const did = (what: Did) => setTour((t) => (t && STEPS[t.step].done === what ? { ...t, step: t.step + 1 } : t));
  const startTour = (keep: State | null) => {
    const t = Date.now();
    setState(sampleDay(setup, t));
    setNow(t);
    setOpenId(null);
    setNotice("");
    setTour({ step: 0, keep });
  };
  const endTour = () => {
    if (tour?.keep) setState(tour.keep);
    setTour(null);
    setOpenId(null);
    setNotice(!tour?.keep ? `This sample day is yours to try. Nothing here reaches a real ${person}.` : tour.keep.reports.length ? "Your day is back as you left it." : `The day is empty. Add your own ${items} below.`);
    scrollTo({ top: 0 });
  };

  const dispatch: Dispatch = (a) => {
    const t = Date.now();
    try {
      const next = act(state, a, t);
      setState(next);
      setNow(t);
      did(a.type);
      return null;
    } catch (e) {
      return e instanceof Error ? e.message : "That did not work.";
    }
  };

  // Own entries cannot be loaded again, so the first click on a day with them only warns.
  const restart = (keep: State | null) => {
    if (!state.sample && state.reports.length && !sure) {
      setSure(true);
      return setNotice(`This removes your ${state.reports.length} ${items} and the history from this browser. Click again to go ahead.`);
    }
    setSure(false);
    startTour(keep);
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
        <Row key={l.report.id} setup={setup} look={l} now={now} open={openId === l.report.id} onToggle={() => { setOpenId(openId === l.report.id ? null : l.report.id); did("opened"); }} dispatch={dispatch} onApproved={approved} />
      ))}
    </ul>
  );

  return (
    <>
      <div ref={page}>
      <header className="top">
        <p className="brand">Promise Desk</p>
        <p className="lab">{setup.business}{state.sample ? `, sample day with invented ${people}` : ""}</p>
        <nav aria-label="Business type">
          <Link href="/" aria-current={setup.id === "lab" ? "page" : undefined}>Lab</Link>
          <Link href="/car" aria-current={setup.id === "car" ? "page" : undefined}>Car service</Link>
        </nav>
        <button className="quiet replay" onClick={() => startTour(state)}>Tutorial</button>
        <AiConnection setupId={setup.id} ai={ai} onChange={refreshAi} />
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
            <Composer key={tour ? "tour" : "desk"} tour={tour && did} state={state} now={now} ai={ai} dispatch={dispatch} onAiLost={refreshAi} onSaved={(s) => { setNotice(s); setOpenId(null); }} />
            <Problems blockers={openBlockers(state)} state={state} now={now} dispatch={dispatch} />
          </div>
          <div className="lists">
            {toTell.length > 0 && (
              <section className="tell">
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
              <button className="button light" onClick={() => restart(null)}>Start a fresh sample day</button>
              <button className="button light" onClick={() => restart(emptyDay(setup, Date.now()))}>Start an empty day</button>
            </div>
            <Link className="quiet" href="/test">How well does the AI read messages?</Link>
          </div>
        </div>
      </main>
      </div>
      {tour && <Tour page={page} setup={setup} step={tour.step} onNext={() => (tour.step === STEPS.length - 1 ? endTour() : setTour({ ...tour, step: tour.step + 1 }))} onEnd={endTour} />}
    </>
  );
}
