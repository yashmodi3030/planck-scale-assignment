// An invented day at an invented lab. Times are set around the moment it is loaded.
import { MIN, type Report, type State } from "./core";
import type { Lang, StationId } from "./lab";

type Row = [id: number, patient: string, test: string, station: StationId, stage: Report["stage"], dueIn: number, lang: Lang, need?: number | "waiting"];
const rows: Row[] = [
  [1031, "Farida K.", "Complete blood count", "haem", "signoff", 30, "hinglish"],
  [1033, "Joseph M.", "Kidney function", "chem", "running", -10, "en"],
  [1034, "Sunita R.", "Fasting sugar", "chem", "running", 60, "hi", "waiting"],
  [1036, "Imran S.", "Liver function", "chem", "queued", 90, "hinglish"],
  [1037, "Lakshmi N.", "Complete blood count", "haem", "queued", 75, "en"],
  [1038, "Gurpreet S.", "Clotting time (PT/INR)", "coag", "running", 45, "hinglish", 150],
  [1039, "Meena D.", "Kidney function", "chem", "queued", 120, "hi", 180],
  [1040, "Arjun P.", "Lipid profile", "chem", "queued", 135, "en"],
  [1041, "Nasreen B.", "Thyroid (TSH)", "immuno", "running", 90, "hinglish"],
  [1042, "Dinesh Y.", "Thyroid (TSH)", "immuno", "queued", 150, "hi"],
  [1043, "Teresa F.", "Liver function", "chem", "queued", 150, "en", 210],
  [1044, "Rakesh G.", "Complete blood count", "haem", "queued", 120, "hi"],
  [1045, "Pooja V.", "Fasting sugar", "chem", "queued", 165, "hinglish"],
  [1046, "Harish T.", "Vitamin D", "immuno", "queued", 195, "en"],
  [1047, "Zoya A.", "Biopsy report", "outside", "queued", 210, "hinglish", 330],
  [1048, "Kamla J.", "Lipid profile", "chem", "queued", 210, "hi"],
  [1049, "Vikram C.", "Complete blood count", "haem", "queued", 180, "en"],
  [1050, "Anita L.", "Vitamin B12", "immuno", "queued", 240, "hinglish"],
  [1051, "Mohan E.", "Allergy panel", "outside", "queued", 270, "hi"],
  [1052, "Sarah W.", "Liver function", "chem", "queued", 255, "en"],
];

export function sampleDay(now: number): State {
  const base = Math.ceil(now / (5 * MIN)) * 5 * MIN;
  return {
    blockers: [],
    history: [{ at: now, text: "Sample day loaded", by: "Desk" }],
    reports: rows.map(([id, patient, test, station, stage, dueIn, lang, need]) => ({
      id: `R-${id}`, patient, test, station, stage, lang,
      promisedAt: base + dueIn * MIN,
      promiseKind: "report",
      need: need === undefined ? null : need === "waiting" ? { kind: "waiting" } : { kind: "doctor", at: base + need * MIN },
      told: [],
      readyAt: null,
    })),
  };
}

export const EXAMPLES = [
  "Biochem analyser band hai, 2 ghante mein theek ho jayega",
  "Thyroid wali machine band hai, engineer 2 ghante mein aayega",
  "R-1042 ka sample clot ho gaya, dobara lena padega",
  "Doctor ma'am ek ghante baad hi sign karengi",
  "Biochem machine chal gayi, samples laga diye",
  "Aaj lunch kaun la raha hai?",
];
