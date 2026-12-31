// The tutorial, step by step. Each step names the only part of the page that can be used while it is open.
import type { Action } from "./core";
import type { Setup } from "./setup";

/** What the person can do that moves the tutorial on. */
export type Did = Action["type"] | "picked" | "read" | "opened";
export type TourStep = {
  id: string;
  title: string;
  text: (s: Setup) => string;
  targets: string[];
  /** The step ends when the person does this. Without it, the step has a button. */
  done?: Did;
  button?: string;
  /** Shown but not usable: there is nothing to do here yet. */
  look?: true;
  /** After a reload the half-filled form is gone, so go back to the step that starts it. */
  resume?: string;
};

export const STEPS: TourStep[] = [
  {
    id: "welcome", title: "Learn the desk in two minutes", button: "Start the tutorial", targets: [],
    text: ({ business, type, words: w }) => `You are at the front desk of ${business}, an invented ${type}. Every ${w.person} was promised a time. When work gets stuck, Promise Desk shows who will be let down and writes the message to send them. You will do one full round yourself.`,
  },
  {
    id: "rail", title: "Today's promises", button: "Next", look: true, targets: [".rail"],
    text: ({ marker, words: w }) => `Each ${marker === "tube" ? "tube" : "key tag"} is one ${w.item}, standing at the time you promised it. Its top colour shows the ${w.station.toLowerCase()} it needs. The red line is now. A red ${marker} means that ${w.person} needs a message.`,
  },
  {
    id: "pick", title: "Something has gone wrong", done: "picked", targets: [".examples li:first-child"],
    text: () => "Staff write messages like this on WhatsApp all day. Click this one to paste it in.",
  },
  {
    id: "read", title: "Let the AI read it", done: "read", resume: "pick", targets: [".composer [type=submit]"],
    text: () => "The AI turns the message into a short form. That is its only job. In this tutorial its answer is a saved one, so you need no account yet. Click Read message.",
  },
  {
    id: "check", title: "You check the form", done: "block", resume: "pick", targets: [".answer label", ".answer [type=submit]"],
    text: ({ words: w }) => `Compare the problem, the ${w.station.toLowerCase()} and the time with the message. You can correct anything. Nothing changes until you click Save problem.`,
  },
  {
    id: "affected", title: "Now you know who is affected", button: "Next", look: true, targets: [".headline", ".rail"],
    text: ({ words: w }) => `One message from staff, and the app has worked out every ${w.person} who will be let down. Plain arithmetic does this, not AI.`,
  },
  {
    id: "problem", title: "Someone has to fix it", button: "Next", look: true, targets: [".problems"],
    text: () => "The problem stays here until it is solved, with the person to chase and what to ask them.",
  },
  {
    id: "open", title: "Start with the first name", done: "opened", targets: [".tell .row:first-child .row-head"],
    text: ({ words: w }) => `The ${w.people} hurt most by the wait are at the top. The red line says why. Click the first one to open it.`,
  },
  {
    id: "approve", title: "Approve the message", done: "tell", resume: "open", targets: [".row-body .draft"],
    text: ({ words: w }) => `The new time and the message are ready, in the ${w.person}'s own language. Change either if you like, then click Approve and copy message. The app never sends anything: you paste it into WhatsApp yourself.`,
  },
  {
    id: "ready", title: "When the work is done", done: "ready", targets: [".row.ok .row-body > .button"],
    text: ({ words: w }) => `That message is copied, and the ${w.person} moved to "Has the right time". Here is one of the ${w.items} in that list. Say the work has just finished: click Mark ${w.item} ready.`,
  },
  {
    id: "solved", title: "When the problem is over", done: "clear", targets: [".problems li:first-child .button"],
    text: () => "Staff say it is working again. Click Mark as solved, and all the times are worked out afresh. Reading a message that says so does the same.",
  },
  {
    id: "add", title: `Your own list`, button: "Next", targets: [".add"],
    text: ({ words: w }) => `Add one ${w.item} here, or paste a whole list from a sheet. Open both and look. Unclear rows are pointed out, never guessed. Everything stays in this browser.`,
  },
  {
    id: "history", title: "Who did what, and when", button: "Next", targets: [".history"],
    text: () => "Every change is written down, with whether AI read it. Click History to see what you just did.",
  },
  {
    id: "connect", title: "Read your own messages", button: "Next", targets: [".ai"],
    text: () => "To have your own messages read, or to record a voice note, connect an OpenRouter account. Reading one message costs a small fraction of a rupee. You can do it now or later. Without it, Fill in by hand opens the same form and everything else works.",
  },
  {
    id: "finish", title: "That is the whole desk", button: "Start using it", look: true, targets: [".top nav", ".replay"],
    text: ({ words: w }) => `Lab and Car service are the same product set up for two businesses. For your own ${w.items}, choose Start an empty day at the bottom. Click Tutorial to see this again.`,
  },
];

export const resumeAt = (step: number) => {
  const back = STEPS[step]?.resume;
  return back ? STEPS.findIndex((s) => s.id === back) : step;
};
