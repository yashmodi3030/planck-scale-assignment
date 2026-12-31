import type { Setup } from "../setup";

const business = "Highway Auto Care";

// Times are guesses for a made-up workshop. A real one sets its own.
export const car: Setup = {
  id: "car",
  business,
  type: "car service centre",
  words: { item: "car", items: "cars", person: "customer", people: "customers", prefix: "J", number: "Job card number", work: "Car and work", station: "Work area" },
  marker: "tag",
  finalMinutes: 30,
  finalName: "final check and bill",
  stations: {
    bay: { name: "Service bay and lift", short: "Regular service, brakes, clutch", minutes: 90, color: "#2f7f79" },
    align: { name: "Wheel alignment machine", short: "Alignment, balancing", minutes: 45, color: "#d29a12" },
    electric: { name: "Electrical and AC", short: "Battery, wiring, AC, scanner", minutes: 75, color: "#4a7fcf" },
    body: { name: "Body and paint", short: "Dent, paint booth", minutes: 180, color: "#b8527a" },
    outside: { name: "Outside workshop", short: "Machining, glass, sent out", minutes: 180, color: "#82919a" },
  },
  kinds: {
    machine: {
      name: "Equipment not working", scope: "station", owner: "Floor supervisor", next: "Get it repaired, or move the cars to another bay",
      reason: { en: "a workshop machine needs repair", hi: "वर्कशॉप की एक मशीन ठीक की जा रही है", hinglish: "workshop ki ek machine theek ho rahi hai" },
    },
    part: {
      name: "Part not available", scope: "reports", owner: "Parts in-charge", next: "Confirm when the part will arrive",
      reason: { en: "we are waiting for a part", hi: "एक पार्ट आना बाकी है", hinglish: "ek part aana baaki hai" },
    },
    approval: {
      name: "Waiting for the customer's approval", scope: "reports", owner: "Service advisor", next: "Call the customer with the finding and the price", needsCustomer: true,
      reason: { en: "we need your approval before we go on", hi: "आगे काम के लिए आपकी मंज़ूरी चाहिए", hinglish: "aage kaam ke liye aapki approval chahiye" },
    },
    staff: {
      name: "Mechanic not available", scope: "station", owner: "Floor supervisor", next: "Give the job to someone else, or get a time",
      reason: { en: "our mechanic is not available right now", hi: "हमारे मैकेनिक अभी उपलब्ध नहीं हैं", hinglish: "hamare mechanic abhi available nahi hain" },
    },
    outside: {
      name: "Outside workshop is late", scope: "station", owner: "Service advisor", next: "Call the outside workshop and get a time",
      reason: { en: "our partner workshop is taking longer", hi: "हमारी सहयोगी वर्कशॉप को अधिक समय लग रहा है", hinglish: "hamari partner workshop ko zyada time lag raha hai" },
    },
    final: {
      name: "Final check or bill is held up", scope: "all", owner: "Billing desk", next: "Finish the check and the bill for cars that are done", finalOnly: true,
      reason: { en: "the final check and bill are not done yet", hi: "आख़िरी जाँच और बिल बाकी है", hinglish: "final check aur bill baaki hai" },
    },
    system: {
      name: "Power or software down", scope: "all", owner: "Workshop manager", next: "Get power or software back and share a time",
      reason: { en: "our systems are down", hi: "हमारा सिस्टम बंद है", hinglish: "hamara system band hai" },
    },
    unknown: {
      name: "Cause not known yet", scope: "station", owner: "Floor supervisor", next: "Find out why, then update this",
      reason: { en: "the workshop needs more time", hi: "वर्कशॉप को और समय चाहिए", hinglish: "workshop ko thoda aur time chahiye" },
    },
  },
  need: { by: "Needs the car", waiting: "Waiting in the lounge now" },
  phrases: {
    en: {
      open: (n, id) => `Hello ${n}, this is ${business} about your car, job card ${id}.`,
      willMiss: (t) => `It will not be ready by ${t}.`,
      missed: (t) => `It was due at ${t} and is not ready yet.`,
      reason: (w) => `Reason: ${w}.`,
      contact: "Please call your service advisor.",
      newTime: (t) => `New time: ${t}. You do not need to come before that.`,
      update: (t) => `We do not have a new time yet. We will message you by ${t}.`,
    },
    hi: {
      open: (n, id) => `नमस्ते ${n}, ${business} से आपकी गाड़ी, जॉब कार्ड ${id} के बारे में सूचना।`,
      willMiss: (t) => `गाड़ी ${t} तक तैयार नहीं होगी।`,
      missed: (t) => `गाड़ी ${t} तक मिलनी थी, अभी तैयार नहीं है।`,
      reason: (w) => `कारण: ${w}।`,
      contact: "कृपया अपने सर्विस एडवाइज़र को कॉल करें।",
      newTime: (t) => `नया समय: ${t}। उससे पहले आने की ज़रूरत नहीं है।`,
      update: (t) => `नया समय अभी पता नहीं है। हम आपको ${t} तक मैसेज करेंगे।`,
    },
    hinglish: {
      open: (n, id) => `Namaste ${n}, ${business} se aapki gaadi, job card ${id} ke baare mein.`,
      willMiss: (t) => `Gaadi ${t} tak ready nahi hogi.`,
      missed: (t) => `Gaadi ${t} tak milni thi, abhi ready nahi hai.`,
      reason: (w) => `Wajah: ${w}.`,
      contact: "Please apne service advisor ko call karein.",
      newTime: (t) => `Naya time: ${t}. Usse pehle aane ki zaroorat nahi hai.`,
      update: (t) => `Naya time abhi pata nahi hai. Hum aapko ${t} tak message karenge.`,
    },
  },
  examples: [
    "Alignment machine kharab hai, 2 ghante mein chalu ho jayegi",
    "J-2046 ka clutch plate nahi aaya, vendor kal bhejega",
    "J-2043 mein brake disc bhi gaya hai, customer se approval lena hai",
    "Billing wala system atka hai, gaadiyan ready khadi hain, 1 ghanta lagega",
    "Alignment machine chalu ho gayi",
    "Kal Sunday ko workshop khula hai kya?",
  ],
  practice: {
    event: "blocked", kind: "machine", station: "align", report_numbers: [], quote: "Alignment machine kharab hai",
    time_quote: "2 ghante mein chalu ho jayegi", time_means: "works_again", back_in_minutes: 120, back_at_clock: "",
  },
  sample: [
    [2038, "Ritu S.", "Baleno, washing and bill left", "bay", "signoff", 40, "hinglish", "waiting"],
    [2039, "George T.", "City, wheel balancing", "align", "running", -15, "en"],
    [2040, "Salman Q.", "Creta, wheel alignment", "align", "queued", 90, "hinglish"],
    [2041, "Kavita B.", "Swift, 20,000 km service", "bay", "running", 90, "hi"],
    [2042, "Peter D.", "Nexon, wheel alignment", "align", "queued", 120, "en", 150],
    [2043, "Manoj V.", "WagonR, front brakes", "bay", "queued", 150, "hinglish"],
    [2044, "Asha P.", "i20, AC not cooling", "electric", "running", 105, "hi"],
    [2045, "Harpreet K.", "Innova, 60,000 km service", "bay", "queued", 180, "hinglish", 240],
    [2046, "Naveen R.", "Dzire, clutch change", "bay", "queued", 210, "en"],
    [2047, "Shabnam A.", "Venue, bumper paint", "body", "running", 150, "hinglish"],
    [2048, "Deepak J.", "Thar, wheel alignment", "align", "queued", 165, "hi", "waiting"],
    [2049, "Anjali M.", "Tiago, battery drain", "electric", "queued", 195, "en"],
    [2050, "Suresh N.", "Ertiga, windscreen", "outside", "queued", 255, "hi"],
    [2051, "Maria L.", "Brezza, door dent", "body", "queued", 270, "en", 330],
  ],
};
