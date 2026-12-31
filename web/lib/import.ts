// Turns rows pasted from a sheet into promises. Every bad row is named, nothing is guessed.
import type { NewReport } from "./core";
import type { Lang, Setup } from "./setup";

const LANG: Record<string, Lang> = { "": "hinglish", en: "en", english: "en", hi: "hi", hindi: "hi", hinglish: "hinglish" };

/** "5:30 pm", "5 pm" or "17:30", today. A bare "5" is refused: it could be morning or evening. */
export function readTime(text: string, now: number): number | null {
  const m = /^(\d{1,2})(?::([0-5]\d))?\s*(am|pm)?$/i.exec(text.trim());
  if (!m || (!m[2] && !m[3])) return null;
  let h = Number(m[1]);
  if (m[3]) {
    if (h < 1 || h > 12) return null;
    h = (h % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0);
  }
  return h > 23 ? null : new Date(now).setHours(h, Number(m[2] ?? 0), 0, 0);
}

export function readRows(setup: Setup, text: string, now: number, taken: string[]): { rows: NewReport[]; problems: string[] } {
  const { words, stations } = setup;
  const rows: NewReport[] = [];
  const problems: string[] = [];
  const seen = new Set(taken);
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const [number = "", customer = "", work = "", place = "", time = "", lang = ""] = line.split(line.includes("\t") ? "\t" : ",").map((c) => c.trim());
    const digits = /^[A-Za-z]*[- ]?(\d{1,9})$/.exec(number)?.[1];
    if (!digits && rows.length + problems.length === 0 && !/\d/.test(line)) return; // a heading row
    const bad = (why: string) => problems.push(`Line ${i + 1}: ${why}`);
    if (!digits) return bad(`"${number}" is not a ${words.number.toLowerCase()}.`);
    const id = `${words.prefix}-${digits}`;
    if (seen.has(id)) return bad(`${id} is already on the list.`);
    if (!customer || !work) return bad(`${id} needs a name and the ${words.work.toLowerCase()}.`);
    const key = place.toLowerCase();
    const found = key ? Object.entries(stations).filter(([sid, s]) => sid === key || s.name.toLowerCase().includes(key)) : [];
    if (found.length !== 1) return bad(`"${place}" is not one of: ${Object.values(stations).map((s) => s.name).join("; ")}.`);
    const promisedAt = readTime(time, now);
    if (promisedAt === null) return bad(`"${time}" is not a clear time. Write it like 5:30 pm or 17:30.`);
    const language = LANG[lang.toLowerCase()];
    if (!language) return bad(`"${lang}" is not a language here. Use English, Hindi or Hinglish.`);
    seen.add(id);
    rows.push({ id, customer: customer.slice(0, 60), work: work.slice(0, 80), station: found[0][0], promisedAt, lang: language });
  });
  return { rows, problems };
}
