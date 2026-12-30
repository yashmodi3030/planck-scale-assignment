# Round 2: trying to disprove the "approval trail" idea

Desk research, 31 Dec 2026. No interviews or workshop visits. All pages accessed that day.

**Hypothesis tested:** workshop approvals already happen in WhatsApp or by phone, the "yes" is vague or partial, nobody checks the bill against it, the advisor takes the blame, and a tool that reads the existing chat and links each bill line to yes / no / unclear would prevent disputes without a new approval app.

**Tags:** `link | source date | confidence`. "n.d." = no date. **[UNVERIFIED]** = search summary only, or the page refused. **Vendor claim** = the source sells it. **Guess** = my inference. Opened pages were read through a fetch tool that summarises them, so check exact wording before quoting.

## Verdict: WEAKENED

- **Nearly dead:** "read the existing group-per-car chat through official access". Meta's official routes do not give software those groups.
- **Unproven:** vague or Hinglish yes as a cause of disputes; nobody checking the bill; advisor taking the blame. I found no direct evidence for any of the three, and none against the first or third.
- **Survives:** disputes over work billed without a clear approval are real, records decide some of them, and checking the final bill against approvals is a sensible control. Whether workshops need AI reading chats to do it is untested.

| Claim in the hypothesis | Result |
|---|---|
| Approvals happen in chat or phone | Partly. Also OEM and vendor approval links |
| Advisors make a group per car | One vendor page shows estimates posted in workshop groups. No proof of one per car or of how common |
| Yes is vague, partial, Hinglish | No evidence found either way |
| Nobody checks the bill | No evidence. Some job templates and software guides ask for the check |
| Advisor blamed at delivery | No evidence found |
| Tool can read the existing chat | 1:1 Business app chats yes. Groups no (official). Calls not shown |

## 1. Real cases

**Unapproved or disputed work**
- National Commission: dealer and workshop liable after the commission found a signed job card had been altered; ₹4,77,067 plus interest. The dealer's defence was that nothing was done without explicit approval. A written record was the thing in dispute, not a chat. [Indian Kanoon](https://indiankanoon.org/doc/184068066/) | 3 Jun 2024 | med-high
- District commission (Skoda workshop): the workshop's defence was that paid repairs could not start without the owner's approval; the order found fault with the initial ₹1,500 estimate and capped labour. It did not rule on the approval requirement. [casemine](https://www.casemine.com/judgement/in/5ad05ddbadd7b012c378d852) | 7 Nov 2017 | med
- Against: Gwalior commission held that billing beyond an insurer-approved estimate does not by itself show deficiency. It was an insurance-coverage dispute. [Outlook Money](https://www.outlookmoney.com/personal-finance/bhopal-car-owners-rs-822-lakh-repair-estimate-cut-to-rs-1-lakh-consumer-commission-upholds-insurers-payout) | decided 13 Nov 2026 | med
- An owner reports a ₹5.5 lakh bill for work they say they never approved. [Team-BHP](https://www.team-bhp.com/news/service-centre-bills-me-rs-55l-repairs-my-q3-without-my-consent) | n.d. | **[UNVERIFIED]**, low
- Forum owners report additives, cleaning and small items added without agreement. [Team-BHP](https://www.team-bhp.com/forum/indian-car-dealerships/247383-my-experience-after-sales-service-small-towns.html), [thread](https://www.team-bhp.com/forum/indian-car-scene/227958-incentives-service-advisors-receive-upselling-you-unnecessary-add-ons-2.html) | n.d. / about 2020 | **[UNVERIFIED]**, low

Note what these describe: items **never asked about**, or records altered. I found **no** case or review that turns on an ambiguous or partial "yes". A plain "is this line on the approved list?" check would catch the first kind without any language understanding.

**WhatsApp as proof**
- Telangana real estate appellate tribunal: WhatsApp messages were evidence of the agreed flat price, read with surrounding correspondence and conduct. Not a workshop or consumer-commission case. [LiveLawBiz](https://www.livelawbiz.com/rera/absence-of-formal-allotment-letter-cannot-be-used-to-reject-whatsapp-evidence-of-agreed-sale-price-telangana-reat-564327) | 29 Dec 2026 | med
- Electronic records need a certificate under s.63 of the Bharatiya Sakshya Adhiniyam, and a Delhi HC (Dell, 2024) ruling refused screenshots not put on the commission's record. [iPleaders](https://blog.ipleaders.in/whatsapp-chats-as-evidence-in-india/), [SCC Online](https://www.scconline.com/blog/post/2024/07/06/delhi-high-court-whatsapp-chats-inadmissible-evidence-without-proper-certification-rejects-dell-international-services-delay-condonation/) | 2024–26 | **[UNVERIFIED]**
- A consumer guide says an unitemised one-line phone "ok" is not informed consent for costly parts, and that commissions have "repeatedly held" each extra item needs specific approval. It names **no** ruling. [righttoinformation.wiki](https://righttoinformation.wiki/car-service-overcharging-unapproved-parts-india) | 25 Oct 2026 | low
- I found no consumer-commission order deciding whether a WhatsApp reply was enough consent for repair work.

## 2. Is WhatsApp really how approvals happen?

For:
- A vendor page for dealership service teams describes advisors posting estimates for approval into workshop WhatsApp groups, and replies getting missed. It does not say whether there is a group per car or whether customers are members (likely, from the wording). [Bow Chat](https://bow.chat/use-cases/group-monitoring-auto-dealership-service-advisors) | © 2026 | low-med, **vendor claim**
- A Maruti service advisor job ad asks for online or WhatsApp approval of estimates and noting extra work on the job slip. [Glassdoor](https://www.glassdoor.co.in/job-listing/service-advisor-maruti-suzuki-JV_KO0,15_KE16,29.htm?jl=1010041499395) | n.d. | **[UNVERIFIED]** (refused), low
- A Hyundai owner complaint mentions a repair WhatsApp group (already cited in `auto-service-centre.md`).

Against or mixed:
- Phone calls are a standard approval route. A job template has the advisor phone for approval of extra work and record who approved and when; WhatsApp is mentioned for delay updates. [Gully HR](https://www.gullyhr.com/job-descriptions/service-adviser) | n.d. | low-med (generic template)
- Maruti has its own item-by-item approval link (see round 1). [Team-BHP news](https://www.team-bhp.com/news/marutis-new-online-job-card-approval-system) | about 2018 | **[UNVERIFIED]**
- Indian garage software already sends an approval link from the garage's own WhatsApp. [GaragePulse](https://garagepulse.in/) | n.d. | high that it is offered
- **OEM ban:** I found no OEM policy forbidding WhatsApp. Absence of a result is not permission; dealer agreements are not public.
- **Training material, Hindi videos, advisor accounts:** found nothing useful. I did not search YouTube transcripts.

## 3. Closest competitors

I found no product that does the whole chain (chat or call → per-item yes/no/unclear → gate the invoice). That is a search result, not proof none exists.

| Product | What it does | What it lacks (per the page opened) |
|---|---|---|
| [Bow Chat](https://bow.chat/use-cases/group-monitoring-auto-dealership-service-advisors) | Syncs existing workshop groups; flags approval, parts and delay messages; reply-time escalation | No per-item approval record or invoice matching stated. **Nearest threat: same channel, same buyer** |
| [Velora](https://velora.ai/us/) | Reads job WhatsApp groups (voice notes, photos) via a linked spare number; logs each requested change and who asked; checks supplier invoices against delivery tickets | Construction only; change-order part is early access; no stated yes/no per client bill line. **Nearest in concept; easy to copy** |
| [Kenix](https://kenix.io/products/ai-analysis) | Detects authorisation decisions on repair-shop phone calls; integrates with US shop software | US; no WhatsApp; no invoice reconciliation stated |
| [GaragePulse](https://garagepulse.in/) | India, ₹499/month; approval link, re-approval when totals change | Does not read chats; needs the link; page does not say invoices are blocked without approval |
| [Periskope](https://periskope.app/blog/flag-whatsapp-queries-with-ai) | Linked-device inbox for existing groups; AI flags external questions | Flags queries, not approvals; no invoices |

All five descriptions are **vendor claims**. Also seen: Autorox guidance already says to compare the final invoice with the approved estimate and track mismatch rate ([Autorox](https://www.autorox.ai/post/service-advisor-onboarding-auto-workshop), n.d.). So the check itself is not a new idea.

## 4. Access: how software can get the chats

| Route | What it gives | Limits |
|---|---|---|
| **Coexistence** (Business app + Cloud API) | 1:1 history up to 180 days, contacts, live messages | **Groups are not synced.** Needs a Solution Partner or Tech Provider, app 2.24.17+, business opt-in; history sync must be done within 24 hours of onboarding, once. 20 messages/sec. [Meta](https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users) \| n.d. \| high |
| **Groups API** | Groups created through the API | Official Business Account only, max 8 participants, not available to Business app numbers. [Meta](https://developers.facebook.com/docs/whatsapp/cloud-api/groups) \| n.d. \| high. Cannot import existing groups ([Periskope](https://periskope.app/blog/whatsapp-groups-api-requirements-eligibility-limits), vendor, med) |
| **Linked-device tools** (QR/pairing) | Existing groups | Not an official Meta API. Terms bar unauthorised automated access and unauthorised collection of user information ([Terms](https://www.whatsapp.com/legal/terms-of-service), high for the text). Whether a given tool breaches them is a legal question I did not settle. Vendor blogs report bans, unverified |
| **Manual chat export** | Text, optionally media, one chat at a time | Manual work per car, which is the "new step" the idea wanted to avoid. [WhatsApp help](https://faq.whatsapp.com/1180414079177245) \| n.d. \| med. Anyone can turn on a setting that blocks export for a chat ([WhatsApp blog](https://blog.whatsapp.com/introducing-advanced-chat-privacy), 23 Apr 2025, high) |

Consequences:
- Official access only works if advisors talk to each customer **1:1 from a business number** on the Business app. Personal phones and per-car groups fall outside it (guess on how common those are).
- **Phone approvals are invisible** to a chat reader. I did not research call recording or the WhatsApp Calling API. If many yeses are by phone, "unclear" will swamp the output.
- DPDP duties apply to processing these chats (see round 1).

## 5. Diagnostic centre and developer

**Diagnostic centre: weak fit.**
- For: an Indian Express headline (2 Dec 2026) says a hospital was told to pay ₹31 lakh over an unauthorised TB test on a child billed at ₹1,200. It is a hospital, and only the headline was readable. [KioskNews copy](https://kiosknews.app/article/af6758b14919a00f) | Dec 2026 | low
- For: NABL guidance reportedly requires documented consent for some sampling. [NABL 112](https://nabl-india.org/wp-content/uploads/2019/02/NABL-112_Issue-No.-04.pdf) | about 2019 | **[UNVERIFIED]** (404). This is clinical consent, not price approval.
- Against: I found no ruling or complaint pattern about labs billing unprescribed or unagreed tests. The Tribune piece on diagnostic liability is about wrong reports. [Tribune](https://www.tribuneindia.com/news/comment/consumer-rights-diagnostic-centres-liable-for-negligence/) | 10 Nov 2024 | med
- Guess: tests are mostly fixed at order time from a prescription, so there is little mid-job approval to trace. The likelier check is "billed vs ordered", which lab billing software can do with rules.

**Developer: the idea holds in a different shape.**
- Extras and modifications need the allottee's consent (RERA s.14); a signed consent letter has been held binding. [Mondaq](https://www.mondaq.com/india/real-estate/886734/rera-authority-holds-that-allottees-are-bound-by-their-written-consent-under-section-14-and-are-estopped-from-withdrawing-it) | n.d. | **[UNVERIFIED]**
- Demand vs progress: Rajasthan RERA held a buyer could not be made to pay the balance while the project stayed stalled. [LiveLawBiz](https://www.livelawbiz.com/amp/rera/builders-demand-letters-cannot-justify-treating-buyer-as-defaulter-in-stalled-project-rajasthan-rera-561503) | 7 Dec 2026 | med
- Against: a demand is justified by the agreement and a certified milestone, not by a chat "yes". That is a different reconciliation with different data. One shared "every charge needs a yes" engine would cover only the extras.

## 6. Do workshops want it? Who pays?

- Advisors sell extra work and are partly judged on it (round 1 posting). A hiring guide reports incentives tied to labour and parts revenue. [GRPL India](https://grplindia.in/blogs/automobile-dealership-service-workshop-hiring-india-2026/) | 2026 | **[UNVERIFIED]**
- Forum posters describe per-item commissions on add-ons. [Team-BHP](https://www.team-bhp.com/forum/indian-car-scene/227958-incentives-service-advisors-receive-upselling-you-unnecessary-add-ons.html) | about 2020 | **[UNVERIFIED]** (refused), low
- Counter-evidence is thin: one job template judges conversion of extra work "without pressure on the customer" and accuracy of estimate against final invoice. [Gully HR](https://www.gullyhr.com/job-descriptions/service-adviser) | n.d. | low
- No evidence either way that any workshop has bought a tool to check bills against approvals.
- **Guess:** advisors will not want it if "unclear" lines cost them incentive. A buyer, if any, is the dealer principal or a multi-outlet owner worried about refunds, commission cases and manufacturer satisfaction scores. A tool that only *removes* revenue is hard to sell; one that also chases unanswered approvals is easier.

## Strongest argument against

The disputes with evidence behind them are mostly "you never asked me" or "the record was changed", not "my 'haan' was ambiguous". A simple approved-lines-only rule in the job card or invoice software handles the first, and Indian tools near ₹499/month already send approval links. Reading chats adds value only where staff will not record a decision, and exactly there (personal phones, groups, calls) the software has the least lawful access.

## What I could not find

- Any count of disputes caused by unclear approval, or any example of a Hinglish or partial yes leading to one.
- Evidence that advisors are blamed or penalised at delivery.
- Proof that per-car groups are common in Indian car workshops.
- OEM rules on WhatsApp, Hindi training material, first-hand advisor accounts. Team-BHP and Glassdoor refused fetches.
- A commission ruling on WhatsApp consent for repair work.
- Willingness to pay.

## Test that would settle it (guess)

With consent, take 50 closed job cards with extra work at two or three workshops. For each extra line, note the channel of approval (1:1 chat, group, call, link, in person, none) and whether a neutral reader finds a clear yes. Drop the chat-reading product if most approvals are calls or in person, or if unclear lines are rare. Keep the approved-lines check if unapproved lines do appear.
