"use client";
import { useState } from "react";
import type { NewReport, State } from "@/lib/core";
import { readRows } from "@/lib/import";
import { LANGS, type Setup } from "@/lib/setup";
import type { Dispatch } from "./Desk";

type Props = { setup: Setup; state: State; dispatch: Dispatch; onAdded: (notice: string) => void };

export function AddPromises({ setup, state, dispatch, onAdded }: Props) {
  const { words, stations } = setup;
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const taken = state.reports.map((r) => r.id);
  const { rows, problems } = readRows(setup, text, Date.now(), taken);
  const count = `${rows.length} ${rows.length === 1 ? words.item : words.items}`;

  const add = (reports: NewReport[]) => {
    const p = dispatch({ type: "add", reports });
    setError(p ?? "");
    if (!p) onAdded(`Added ${reports.length === 1 ? reports[0].id : `${reports.length} ${words.items}`}.`);
    return !p;
  };

  return (
    <section className="add">
      <details open={!state.reports.length}>
        <summary>Add one {words.item}</summary>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const f = new FormData(form);
            // Same checks as a pasted sheet. Commas and tabs would split a cell.
            const cell = (k: string) => String(f.get(k)).replace(/\s+/g, " ");
            const one = readRows(setup, ["number", "customer", "work", "station", "time", "lang"].map(cell).join("\t"), Date.now(), taken);
            if (one.problems.length) return setError(one.problems[0].replace("Line 1: ", ""));
            if (add(one.rows)) form.reset();
          }}
        >
          <label>{words.number}<input name="number" required inputMode="numeric" maxLength={14} /></label>
          <label>Name<input name="customer" required maxLength={60} autoComplete="off" /></label>
          <label>{words.work}<input name="work" required maxLength={80} autoComplete="off" /></label>
          <label>{words.station}
            <select name="station" required defaultValue="">
              <option value="" disabled>Choose one</option>
              {Object.entries(stations).map(([id, s]) => <option key={id} value={id}>{s.name}</option>)}
            </select>
          </label>
          <label>Promised today at<input name="time" type="time" required /></label>
          <label>Message language
            <select name="lang" defaultValue="hinglish">{Object.entries(LANGS).map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select>
          </label>
          <button className="button" type="submit">Add {words.item}</button>
        </form>
      </details>
      <details>
        <summary>Paste many from a sheet</summary>
        <form className="paste" onSubmit={(e) => { e.preventDefault(); if (add(rows)) setText(""); }}>
          <p>One row each, columns in this order: number, name, {words.work.toLowerCase()}, {words.station.toLowerCase()}, promised time, language. Everything stays in this browser.</p>
          <textarea aria-label="Rows from a sheet" rows={5} maxLength={40_000} value={text} onChange={(e) => { setText(e.target.value); setError(""); }} placeholder={`2101, Ravi K., ${setup.sample[2][2]}, ${stations[setup.sample[2][3]].name}, 5:30 pm, Hindi`} />
          {problems.length > 0 && <ul className="problems-list" role="alert">{problems.slice(0, 8).map((p) => <li key={p} className="warn">{p}</li>)}{problems.length > 8 && <li>and {problems.length - 8} more</li>}</ul>}
          <button className="button" type="submit" disabled={!rows.length || problems.length > 0}>{rows.length ? `Add ${count}` : "Add"}</button>
        </form>
      </details>
      {error && <p className="warn" role="alert">{error}</p>}
    </section>
  );
}
