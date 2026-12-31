import type { Setup } from "../setup";

const business = "Sunrise Diagnostics";

export const lab: Setup = {
  id: "lab",
  business,
  type: "diagnostic lab",
  words: { item: "report", items: "reports", person: "patient", people: "patients", prefix: "R", number: "Report number", work: "Test", station: "Machine or lab" },
  marker: "tube",
  finalMinutes: 15,
  finalName: "sign-off",
  stations: {
    haem: { name: "Haematology analyser", short: "Blood count (CBC), haemoglobin", minutes: 30, color: "#9277c4" },
    chem: { name: "Biochemistry analyser", short: "Sugar, kidney (KFT), liver (LFT), lipid", minutes: 60, color: "#d29a12" },
    immuno: { name: "Immunoassay analyser", short: "Thyroid (TSH, T3, T4), vitamins", minutes: 75, color: "#d4592f" },
    coag: { name: "Coagulation analyser", short: "Clotting (PT/INR, D-dimer), जमाव", minutes: 30, color: "#4aa3cf" },
    outside: { name: "Outside lab", short: "Sent out", minutes: 120, color: "#82919a" },
  },
  kinds: {
    machine: {
      name: "Machine not working", scope: "station", owner: "Lab technician", next: "Call the service engineer and get a time",
      reason: { en: "a lab machine needs repair", hi: "लैब की एक मशीन ठीक की जा रही है", hinglish: "lab ki ek machine theek ho rahi hai" },
    },
    stock: {
      name: "Reagent or kit finished", scope: "station", owner: "Stores", next: "Confirm when the supply will arrive",
      reason: { en: "we are waiting for a testing supply", hi: "जाँच की एक सामग्री आनी बाकी है", hinglish: "testing ka ek saamaan aana baaki hai" },
    },
    outside: {
      name: "Outside lab is late", scope: "station", owner: "Send-out coordinator", next: "Call the outside lab and get a time",
      reason: { en: "our partner lab is taking longer", hi: "हमारी सहयोगी लैब को अधिक समय लग रहा है", hinglish: "hamari partner lab ko zyada time lag raha hai" },
    },
    sample: {
      name: "Sample missing or not usable", scope: "reports", owner: "Collection desk", next: "Arrange a fresh sample with the patient", needsCustomer: true,
      reason: { en: "we need a fresh sample from you", hi: "हमें आपका नया सैंपल चाहिए", hinglish: "humein aapka naya sample chahiye" },
    },
    signoff: {
      name: "Waiting for doctor's sign-off", scope: "all", owner: "Pathologist", next: "Sign the finished reports, or name a stand-in", finalOnly: true,
      reason: { en: "the doctor still has to check it", hi: "डॉक्टर की जाँच बाकी है", hinglish: "doctor ka final check baaki hai" },
    },
    system: {
      name: "Power or software down", scope: "all", owner: "Lab in-charge", next: "Get power or software back and share a time",
      reason: { en: "our systems are down", hi: "हमारा सिस्टम बंद है", hinglish: "hamara system band hai" },
    },
    unknown: {
      name: "Cause not known yet", scope: "station", owner: "Lab in-charge", next: "Find out why, then update this",
      reason: { en: "the lab needs more time", hi: "लैब को और समय चाहिए", hinglish: "lab ko thoda aur time chahiye" },
    },
  },
  need: { by: "Doctor visit", waiting: "Waiting at the centre now" },
  phrases: {
    en: {
      open: (n, id) => `Hello ${n}, this is ${business} about report ${id}.`,
      willMiss: (t) => `It will not be ready by ${t}.`,
      missed: (t) => `It was due at ${t} and is not ready yet.`,
      reason: (w) => `Reason: ${w}.`,
      contact: "Please call or visit the desk.",
      newTime: (t) => `New time: ${t}. You do not need to come before that.`,
      update: (t) => `We do not have a new time yet. We will message you by ${t}.`,
    },
    hi: {
      open: (n, id) => `नमस्ते ${n}, ${business} से रिपोर्ट ${id} के बारे में सूचना।`,
      willMiss: (t) => `रिपोर्ट ${t} तक तैयार नहीं होगी।`,
      missed: (t) => `रिपोर्ट ${t} तक मिलनी थी, अभी तैयार नहीं है।`,
      reason: (w) => `कारण: ${w}।`,
      contact: "कृपया डेस्क पर कॉल करें या आएँ।",
      newTime: (t) => `नया समय: ${t}। उससे पहले आने की ज़रूरत नहीं है।`,
      update: (t) => `नया समय अभी पता नहीं है। हम आपको ${t} तक मैसेज करेंगे।`,
    },
    hinglish: {
      open: (n, id) => `Namaste ${n}, ${business} se report ${id} ke baare mein.`,
      willMiss: (t) => `Report ${t} tak ready nahi hogi.`,
      missed: (t) => `Report ${t} tak milni thi, abhi ready nahi hai.`,
      reason: (w) => `Wajah: ${w}.`,
      contact: "Please desk par call karein ya aayein.",
      newTime: (t) => `Naya time: ${t}. Usse pehle aane ki zaroorat nahi hai.`,
      update: (t) => `Naya time abhi pata nahi hai. Hum aapko ${t} tak message karenge.`,
    },
  },
  examples: [
    "Biochem analyser band hai, 2 ghante mein theek ho jayega",
    "Thyroid wali machine band hai, engineer 2 ghante mein aayega",
    "R-1042 ka sample clot ho gaya, dobara lena padega",
    "Doctor ma'am ek ghante baad hi sign karengi",
    "Biochem machine chal gayi, samples laga diye",
    "Aaj lunch kaun la raha hai?",
  ],
  practice: {
    event: "blocked", kind: "machine", station: "chem", report_numbers: [], quote: "Biochem analyser band hai",
    time_quote: "2 ghante mein theek ho jayega", time_means: "works_again", back_in_minutes: 120, back_at_clock: "",
  },
  sample: [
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
  ],
};
