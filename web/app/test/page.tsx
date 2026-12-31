import type { Metadata } from "next";
import Link from "next/link";
import { ReadingTest } from "@/components/ReadingTest";
import { CASES } from "@/evals/cases";

export const metadata: Metadata = { title: "Reading test, Promise Desk" };

export default function Page() {
  return (
    <main className="prose">
      <Link href="/">Back to the desk</Link>
      <h1>How well does the AI read staff messages?</h1>
      <p>{CASES.length} messages with a known right answer. The practice set may be looked at while improving the instructions. The unseen set is only for scoring. We wrote all of them, so real staff messages may be harder.</p>
      <p>The rule for choosing a model was set before any results: the cheapest one that never accepts a wrong machine or time, and fills at least 90% of forms fully right.</p>
      <ReadingTest />
    </main>
  );
}
