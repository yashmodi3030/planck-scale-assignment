# Round 3: "Late Report Desk" deep dive

Researched 2026-12-31. Desk research only: no interviews, demos or product trials. 30 searches, 34 pages opened.

**The idea.** For the front desk of a small or mid-size Indian diagnostic lab: shortly before a promised report time is missed, list the promises about to break, work out why from messages staff already send, name who must act, and draft the patient's message for approval.

**Tags:** `link | source date | confidence`. "n/d" = no date seen. **[UNVERIFIED]** = not opened. **[VENDOR]** = the seller says it. **Guess** = my inference. Pages were read through a fetch tool that summarises, so check exact figures before quoting them outside.

Builds on [diagnostic-centre.md](diagnostic-centre.md), [first-hand-accounts.md](first-hand-accounts.md) and [round2-shared-disruption.md](round2-shared-disruption.md).

## Verdict

**Weaker as a standalone product, unchanged as a problem.** Indian labs do report late and outsourced tests are a visible cause. But one vendor already sells most of the plumbing, and in two studies about a third of delays had no single cause to "work out". No study of a standalone lab was found.

## 1. Indian studies on late reports

All are hospital labs. Most measure against the lab's own target, **not a time promised to a patient**.

| Setting, data year | Sample | Late | Causes | Source, confidence |
|---|---|---|---|---|
| Gujarat academic hospital, biochemistry, outpatients, 2011-12 | 75,499 specimens | 5.6% (6.4% in 2011, 4.6% in 2012) | share of late: no specific reason 35%; processing 17%; **outsourced + home collection 15%** (one category); collection-centre wait and transport 13%; transcription 4%; analyser load or breakdown 3%; misplaced reports or wrong time entry 3%; **validation 2%** | [PMC4175690](https://pmc.ncbi.nlm.nih.gov/articles/PMC4175690/), 2013 paper, high for that lab, old |
| IGIMS Patna, biochemistry, outpatients, 2-year study | 154 outpatient samples | 50.6% overall; monthly 71-88% in year 1, 11-33% in year 2 | no specific reason 36%; processing 18%; **outsourcing 14%**; collection wait 12%; machine-to-software lag 5%; analytical glitches 4%; **validation 1%** | [PMC10314370](https://pmc.ncbi.nlm.nih.gov/articles/PMC10314370/), 2023, med (small) |
| Dehradun teaching hospital, histopathology, NABL, 2016-18 | 11,012 specimens | 4.5% (501) | share of late: restain/resection 30%; regross 20%; processing 14%; special stains 12%; inadequate fixation 10%; incomplete clinical details 8% | [JCDR 14(11) EC06](https://jcdr.net/articles/PDF/14213/45377_CE%5BRa1%5D_F(SHU)_PF1(F_Vi_KM)_PFA(KM)_PN(SL).pdf), 2020-11, high for that lab |
| Secunderabad private tertiary hospital, stat chemistry, outpatients, 2013 | 183 analysed | 45% over 60 minutes | transport named most common; instrument failure 3 occasions; no percentages by cause | [IJRMS 2(4)](https://www.msjonline.org/index.php/ijrms/article/download/2430/2300/0), 2014-11, low-med (text is internally loose) |
| Kachchh hospital, biochemistry, year not stated | 500 samples (text also says 450) | 3% to 16% by test | transport, shift change; no percentages | [GAIMS J Med Sci 5(2)](https://gjms.gaims.ac.in/index.php/gjms/article/download/423/209/2715), 2025, low (inconsistent) |
| AIIMS Patna, biochemistry and haematology, 2022 | 201,552 of 521,822 records usable | under 1% met total-time benchmarks (benchmarks look ill-fitted) | median total 278 min; **median validation 26 min biochemistry, 44 min haematology**; post-analytical about 18% | [PMC12863637](https://pmc.ncbi.nlm.nih.gov/articles/PMC12863637/), 2026-01, high for timings |
| Surat civil hospital, biochemistry, 2014 | 334 samples | not reported | report transport was 77% of outpatient turnaround time (22.5 h) | [IJCBR 6(4)](https://ijcbr.in/archive/volume/6/issue/4/article/15275), 2019, low-med |

Also already on file: the New Delhi lab (16% late, verification timing, [BMJ Open Quality](https://pmc.ncbi.nlm.nih.gov/articles/PMC6830465/), 2019).

**Record versus reality**
- New Delhi: 11 of 61 "delayed" tests had no sample; software marked all tests booked on the first sample. Same BMJ link, high, one site (already on file).
- Gujarat: misplaced reports **or** wrong time entries, 3% of late. PMC4175690, high.
- AIIMS Patna: over 60% of records were excluded, mostly impossible time intervals. PMC12863637, high.
- **[UNVERIFIED]** A Delhi COVID molecular lab logged missing forms or samples at 0.04% (search summary only).

**What this says about the idea** (guess)
- Outsourced tests (14-15%) support tracking the outside lab.
- "Waiting for sign-off" was 1-2% of late reports in two studies and the main cause in the New Delhi one. It varies by lab.
- "Machine down" was small in the Gujarat split (3% including workload), against 40 of 61 in the New Delhi reason log.
- About 35% "no specific reason" means many delays are small waits adding up. No staff message will name a cause. A timer can still flag them.

## 2. What Indian lab software does when a report will be late

"Not seen" means not on the pages opened. It does not prove the feature is absent. No demo-video text was read.

| Product | Late or TAT alert | Reason | Patient delay notice | Outside lab | Source, date |
|---|---|---|---|---|---|
| **CrelioHealth** [VENDOR] | Yes: dashboard flags samples nearing deadline; "TAT Exceeded Enhancements in Operations Dashboard" also lists samples not collected or received; "Operational Exceptions" (hold, error, delayed) | Blog advises "TAT Breach Reason Codes"; a product field was not seen | **Unclear**, see below | "Sample Outsourcing", status across outside locations; lecture "Outsource Management" (locked) | [TAT blog](https://blog.creliohealth.com/how-to-set-the-tat-for-your-laboratory-tests/) 2026-11-13; [Q2 2024](https://blog.creliohealth.com/crelio-product-updates-latest-enhancements/); [Q2 2023](https://blog.creliohealth.com/unlock-the-new-creliohealth-product-updates-quarter-ii-2023/); [samples](https://creliohealth.com/lims/lab-sample-management/sample-management-system) n/d; [academy](https://academy.creliohealth.com/courses/creliohealth-basic-us/lectures/54865098) n/d |
| **Flabs** [VENDOR] | "TAT Management": flags urgent reports before they run late; Within/Out of TAT status | not seen | not seen | send-out tagging, "live dashboard of pending, in-transit, and reported samples" | [home](https://www.flabslis.com/) n/d; [outsourcing](https://flabslis.com/blogs/lab-test-outsourcing) 2026-05-04 |
| **Drlogy** [VENDOR] | "Real-Time Report Status Updates" tells staff of delays | not seen; "Detailed Report Tracking Logs" for bottlenecks | not seen (ready and unviewed notices only) | not seen | [page](https://www.drlogy.com/plus/medical-lab-software-report-tracking) n/d |
| **LabSmart** | not seen; TAT times printed on report | not seen | not seen ("Report ready SMS" only) | "Outsource test" as billing category | [page](https://labsmartlis.com/features/lab_reporting) n/d [VENDOR] |
| **Attune** [VENDOR] | not seen (panic alert is for critical values) | not seen | not seen | batch tracking to processing centre | [page](https://attunelive.com/lab-information-system-benefits/) n/d |
| **AyusLab** [VENDOR] | TAT compared with standard; search summary says pre-breach alerts **[UNVERIFIED]** | not seen | not seen | reference-centre summaries only | [features](https://ayuslab.com/ayuslab_feature) n/d |
| **Lisfi** [VENDOR] | colour-coded TAT monitoring; "real-time TAT alerts" across branches in higher tier | article lists causes, no field described | not seen | article names forgotten send-outs | [blog](https://lisfi.in/blog/reduce-turnaround-time-diagnostic-lab) 2026-12-02 |
| **Fyond / GoClixy** [VENDOR] | alert to technician near deadline, escalation to lab in-charge after | reports include "delay reasons"; how captured not said | not seen | not seen | [blog](https://fyond.com/blog/diagnostic-lab-sample-tracking-whatsapp-reports-india) 2025-05-15 |
| **MocDoc** [VENDOR] | "Missed or delayed sample alerts" (samples, not reports) | not seen | not seen | not seen | [blog](https://mocdoc.com/blog/digital-lims-improves-tat-accuracy-nabl-readiness-2026) 2026-01-08 |
| **Dr Lably, eLab** | nothing found **[UNVERIFIED]** | | | | search only |

**The patient notice question.** CrelioHealth's US pages say communication is automated for "TAT-exceeded tests" and name staff, doctors and patients as recipients of automated communication generally, without saying who gets the late one ([informatics](https://creliohealth.com/us/lims/lab-automation/laboratory-informatics-software), [LIS](https://creliohealth.com/us/lis/lis-system/laboratory-information-system), n/d, [VENDOR], low). Its [WhatsApp post](https://blog.creliohealth.com/whatsapp-integration-for-your-lab-improves-patient-engagement/) (updated 2026-06-19) lists registration, order and ready messages, no delay message. A demo must settle this.

A messaging vendor publishes a ready "report running late" WhatsApp template ([DMly](https://dmly.io/send-lab-reports-on-whatsapp/), 2026-11-19, [VENDOR], high that it exists). The message itself is not a moat.

### Closest product: CrelioHealth

Not seen in it: (1) a reason filled in from what staff already write, (2) a named person who must act on each late promise, (3) a per-patient delay draft a person approves, (4) one front-desk list ordered by promised time and patient impact. All four are small additions to software that already holds the orders and timestamps (guess).

## 3. What reviews complain about

**No review opened complains about late-report handling.** That cuts both ways: it may not hurt enough to mention, or users do not expect software to do it (guess). Samples are tiny and skew positive.

| Product | Complaints | Source, confidence |
|---|---|---|
| CrelioHealth | glitches, needs good internet, confusing interface changes | [SoftwareSuggest](https://www.softwaresuggest.com/pathology-lab-software), n/d, low |
| CrelioHealth patient app | login and verification failures; old report shown first; 2.8 from 26 ratings | [App Store India](https://apps.apple.com/in/app/livehealth/id1078847801), 2024-25, med (patients, not labs) |
| CrelioHealth | **[UNVERIFIED]** slower support, lag, weak holiday cover, limited customisation | Capterra and G2 refused the fetch |
| LabSmart | letterhead customisation, limited follow-up support, test panels printing in reverse | [Techjockey](https://www.techjockey.com/detail/labsmart), 2026-05, med (five reviews) |
| Drlogy | none stated | [Techjockey](https://www.techjockey.com/reviews/drlogy-lab), 2023, low (four reviews) |
| eLab | report timing display, wanting features easier to find | SoftwareSuggest, n/d, low |
| Flabs, Attune | nothing usable | |

## 4. Who feels the cost

| Who | Evidence | Source, confidence |
|---|---|---|
| Patient with a deadline | Apollo ordered to pay Rs 14,750 when a paid RT-PCR report did not arrive before a flight | [Bar & Bench](https://www.barandbench.com/news/failure-to-produce-rt-pcr-test-result-before-flight-bengaluru-consumer-forum-directs-apollo-hospitals-to-pay-compensation), 2023-06-26, high; one hospital chain, unusual case |
| Out-of-town patient | 4-day wait for routine results meant a 3-day stay; thyroid and gynaecology tests 3-4 days after a lab contractor change | [Tribune](https://www.tribuneindia.com/news/himachal/igmc-shimla-doctors-complain-of-delay-in-lab-reports-440703), 2022-10-12, med; public hospital, one anecdote |
| Doctors | complained about the same delays | same |
| Lab: lost patients, referrals, refunds, staff time | **no measured number found** | vendor pages give only illustrations |

## 5. Strongest reason not to build it

**The product needs the lab's order, promised time and sample status. Whoever holds those can add the rest, and already has most of it.** CrelioHealth and Flabs sell TAT flags and outside-lab status. If the lab has such software, Late Report Desk is an add-on needing its data. If it does not, there is no reliable promised time or status to read, and staff messages alone will miss the silent delays (the 35% above). Also, the best-documented fix was a process change (a fixed verification time), not software. All judgment; the price of CrelioHealth may keep small labs off it, which would reopen the gap.

**Evidence that would settle it** (thresholds are my guess)
1. At 3-5 small labs, log every promised report for 2 weeks: missed or not, cause, whether anyone could see it 30 minutes ahead, whether a staff message named the cause before the due time, whether the patient was told or had to call.
2. At each, record the software in use and what it showed at that moment.
3. In a CrelioHealth and a Flabs demo, let a test exceed TAT: who is told, is a reason asked, does the patient get anything?

**Stop if:** under about 3 missed promises a day; or a staff message names the cause for under half of them; or labs' current software already shows the list and they ignore it. **Continue if:** misses are frequent, mostly foreseeable, the software is billing-only, and an owner will pay for the list without a LIMS change.

## Could not find

- Any late-report study from a standalone or small private Indian lab, or one measured against the time promised to the patient.
- A cause split that isolates outsourced tests in a private lab.
- A count of repeat patients or referrals lost, refunds, or staff minutes spent on delays.
- Help-centre text showing exactly what CrelioHealth or others do at the moment of breach.
- Lab owners' or staff reviews about delay handling; any Google Play review text.
- Anything on Dr Lably's or eLab's late-report features.
- Blocked or unreadable: Capterra, G2, PubMed (cookies), one PMC page, a Research Square preprint (title only), one Play Store page (404).
