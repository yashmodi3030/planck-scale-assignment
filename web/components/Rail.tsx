"use client";
import { MIN, clock, type Look } from "@/lib/core";
import type { Setup } from "@/lib/setup";

const HOUR = 60 * MIN;
const SLOT = 15 * MIN;

export const cap = (setup: Setup, station: string) => ({ "--cap": setup.stations[station].color }) as React.CSSProperties;

/** Each promise stands at its promised time: a sample tube in a lab, a key tag in a workshop. The top colour is the station it needs. */
export function Rail({ setup, looks, now, openId, onPick }: { setup: Setup; looks: Look[]; now: number; openId: string | null; onPick: (id: string) => void }) {
  const shown = looks.filter((l) => l.status !== "ready").sort((a, b) => a.report.promisedAt - b.report.promisedAt);
  const times = shown.map((l) => l.report.promisedAt);
  // shortcut: shows at most 14 hours, later tubes stand at the right edge
  // Local hours: India is offset by half an hour, so rounding the raw timestamp would land on :30.
  const start = new Date(Math.max(Math.min(now, ...times), now - 3 * HOUR)).setMinutes(0, 0, 0);
  const end = Math.min(start + 14 * HOUR, start + Math.ceil((Math.max(now + 4 * HOUR, ...times) + SLOT - start) / HOUR) * HOUR);
  const x = (t: number) => (Math.min(Math.max(t, start), end - SLOT) - start) / (end - start) * 100;
  const height = new Map<number, number>();
  const hours = Array.from({ length: (end - start) / HOUR }, (_, i) => start + i * HOUR);
  const used = [...new Set(shown.map((l) => l.report.station))];

  return (
    <section className="rail" aria-label="Today's promised times">
      <div className="track-scroll">
        <div className="track">
          {hours.map((h) => (
            <span key={h} className="hour" style={{ left: `${x(h)}%` }}>{clock(h).replace(":00", "")}</span>
          ))}
          <span className="now" style={{ left: `${x(now)}%` }}><b>Now {clock(now)}</b></span>
          {shown.map((l) => {
            const slot = Math.floor(Math.min(Math.max(l.report.promisedAt, start), end - SLOT) / SLOT);
            const level = height.get(slot) ?? 0;
            height.set(slot, level + 1);
            const words = l.needsMessage ? l.why : "On track";
            return (
              <button
                key={l.report.id}
                className={`tube ${setup.marker} ${l.status}`}
                aria-pressed={openId === l.report.id}
                style={{ left: `${x(slot * SLOT)}%`, bottom: `${28 + level * 38}px`, ...cap(setup, l.report.station) }}
                title={`${l.report.id}, ${l.report.customer}, ${clock(l.report.promisedAt)}. ${words}`}
                aria-label={`${l.report.id}, ${l.report.customer}, promised ${clock(l.report.promisedAt)}. ${words}`}
                onClick={() => { onPick(l.report.id); document.getElementById(l.report.id)?.scrollIntoView({ block: "center" }); }}
              />
            );
          })}
        </div>
      </div>
      <ul className="legend">
        {used.map((s) => <li key={s}><i style={cap(setup, s)} />{setup.stations[s].name}</li>)}
        <li><i className="flag" />Needs a message</li>
      </ul>
    </section>
  );
}
