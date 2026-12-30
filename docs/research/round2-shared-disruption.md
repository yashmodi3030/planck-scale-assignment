# Round 2: trying to disprove the "shared disruption" hypothesis

Researched 2026-12-31. Desk research only: no interviews, no site visits.

**Hypothesis under test:** one internal event silently breaks many customer promises; staff know in minutes (usually on WhatsApp); customers find out late by chasing; nobody works out who is affected, in what order, and what to tell each.

**Tags:** `link | source date | confidence`. "n/d" = no date seen. **[UNVERIFIED]** = not opened (search summary only, or the fetch failed). **Guess** = my inference. **[VENDOR]** = the seller says it.

## Verdict

| Industry | Verdict | Why, in one line |
|---|---|---|
| Diagnostic centre | **Weakened, best of the three** | The duty and the shared causes are real, but the size of the problem in small labs is unmeasured, and large labs already produce the affected-patient list |
| Car service centre | **Weakened badly** | Parts delays look job-specific and a sick technician touches a handful of cars; no evidence of one event breaking many promises (**guess**) |
| Real estate developer | **Dead as a "disruption event" product** | Slips are slow, partly public through RERA filings, and telling buyers carries legal consequences; this is not a minutes-scale event (**guess**) |

What fell, clause by clause:

| Clause | Status |
|---|---|
| One event breaks many promises | Happens in labs (analyser, assay, LIS). Share of all late jobs: **unknown**; may be a minority |
| Staff know within minutes in a WhatsApp group | **No evidence found either way** |
| Customers find out by chasing | Round 1 complaints fit, but none was traced to a shared cause |
| Nobody works out who is affected, order, message | **False in general** (reference labs, airlines, status pages, ERP do parts of it). Untested for small Indian businesses |

## 1. Frequency and cost

| Claim | Source | Confidence |
|---|---|---|
| NABL-accredited biochemistry lab, 439 non-conformities: 76.8% isolated, 21.2% intermittent, 2.1% chronic; equipment 19.8%, supplier 0.45% | [JCDR 20(3) BC19-23](https://www.jcdr.net/articles/PDF/22571/85000_R3_Final_PD(OM_PS)_PF1(PS)_F(NK)_PF1redo(PS_NK)_PFA(SS)_PN(IS).pdf), 2026-03-01 | high for that lab. These are non-conformities, **not late reports**, and one "isolated" breakdown can still hit many patients |
| Delhi hospital audit: 16% of outpatient results late; equipment breakdown explained 40 of 61 delayed tests; process fixes took lateness under 3% | [BMJ Open Quality via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6830465), data 2013 | **[UNVERIFIED]**, old, one site. Strongest support for the hypothesis |
| Nepal university hospital: reagent stock-out 101 delayed reports (5.0%), random analyser breakdown 66 (3.3%), maintenance 23 (1.1%) | [PMC6416806](https://pmc.ncbi.nlm.nih.gov/articles/PMC6416806/), n/d | **[UNVERIFIED]**; denominator not confirmed. If these are shares of delayed reports, shared causes are about 1 in 10 |
| Vadodara hospital: equipment breakdown 20% of listed delay causes, reagent stock-out 0 | search summary, link to paper not isolated | **[UNVERIFIED]**, low |
| 2012 sub-Saharan survey: testing interruptions blamed on reagent stock-outs 47% (7/15), equipment 20% | search summary | **[UNVERIFIED]**, old, tiny, not India |
| Visakhapatnam government hospital: analyser failures and a switched-off machine left 700 samples unrun and new samples refused | [Coastal Times](https://thecoastaltimes.in/king-george-hospital-patients-face-delays-amid-lab-equipment-failure/), 2025-08-14 | med, one news report; says nothing about how patients were told |
| Referral lab ARUP held or cancelled 13% of specimens received, mostly for order or specimen errors (per-sample causes, not shared ones) | [ADLM](https://myadlm.org/cln/articles/2014/january/psf-quality-sendout), 2014-01 | high, US, old |
| Stalled unsold inventory, top 7 cities: about 1.56 lakh units, nearly 90% from pre-RERA launches | [ICRA](https://www.icra.in/Rating/DownloadResearchSummaryReport?id=6814), data Dec 2025 | high; measures stalled stock, not milestone slips |

No rupee cost of a shared disruption was found for any of the three industries. No Indian data on workshop parts delays or technician absence.

## 2. How it is handled, and in what order

| Claim | Source | Confidence |
|---|---|---|
| ISO 15189:2022 clause 7.4.1.1(b): the lab needs a procedure to notify users of delayed results, "based on the impact of the delay on the patient" | [ISO/FDIS 15189 copy](https://nata.com.au/files/2022/09/ISO_FDIS_15189_E.pdf), 2022 | high for the final draft; the published standard was not opened |
| Clause 7.6.4 requires downtime plans for information systems; 7.8 requires continuity plans | same | same |
| A review of NABL 112 practice says patients should be told of incidents that could harm them, including reporting delays | [J Lab Physicians](https://jlabphy.org/translating-global-standards-to-local-practice-comparing-international-organization-for-standardization-151892012-and-2022-with-implementation-insights-from-the-national-accreditation-board-for-test/), 2026-08-25 | med, secondary; NABL 112 itself not opened |
| A US hospital lab's downtime policy: LIS staff notify users of the outage and expected duration. No priority order given | [University of Toledo](https://www.utoledo.edu/policies/utmc/laboratory/pdfs/3364-107-313.pdf), 2025-01-04 | high for that site |
| Labcorp sends each client a daily delay report: reason, fix, expected date, impacted specimen count, and named impacted patients grouped by ordering doctor | [Labcorp flyer](https://www.labcorp.com/content/dam/labcorp/files/m-a/incyte-diagnostics/link/1397810_FLY_HHS%20Test%20Down%20Delay%20Flyer_Final_Secured.pdf), 2025 | high [VENDOR] |
| Dealer guidance for long parts delays: give reason and length, call weekly, offer loaner. Nothing on who to call first | [CDK Global](https://cdkglobal.com/insights/communicating-long-car-parts-delays-service-customers), 2025-01-03 | med [VENDOR], US |

Limits of the ISO point: it binds only accredited labs (a small minority, see round 1), "user" may mean the requesting doctor or client rather than the patient, and a phone call satisfies it. **No source showed the order in which an Indian business tells its customers.**

## 3. Does proactive notice help?

**For**

| Claim | Source | Confidence |
|---|---|---|
| UK flight disruption: 34% satisfied with update frequency; 57% wanted more information; those unhappy with communication claimed compensation more often (36% vs 27%) | [CAA/Yonder](https://www.caa.co.uk/publication/download/25554), 2025-07 | high; survey, correlation only |
| Delay announcements improve call-centre performance in counterfactual analysis (in-queue, not outbound) | [Yu, Allon, Bassamboo, Management Science](https://ideas.repec.org/a/inm/ormnsc/v67y2021i12p7417-7437.html), 2021 | high (abstract) |
| Utility customers given outage updates score markedly higher (for example 745 vs 673, business, 2014) | [J.D. Power](https://www.jdpower.com/business/press-releases/2025-electric-utility-business-customer-satisfaction-study/), 2014-2025 | **[UNVERIFIED]**; correlation |
| Cloud provider field experiment: proactive onboarding education cut support questions 19.55% in week one (not delay notices) | [MSOM](https://pubsonline.informs.org/doi/fpi/10.1287/msom.2015.0547), 2016 | **[UNVERIFIED]** |

**Against (backfire)**

| Claim | Source | Confidence |
|---|---|---|
| Food delivery field experiment, orders up to 15 minutes late: customers phoned with an apology reordered less than those not called (74.8% vs 78.8%, n=3,083), were less satisfied (7.37 vs 8.23 of 10) and spent less over 90 days | [MSI working paper 21-130](https://www.msi.org/wp-content/uploads/2021/07/MSI_Report_21-130.pdf), 2021 | high; small delays, apology not plain notice, US (**guess**) |
| Published version: apologies for unnoticed failures backfire, and more than plain notification does | [J Consumer Research 53(1)](https://academic.oup.com/jcr/article/53/1/1/8364031), online 2025-12-03 | high (abstract) |
| Authors advise notifying without apologising, or staying silent, if the customer would not notice | [Phys.org](https://phys.org/news/2026-03-customer-backfire.html), 2026-03-13 | med |

**No study was found showing that outbound delay notices reduce inbound calls.** Figures of 30-60% seen in search are vendor claims **[UNVERIFIED]**.

Product rule that follows (**guess**): notify only when the customer will notice or must act; state the fact, new time and next step; no reflex apology.

## 4. Closest competitors

None found that does all of: one internal event, affected customers, priority order, individual drafted messages, for a small Indian business. None was trialled, and absence in search is not proof.

| Rank | Product | Does | Lacks |
|---|---|---|---|
| 1 | [Labcorp delay report](https://www.labcorp.com/content/dam/labcorp/files/m-a/incyte-diagnostics/link/1397810_FLY_HHS%20Test%20Down%20Delay%20Flyer_Final_Secured.pdf) | event to impacted patients, reason, ETA | B2B report to doctors; in-house to one large US lab; no patient messages or ranking |
| 2 | [Fieldproxy](https://www.fieldproxy.ai/ai-scheduling-dispatch-software) [VENDOR] | sick technician: visits unassigned, reassignment ranked by skill, distance, free time and SLA; customers whose time changes get automatic messages or drafts | field service, not labs or workshop bays; no parts-delay handling |
| 3 | [Amadeus Passenger Recovery](https://amadeus.com/en/portfolio/airlines/passenger-recovery) [VENDOR] | flight disruption: priority rules, automatic re-accommodation, notifications | airlines only. **[UNVERIFIED]** |
| 4 | [Atlassian Statuspage component subscriptions](https://support.atlassian.com/statuspage/docs/enable-component-subscriptions/) | notifies only subscribers of the affected component | same message to all; no jobs, promised times or ranking |
| 5 | [Dynamics 365 impact analysis](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-agent-impact-analysis-review-changes) | supplier delay to impacted sales orders and customers | enterprise ERP; no customer drafts seen; prerelease. **[UNVERIFIED]** |

Also relevant:
- [supply-disruption-agent](https://github.com/maebied23/supply-disruption-agent), n/d: a public prototype that traces a supplier delay to customer orders, ranks by customer tier and queues templated messages for approval. The core idea is easy to build.
- [Zendo LIMS](https://www.zendolims.com/lab-equipment-management-software.html) [VENDOR]: from a breakdown, lists tests run on that machine since its last good check (suspect past results, not pending promises); no client notice.
- [CrelioHealth](https://creliohealth.com/lims/lims-software/saas-lims-software) [VENDOR]: turnaround-breach alerts go to technologist and supervisor; no patient delay notice described. Likely the cheapest thing for an incumbent to add (**guess**).
- [Garage360](https://garage360.io/features/appointments) [VENDOR]: search summary says bulk move plus notify; the page did not render. **[UNVERIFIED]**

## 5. Strongest case against

1. **Rare.** Most lateness in the evidence is per-sample or per-job (handling, sign-off, approvals). The one lab with a recurrence split found 77% isolated (with the caveat above).
2. **Small numbers when it happens.** A workshop advisor handles about 4 cars a day (round 1, derived from 2017 data). Calling the affected ones takes minutes (**guess**). A single-site lab can filter its pending list by department and send one template (**guess**).
3. **A bulk message is enough when the cause is shared:** same reason, same new time. Individual drafting matters only when promises differ (doctor waiting, surgery, travel, fasting redraw). How often that happens: unknown.
4. **Sometimes silence pays,** and owners may not want a system that records and announces their misses (**guess**). A developer may also be cautious because revised dates affect buyers' legal claims (**[UNVERIFIED]** [advisory](https://www.freepressjournal.in/mumbai/consumer-connect-beware-before-consenting-to-a-revised-possession-date-says-expert)).
5. **The hard part is data, not messages.** Mapping "analyser X is down" to patients needs test-to-machine mapping and promised times per order; round 1 found usable timestamps are often missing even in a hospital.
6. **Feature, not product** for LIMS, garage software or CRM (**guess**).

## What survives

A narrower claim: **in a pathology lab, when a machine, reagent or outsourced batch fails, list the pending promises it breaks, rank them by impact on the patient or referring doctor, and give the front desk messages to approve.** Treat it as one trigger inside the round 1 "live promise per order" idea, not as the platform's core. No support yet for one shared engine across the three industries.

**Cheapest disproof:** for 4 weeks, at 3 labs, log every late report with its cause and how many other patients that cause hit. Drop the idea if events hitting 5 or more patients are under about 2 a month, or explain under about 20% of late reports (thresholds are my **guess**). Also ask what was done the last time the analyser stopped.

## Could not find

- Share of late jobs from shared vs one-off causes, in small Indian labs, workshops or developers.
- Downtime or stock-out frequency in small or standalone Indian labs.
- Any evidence about WhatsApp groups, or time from event to customer learning of it.
- Priority order used when telling customers.
- Controlled evidence that outbound delay notices cut calls.
- Indian workshop figures on parts delays or technician absence.
- How often developers tell buyers about a slipped slab, and by what means.
- Blocked or unreadable: PMC, Europe PMC, BMJ, ResearchGate, J.D. Power, INFORMS.
