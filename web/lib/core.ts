// The rules. act() is the only function that changes state, and no AI output reaches it without a person confirming.
import { KINDS, LAB, SIGNOFF_MINUTES, STATIONS, type KindId, type Lang, type StationId } from "./lab";

export const MIN = 60_000;

export type PromiseKind = "report" | "update"; // a time for the report itself, or only for the next update
export type Told = { at: number; previous: number; next: number; kind: PromiseKind; text: string };
export type Report = {
  id: string;
  patient: string;
  test: string;
  station: StationId;
  stage: "queued" | "running" | "signoff" | "ready";
  promisedAt: number;
  promiseKind: PromiseKind;
  lang: Lang;
  need: { kind: "doctor"; at: number } | { kind: "waiting" } | null;
  told: Told[];
  readyAt: number | null;
};
export type Blocker = {
  id: number;
  kind: KindId;
  station: StationId | null;
  reportIds: string[];
  quote: string | null;
  startedAt: number;
  backAt: number | null;
  clearedAt: number | null;
};
export type HistoryItem = { at: number; text: string; by: "Desk" | "AI read it, desk confirmed" };
export type State = { reports: Report[]; blockers: Blocker[]; history: HistoryItem[] };

export type BlockInput = Pick<Blocker, "kind" | "station" | "reportIds" | "quote" | "backAt">;
export type Action =
  | ({ type: "block"; readByAi: boolean } & BlockInput)
  | { type: "clear"; blockerId: number; readByAi: boolean }
  | { type: "tell"; reportId: string; next: number; text: string }
  | { type: "ready"; reportId: string };

export const clock = (t: number) => {
  const d = new Date(t);
  return `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "am" : "pm"}`;
};
const dayWord: Record<Lang, string> = { en: "tomorrow", hi: "कल", hinglish: "kal" };
export const when = (t: number, now: number, lang: Lang = "en") => {
  const days = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000);
  if (days === 0) return clock(t);
  if (days === 1) return `${dayWord[lang]} ${clock(t)}`;
  const d = new Date(t);
  return `${d.getDate()}/${d.getMonth() + 1} ${clock(t)}`;
};
const roundUp = (t: number) => Math.ceil(t / (15 * MIN)) * 15 * MIN;

export function touches(b: BlockInput, r: Report) {
  if (r.stage === "ready") return false;
  if (b.reportIds.length) return b.reportIds.includes(r.id);
  if (KINDS[b.kind].scope === "all") return true;
  return b.station === r.station && r.stage !== "signoff"; // a finished test no longer needs the machine
}
export const openBlockers = (s: State) => s.blockers.filter((b) => !b.clearedAt);
export const blockersOf = (s: State, r: Report) => openBlockers(s).filter((b) => touches(b, r));

/** When the report should be ready. null means nobody can know yet. */
export function expectedAt(s: State, r: Report, now: number): number | null {
  const full = STATIONS[r.station].minutes;
  const run = { queued: full, running: full / 2, signoff: 0, ready: 0 }[r.stage];
  let start = now;
  let signer = now; // the machine keeps running while the doctor is away
  for (const b of blockersOf(s, r)) {
    if (b.backAt === null) return null;
    if (b.kind === "signoff") signer = Math.max(signer, b.backAt);
    else start = Math.max(start, b.backAt);
  }
  return Math.max(start + run * MIN, signer) + (r.stage === "ready" ? 0 : SIGNOFF_MINUTES * MIN);
}

export type Look = {
  report: Report;
  status: "ready" | "late" | "risk" | "ok";
  needsMessage: boolean;
  expected: number | null;
  suggested: { at: number; kind: PromiseKind };
  blocker: Blocker | null;
  impact: number; // lower is more urgent
  why: string;
};

export function look(s: State, r: Report, now: number): Look {
  const expected = expectedAt(s, r, now);
  // The blocker that matters most is the one with no time, then the one that ends last.
  const blocker = blockersOf(s, r).sort((a, b) => (b.backAt ?? Infinity) - (a.backAt ?? Infinity))[0] ?? null;
  const needsSample = blocker?.kind === "sample";
  const suggested =
    expected === null || needsSample
      ? { at: roundUp(now + 60 * MIN), kind: "update" as const }
      : { at: roundUp(expected + 15 * MIN), kind: "report" as const };

  let status: Look["status"];
  if (r.stage === "ready") status = "ready";
  else if (now > r.promisedAt) status = "late";
  else if (r.promiseKind === "update") status = expected === null || needsSample ? "ok" : "risk"; // a real time is now known
  else status = expected === null || needsSample || expected > r.promisedAt ? "risk" : "ok";

  const needsMessage = status === "late" || status === "risk";
  let impact = 3;
  let why = "";
  if (needsMessage) {
    if (r.need?.kind === "doctor" && r.need.at > now && (suggested.kind === "update" || suggested.at > r.need.at)) {
      impact = 0;
      why = `Doctor visit at ${when(r.need.at, now)}, ${suggested.kind === "report" ? "before the report can be ready" : "and no ready time yet"}`;
    } else if (r.need?.kind === "waiting") {
      impact = 1;
      why = "Waiting at the centre now";
    } else if (status === "late") {
      impact = 2;
      why = r.promiseKind === "update" ? "The update you promised is overdue" : "Promised time has passed";
    } else why = r.promiseKind === "update" ? "A real time is now known" : "Will miss the promised time";
  }
  return { report: r, status, needsMessage, expected, suggested, blocker, impact, why };
}

/** Who to tell first: harm from waiting, then the earliest promise. */
export const board = (s: State, now: number) =>
  s.reports
    .map((r) => look(s, r, now))
    .sort(
      (a, b) =>
        Number(b.needsMessage) - Number(a.needsMessage) ||
        Number(a.status === "ready") - Number(b.status === "ready") ||
        a.impact - b.impact ||
        a.report.promisedAt - b.report.promisedAt,
    );

export function draft(l: Look, now: number, next = l.suggested): string {
  const { report: r, blocker } = l;
  const kind: KindId = blocker?.kind ?? "unknown";
  const reason = KINDS[kind].reason[r.lang];
  const first = r.patient.split(" ")[0];
  const old = when(r.promisedAt, now, r.lang);
  const time = when(next.at, now, r.lang);
  const late = now > r.promisedAt;
  const wasUpdate = r.promiseKind === "update";
  const sample = kind === "sample";
  if (r.lang === "en")
    return [
      `Hello ${first}, this is ${LAB} about report ${r.id}.`,
      wasUpdate ? "" : late ? `It was due at ${old} and is not ready yet.` : `It will not be ready by ${old}.`,
      `Reason: ${reason}.`,
      sample ? "Please call or visit the desk." : "",
      next.kind === "report" ? `New time: ${time}. You do not need to come before that.` : `We do not have a new time yet. We will message you by ${time}.`,
    ].filter(Boolean).join(" ");
  if (r.lang === "hi")
    return [
      `नमस्ते ${first}, ${LAB} से रिपोर्ट ${r.id} के बारे में सूचना।`,
      wasUpdate ? "" : late ? `रिपोर्ट ${old} तक मिलनी थी, अभी तैयार नहीं है।` : `रिपोर्ट ${old} तक तैयार नहीं होगी।`,
      `कारण: ${reason}।`,
      sample ? "कृपया डेस्क पर कॉल करें या आएँ।" : "",
      next.kind === "report" ? `नया समय: ${time}। उससे पहले आने की ज़रूरत नहीं है।` : `नया समय अभी पता नहीं है। हम आपको ${time} तक मैसेज करेंगे।`,
    ].filter(Boolean).join(" ");
  return [
    `Namaste ${first}, ${LAB} se report ${r.id} ke baare mein.`,
    wasUpdate ? "" : late ? `Report ${old} tak milni thi, abhi ready nahi hai.` : `Report ${old} tak ready nahi hogi.`,
    `Wajah: ${reason}.`,
    sample ? "Please desk par call karein ya aayein." : "",
    next.kind === "report" ? `Naya time: ${time}. Usse pehle aane ki zaroorat nahi hai.` : `Naya time abhi pata nahi hai. Hum aapko ${time} tak message karenge.`,
  ].filter(Boolean).join(" ");
}

/** Why a blocker cannot be saved yet, in words for the person filling the form. */
export function blockProblem(s: State, b: BlockInput, now: number): string | null {
  const unknown = b.reportIds.filter((id) => !s.reports.some((r) => r.id === id));
  if (unknown.length) return `No report numbered ${unknown.join(", ")} today.`;
  if (KINDS[b.kind].scope === "reports" && !b.reportIds.length) return "Add the report number this is about.";
  if (KINDS[b.kind].scope === "station" && !b.station && !b.reportIds.length) return "Choose the machine or lab this is about.";
  if (b.backAt !== null && b.backAt <= now) return "The expected time has already passed. Choose a later time, or leave it empty.";
  return null;
}

export const describe = (b: BlockInput) => {
  const place = b.reportIds.length ? b.reportIds.join(", ") : b.station && KINDS[b.kind].scope === "station" ? STATIONS[b.station].name : "";
  return place && place !== KINDS[b.kind].name ? `${KINDS[b.kind].name}: ${place}` : KINDS[b.kind].name;
};

export function act(s: State, a: Action, now: number): State {
  const log = (text: string, ai = false): HistoryItem[] => [{ at: now, text, by: ai ? "AI read it, desk confirmed" : "Desk" }, ...s.history];
  const getReport = (id: string) => {
    const r = s.reports.find((x) => x.id === id);
    if (!r) throw new Error(`No report ${id}.`);
    if (r.stage === "ready") throw new Error(`Report ${id} is already ready.`);
    return r;
  };
  const put = (r: Report) => s.reports.map((x) => (x.id === r.id ? r : x));

  if (a.type === "block") {
    const problem = blockProblem(s, a, now);
    if (problem) throw new Error(problem);
    const { kind, station, reportIds, quote, backAt } = a;
    const input = { kind, station: KINDS[kind].scope === "station" ? station : null, reportIds, quote, backAt };
    const back = backAt === null ? "no time yet" : `expected back ${when(backAt, now)}`;
    const same = openBlockers(s).find((b) => b.kind === kind && b.station === input.station && b.reportIds.join() === reportIds.join());
    if (same)
      return {
        ...s,
        blockers: s.blockers.map((b) => (b === same ? { ...b, quote, backAt } : b)),
        history: log(`Updated: ${describe(input)}, ${back}`, a.readByAi),
      };
    const count = s.reports.filter((r) => touches(input, r)).length;
    const id = Math.max(0, ...s.blockers.map((b) => b.id)) + 1;
    return {
      ...s,
      blockers: [...s.blockers, { ...input, id, startedAt: now, clearedAt: null }],
      history: log(`${describe(input)}, ${back}. Touches ${count} report${count === 1 ? "" : "s"}`, a.readByAi),
    };
  }
  if (a.type === "clear") {
    const b = openBlockers(s).find((x) => x.id === a.blockerId);
    if (!b) throw new Error("That problem is already cleared.");
    return { ...s, blockers: s.blockers.map((x) => (x === b ? { ...x, clearedAt: now } : x)), history: log(`Cleared: ${describe(b)}`, a.readByAi) };
  }
  if (a.type === "ready") {
    const r = getReport(a.reportId);
    return { ...s, reports: put({ ...r, stage: "ready", readyAt: now }), history: log(`Report ${r.id} is ready`) };
  }
  const r = getReport(a.reportId);
  if (a.next <= now) throw new Error("The new time must be later than now.");
  if (!a.text.includes(clock(a.next))) throw new Error(`The message must include the new time, ${clock(a.next)}.`);
  // Decided here, not by the caller: a time for the report is only allowed when one can be known.
  const kind = look(s, r, now).suggested.kind;
  const told: Told = { at: now, previous: r.promisedAt, next: a.next, kind, text: a.text };
  return {
    ...s,
    reports: put({ ...r, promisedAt: a.next, promiseKind: kind, told: [...r.told, told] }),
    history: log(`Approved message for ${r.id}: ${kind === "report" ? "new time" : "next update by"} ${when(a.next, now)}`),
  };
}

/** Of the reports that slipped, how many patients heard before the time they were first given. */
export function toldInTime(s: State, now: number) {
  const slipped = s.reports.filter((r) => r.told.length || (r.readyAt ?? now) > r.promisedAt);
  return { slipped: slipped.length, inTime: slipped.filter((r) => r.told[0] && r.told[0].at <= r.told[0].previous).length };
}
