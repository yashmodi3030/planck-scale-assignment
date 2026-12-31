// Everything specific to this industry and this lab. The rules in core.ts know none of it.
export const LAB = "Sunrise Diagnostics";
export const SIGNOFF_MINUTES = 15;

export const STATIONS = {
  haem: { name: "Haematology analyser", short: "Blood count", minutes: 30 },
  chem: { name: "Biochemistry analyser", short: "Sugar, kidney, liver", minutes: 60 },
  immuno: { name: "Immunoassay analyser", short: "Thyroid, vitamins", minutes: 75 },
  coag: { name: "Coagulation analyser", short: "Clotting", minutes: 30 },
  outside: { name: "Outside lab", short: "Sent out", minutes: 120 },
} as const;
export type StationId = keyof typeof STATIONS;

type Words = { en: string; hi: string; hinglish: string };
type Kind = {
  name: string;
  scope: "station" | "reports" | "all";
  owner: string;
  next: string;
  reason: Words;
};

export const KINDS = {
  machine: {
    name: "Machine not working",
    scope: "station",
    owner: "Lab technician",
    next: "Call the service engineer and get a time",
    reason: { en: "a lab machine needs repair", hi: "लैब की एक मशीन ठीक की जा रही है", hinglish: "lab ki ek machine theek ho rahi hai" },
  },
  stock: {
    name: "Reagent or kit finished",
    scope: "station",
    owner: "Stores",
    next: "Confirm when the supply will arrive",
    reason: { en: "we are waiting for a testing supply", hi: "जाँच की एक सामग्री आनी बाकी है", hinglish: "testing ka ek saamaan aana baaki hai" },
  },
  outside: {
    name: "Outside lab is late",
    scope: "station",
    owner: "Send-out coordinator",
    next: "Call the outside lab and get a time",
    reason: { en: "our partner lab is taking longer", hi: "हमारी सहयोगी लैब को अधिक समय लग रहा है", hinglish: "hamari partner lab ko zyada time lag raha hai" },
  },
  sample: {
    name: "Sample missing or not usable",
    scope: "reports",
    owner: "Collection desk",
    next: "Arrange a fresh sample with the patient",
    reason: { en: "we need a fresh sample from you", hi: "हमें आपका नया सैंपल चाहिए", hinglish: "humein aapka naya sample chahiye" },
  },
  signoff: {
    name: "Waiting for doctor's sign-off",
    scope: "all",
    owner: "Pathologist",
    next: "Sign the finished reports, or name a stand-in",
    reason: { en: "the doctor still has to check it", hi: "डॉक्टर की जाँच बाकी है", hinglish: "doctor ka final check baaki hai" },
  },
  system: {
    name: "Power or software down",
    scope: "all",
    owner: "Lab in-charge",
    next: "Get power or software back and share a time",
    reason: { en: "our systems are down", hi: "हमारा सिस्टम बंद है", hinglish: "hamara system band hai" },
  },
  unknown: {
    name: "Cause not known yet",
    scope: "station",
    owner: "Lab in-charge",
    next: "Find out why, then update this",
    reason: { en: "the lab needs more time", hi: "लैब को और समय चाहिए", hinglish: "lab ko thoda aur time chahiye" },
  },
} as const satisfies Record<string, Kind>;
export type KindId = keyof typeof KINDS;
export type Lang = keyof Words;

export const LANGS: Record<Lang, string> = { en: "English", hi: "Hindi", hinglish: "Hinglish" };
