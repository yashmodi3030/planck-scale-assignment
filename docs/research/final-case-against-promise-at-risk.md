# The case against "Promise at Risk"

Researched 2026-12-31. Desk research only: no interviews, demos or product trials. Over 30 web searches, 16 pages read. Builds on [round3-late-reports.md](round3-late-reports.md) and [round3-promised-time.md](round3-promised-time.md) and does not repeat them.

**Tags:** `link | source date | confidence`. "n/d" = no date seen. **[UNVERIFIED]** = seen only as a search summary. **[VENDOR]** = seller's claim. **Guess** = my inference. Pages were read through a tool that summarises them.

## Verdict: WEAKEN

The problem stands. The idea as described is weak in three places:

1. **The core assumption is untested.** I found nothing showing that staff messages name the cause of a late item before it is late.
2. **The AI part is thin.** Only reading a free-text or voice message needs a model.
3. **The pattern is not new.** Versions already ship in car dealerships and dental labs (seller pages only).

It is not killed: no product I saw does all of it for Indian diagnostic labs (weak evidence of absence).

## 1. How small Indian labs promise, and what happens on a miss

I could not answer this for small labs. No owner interview, video text or owner forum turned up.

| Finding | Source |
|---|---|
| One review of a Hyderabad chain: scan report promised for 2 pm the same day, still chasing two days later | [consumercomplaints](https://www.consumercomplaints.in/vijaya-diagnostic-centre-b111203/page/2) \| Apr 2023 \| low-med, chain, one person |
| Same page: thyroid report not ready at noon or at 8 pm; told at the desk to come next day, no advance word | same \| Jan 2024 \| low-med |
| Same chain: a 3 pm report moved to 5 pm, then 7 pm, blamed on a server outage | **[UNVERIFIED]** consumercomplaints, n/d |
| A Pune centre: 2-hour report not ready, no callback. Another: reports late by days | **[UNVERIFIED]** WorldOrgs and Justdial (both refused the fetch) |
| A Pune centre's visible reviews complain about waiting for the scan, not about late reports | [yappe](https://yappe.in/maharashtra/pune/chikitsa-diagnostic-centre/1822714) \| 2022-23 \| low, sample of 86 reviews |

**Guess:** where misses surface, the patient finds out by asking. The sample is far too small to say how often.

## 2. Does a product like this already exist?

| Product | At-risk list | Blocker | Owner | Approved customer update | Buyer voice |
|---|---|---|---|---|---|
| [Hexxy](https://hexxy.ca/) (car dealers), n/d, [VENDOR] | open jobs grouped by what holds them | yes | not stated | drafts; a person sends | none; page says its figures are illustrative |
| [Lab to Dent](https://labtodent.com/feature-details/bekleyen-isler/4) (dental labs), n/d, [VENDOR] | alert when a hold runs too long | hold reason | responsible person | not mentioned | none on page |
| [MDD](https://mdd.io/mdd-service-workflow/) (car dealers), n/d, [VENDOR] | against promise time | stage | advisor | no draft; says call first | two testimonials on time saved, e.g. knowing "at the 40-minute mark" |
| [Promitta](https://promitta.com/) (software sales), n/d, [VENDOR] | tracks customer promises | mismatch flags | risk names an owner | sends need human approval | none; early, invite only |
| [Cartage](https://cartage.ai/alert-customer-service-delivery-past-promised-date) (freight), n/d, [VENDOR] | passed deadlines | asks carrier the reason | no field | templates, optional auto-send | none |
| [Numa](https://numa.com/blog/automated-customer-status-updates-for-automotive-dealerships) (car dealers), n/d, [VENDOR] | no | status only | no | **no approval**: sends on status change | anecdotal satisfaction gains |
| [WarrantyHub](https://warrantyhub.com/homebuilder-warranty-software/) (builders), n/d, [VENDOR] | no overdue flag mentioned | no | trade | automatic on status | none real |

So "promise, blocker, owner, update" is a known shape. What I did not find is one product with a blocker read from staff chatter and one cause fanned out to many promises.

I found no independent buyer review of any of these features. G2 refused the fetch.

**Telling customers can backfire.** In food delivery, apologising for delays of up to 15 minutes lowered later ordering; a plain notice of the new time did better than an apology ([Northeastern on a Journal of Consumer Research paper](https://news.northeastern.edu/2026/03/12/apology-note-to-customer-research/) | 2026-03-12 | med, university summary, not a lab). A patient with a doctor's appointment is a different case (guess). **Design rule:** neutral wording, no apology by default, send only when a miss is near certain.

## 3. Does it carry over?

It works only if (a) a promised time is written down, (b) the wait is hours or days, (c) the blocker is inside the business.

| Industry | Result | Where it breaks |
|---|---|---|
| **Car service** | Carries best | Already sold abroad (above). On long repairs the date itself keeps moving: one dealer's reviews describe repeated new dates and unanswered calls over weeks to months ([reviews](https://www.consumercomplaints.in/pps-motors-b103492) \| 2019-2024 \| low). A list sorted by a date nobody believes is useless |
| **Home builder defects** | Mostly breaks | A Goa order shows the harm was a repair that kept failing since 2020, with no promised date reported ([Daijiworld](https://daijiworld.com/news/newsDisplay?newsID=1309195) \| 2026-03-15 \| med, one case). The thing to track is "reopened" and "next visit", not "about to be late" |
| **Dental lab** (fourth) | Shape carries, market taken | The blocker is often the customer (a dentist's approval), so the message is a request for action, not a delay update ([Lab to Dent](https://labtodent.com/feature-details/bekleyen-isler/4) \| n/d \| [VENDOR]) |

**Shared core that survives:** promise, current blocker, next person to act, what the customer was last told. **Not shared:** how lateness is predicted, and what counts as done.

## 4. What does AI do that a dropdown and a sorted list cannot?

| Part of the idea | Needs AI? |
|---|---|
| Find items near their promised time | No. A timer and a sort |
| "Machine down" puts many reports at risk | No. A test-to-machine lookup; two taps (guess) |
| Patient message | No. A template; one seller already publishes a late-report template (see round 3) |
| Owner of the next step | No. A rule per blocker |
| Read "analyser band hai" or a voice note into blocker and scope | **Yes. The only real AI job** |

**Do staff skip reason fields?** Yes, elsewhere:
- A hospital's delay-reason database had mixed completion, weekend gaps and many reason discrepancies ([Red2Green case study](https://fabnhsstuff.net/fab-stuff/red2green-days-patients-time-matters-case-study) | 2018-05 | med, one UK trust).
- Factory operators skip reasons when entry is slow or the list is long ([Fabrico](https://www.fabrico.io/blog/operator-downtime-reason-entry/) | n/d | [VENDOR], observations, no data).
- Operating-room delay reasons: 8.4% missing and 15.1% "other" ([Duke](https://nursing.duke.edu/sites/default/files/vanwinkle_article.pdf) | n/d | **[UNVERIFIED]**, PDF text unreadable).

**Do messages mention causes instead?** **No evidence either way.** Skipping a field does not mean the cause gets typed into a chat. Silent delays (queues, small waits) have nothing to type; round 3 found about a third of lab delays had no specific cause.

## 5. Strongest case against choosing it for this assignment

- **The demo would invent its own proof.** With made-up data, the candidate writes the staff messages that conveniently name causes. An assessor can see that.
- **"Where does AI belong" gets a weak answer:** one parsing step, with a one-tap button as a fair substitute.
- **Challenging the approach leads away from it:** to a timer, a sorted list and a template.
- **It needs live orders and promised times** from software that could add the rest (round 3).
- **The cross-industry claim is uneven:** good for cars, poor for builders.

**In its favour:** it is easy to demo, the shared core is clear, and saying "AI only reads the messy message; rules do the rest; cause unknown is allowed" is a defensible simplification (guess). If chosen, say that openly and do not sell it as new.

**Evidence that would settle it:** of real late or nearly late reports, how many had (a) a written promised time and (b) a staff message naming the cause before that time. High on both: keep it. Low on (b): drop the message reading, or drop the idea.

## 6. Half-day test

One person, one small lab, about 4 hours. Riskiest assumption: **the cause is written down somewhere before the promise is missed.**

1. With the owner's permission, list the last 10 late reports from their register or software. Note ticks and times only; copy no patient data or messages.
2. For each, ask staff to show: where the promised time was written; any message naming the cause, and its time; whether the patient was told or had to ask.
3. Ask the front desk to tap a reason for each. Note which they cannot name.

**Thresholds (guesses):** kill the message-reading idea if fewer than 5 of 10 have a cause written before the due time. Kill the product if most have no written promised time, or if 10 late reports take more than two weeks to find. Ten cases show direction only, from one lab.

**With no lab access:** ask two or three people who have worked a lab or service front desk to walk through yesterday's late items. Weaker, since it is memory.

## Could not find

- How small Indian labs set or state report times, or any owner's account of handling a miss.
- Any owner forum or video text on late reports.
- Any count of how often staff messages name a delay cause, in any industry.
- Independent buyer reviews of at-risk or delay-notice features (G2 refused).
- Any test of delay notices on patients or in India.
- Indian home-builder data on missed repair visit dates.
- Refused or unreadable: Justdial, WorldOrgs, G2, Wiley, Walden repository, one PMC page. Not worked around.
