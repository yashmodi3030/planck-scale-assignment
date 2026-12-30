# "Ready at Five": late promised delivery in car service (round 3)

Desk research only, 31 Dec 2026. No interviews, no workshop visits. Builds on `auto-service-centre.md` and `first-hand-accounts.md` and does not repeat them.

**The idea:** for a service advisor in India. Flag cars that will miss the promised time, name the blocker (parts, approval, technician, washing queue), draft an update with a reason and a new time.

**Reading the citations:** `[link | source date | confidence]`. "n.d." = no date. **[UNVERIFIED]** = I saw only a search summary, not the page. Pages were read through a fetch tool that condenses them, so check wording and numbers against the source before quoting. **(guess)** = my inference.

## Verdict

- The problem is real but **badly measured in India**. The only Indian on-time figure I could open is one small dealership study.
- The idea as described is **not new abroad**. Flagging at-risk cars and drafting updates both exist, though I did not find them together with advance prediction in any product.
- The weak link is **data**: flagging depends on a live, true status for each car. I found nothing showing Indian workshops have it.
- **Do not build yet.** Count first (section 6).

## 1. Promised delivery time: the data

### India

| Finding | Source |
|---|---|
| One Hyundai dealership, 100 customers: 58% got the car at the promised time, 29% were late by up to half a day, 13% by more than a day. Customer recall, not job records. Student paper | [[IJAMRED](https://www.ijamred.com/volume2/issue3/IJAMRED-V2I3P205.pdf) \| May–Jun 2026 \| low–med] |
| J.D. Power 2023 India CSI: vehicle pick-up is 19% of the score, second of five factors. The release gives **no** on-time or kept-informed figure. 5,480 owners | [[J.D. Power release](https://japan.jdpower.com/sites/japan/files/file/2026-01/2023171%2520India%2520CSI.pdf) \| Nov 2023 \| high] |
| 2018: 31% of customers waited at the dealership (21% in 2014); 55% of those waiting had the car within three hours. 9,045 owners | [[Autocar Pro](https://www.autocarpro.in/news-national/hyundai-tops-2018-india-customer-service-index-tata-motors-mahindra-follow-closely-jd-power-study-41116) \| Oct 2018 \| med] |
| 2015: 85% got the car back the same day (70% in 2014). Same day is not "on time" | J.D. Power 2015 release, **[UNVERIFIED]** (site refused) |
| 2017: 79% received all the listed advisor communication, which includes status updates | J.D. Power 2017 release, **[UNVERIFIED]** |
| Workshop layout study: delivery itself took up to 3 hours, blamed on poor supervision. Thin paper; city and sample not confirmed | [[IJETAL](https://bansalgroup-assets.s3.ap-south-1.amazonaws.com/STG/Ijetal/IJETAL_08-2025_02.pdf) \| 2025 \| low] |

I found no Indian figure for the effect of lateness on satisfaction, or for the share of customers told about a delay. I found no public OEM dealer standard on revised delivery times.

### Elsewhere (not India)

| Country | Finding | Source |
|---|---|---|
| Mexico | Delivered on the promised date 89% of the time, down 2 points. 6,530 owners | [[Motormania on J.D. Power](https://motormania.com.mx/noticias/satisfaccion-servicio-automotriz-mexico-byd-jd-power-2026/) \| 2026 \| med] |
| Mexico | 2017: on-time delivery was the most impactful measure (+67 points), met 85% of the time | J.D. Power 2017 Mexico, **[UNVERIFIED]** |
| Indonesia | 2017: 84% said the car was ready by the promised time | J.D. Power 2017 Indonesia, **[UNVERIFIED]** |
| Malaysia | 2019: 86% kept informed of status (74% in 2018), with a 119-point satisfaction gap between informed and not. 12% were not told when the car would be ready | [[paultan.org on J.D. Power](https://paultan.org/2019/08/15/j-d-power-2019-malaysia-customer-service-index-mitsubishi-keeps-top-spot-toyota-honda-gain-ground/) \| Aug 2019 \| med] |
| Vietnam | 2018: 88% were told when the car would be ready (96% in 2017); 81% of those were kept updated (93%) | [[VIR on J.D. Power](https://vir.com.vn/jd-power-service-initiation-weakest-link-in-customer-experience-65580.html) \| 2018 \| med] |
| Peru | Lean pilot at a large dealer group: late deliveries fell from 28% to 8%, without any prediction software in the description | [[LACCEI paper](https://zenodo.org/records/6575013) \| 2019 \| med, one pilot] |

The satisfaction gaps are correlations. They do not show that a message causes the gain.

## 2. Causes of late delivery

**India: I found no percentage breakdown.** In the Hyundai study customers blamed spare parts, workshop congestion and extra work found at inspection, with no shares given [[IJAMRED](https://www.ijamred.com/volume2/issue3/IJAMRED-V2I3P205.pdf) | 2026 | low].

| Elsewhere | Figures | Source |
|---|---|---|
| Ecuador, one multi-brand workshop, 373 surveys | Of delay complaints: washing 26.3%, spare parts 23.7%, mechanical work 21.1%, payment, scheduling and desk processes 28.9% | [[IEOM paper](https://www.ieomsociety.org/brazil2020/papers/924.pdf) \| 2020 \| med–low] |
| Indonesia, express maintenance | Share of lead time (not of late cars): waiting for service 34%, service 28%, washing 16% | [[IJIEM](https://publikasi.mercubuana.ac.id/index.php/ijiem/article/download/8873/3976) \| n.d. \| low–med] |
| US, vendor advice | Says most misses come from advisors over-booking capacity or assuming parts will arrive. No data | [[Dealer1](https://www.dealer1solutions.com/blog/the-service-advisors-checklist-for-keeping-a-tight-promise-time) \| n.d. \| vendor claim] |

Neither study shows approval wait or technician shortage as a measured share. Washing being this large suggests (guess) a queue board for washing may matter as much as anything clever.

## 3. What dealers use today, and does staff keep it up?

| Tool | What staff must do | Do they? |
|---|---|---|
| Paper job card, job progress board, job controller | Advisor writes the promised time; controller allots and tracks; someone moves the card | Unknown. A former advisor-side account says the advisor keeps asking the controller or walks to the floor (`first-hand-accounts.md`) |
| Dealer job roles | A Mahindra dealer's posting: advisor tells customers of any schedule change; job controllers watch actual against planned time [[Sireesh Auto](https://www.sireeshauto.com/career.html) \| n.d. \| high that it is written] | Written duty only |
| DMS / tablet at check-in | Advisor enters job and promised time. 58% of Indian customers saw a tablet used at check-in in 2018 [[Autocar Pro](https://www.autocarpro.in/news-national/hyundai-tops-2018-india-customer-service-index-tata-motors-mahindra-follow-closely-jd-power-study-41116)] | Check-in yes for many; mid-job updates unknown |
| Status screens for waiting customers | Keep status current. Maruti workshops had these by 2012 [[Autocar Pro](https://www.autocarpro.in/feature/marutis-service-car-owners-thumbs-3613) \| Nov 2012 \| med, old] | Unknown |
| Maruti owner app, "live service updates" | Depends on dealer entry (guess) | **[UNVERIFIED]**: [Play listing](https://play.google.com/store/apps/details?id=com.maruti.icp) did not load fully |
| Indian garage software, WhatsApp status | Change the job status; message goes out. AllWheels offers job-status and ready messages [[AllWheels](https://www.allwheels.io/garage-management-software-india) \| n.d. \| vendor claim]. No late alert on that page | Unknown |

**No source measures whether Indian workshop staff keep job status current.** This is the biggest open question.

## 4. Competitors

| Product | Flags lateness | Drafts or sends update | Staff effort | Source and limit |
|---|---|---|---|---|
| **MDD Service Workflow** | At-risk list against promised time, from car location and time in stage. Rules, no forecast described | No automated message described | Advisor hangs a tracking tag; technicians do nothing extra | [[MDD](https://mdd.io/mdd-service-workflow/) \| n.d. \| vendor claim; says 250+ dealerships] |
| **Hexxy** | Shows orders past promise time, waiting on parts or approval (after the fact) | Drafts an update per repair order; advisor sends | Reads one DMS (PBS) | [[Hexxy](https://hexxy.ca/) \| n.d. \| vendor claim; adoption unknown] |
| Nexcore | Warns about an hour before the promise | Sends customer a new time | Staff keep stage and bay current | [[Nexcore](https://nexcore-solutions.com/articles/track-where-every-repair-order-on-shop-floor-auto-repair-shop) \| Dec 2026 \| vendor claim; a custom build, not a shelf product] |
| Dealer1 | Capacity and parts ETA tracking, promise-time reports | Delay notices to the team | DMS entry | [[Dealer1](https://www.dealer1solutions.com/blog/the-service-advisors-checklist-for-keeping-a-tight-promise-time) \| n.d. \| vendor claim] |
| UpdatePromise, Kimoby, myKaarma, Xtime, Tekion | Status messaging; no late prediction seen | Varies | DMS-linked | **[UNVERIFIED]** |
| ANI Technologies (Ola's company) patent | Predicts service completion time (wait plus work) from vehicle and centre history | Customer message not seen in the part read | Not a product | [[US12087109B2](https://patents.google.com/patent/US12087109B2/en) \| granted Sep 2024 \| high that it exists; about a fifth of the page read] |

- **Closest product:** MDD for flagging, Hexxy for drafting. Both are North American.
- In India I found status-change messages but no late-risk alert. Absence in search is weak evidence.
- The patent needs a legal look before building a completion-time predictor. I have not assessed scope; it is a US patent.

## 5. Is it the same problem as a late lab report or a late flat?

### Lab report

| Matches | Does not match | Evidence |
|---|---|---|
| A promised time, a blocker, a front desk that hears from the customer | A lab has timestamps from the sample system; a workshop status is mostly in people's heads (guess) | One New Delhi hospital lab: 16%, 13%, 13% late over three months [[BMJ Open Quality](https://pmc.ncbi.nlm.nih.gov/articles/PMC6830465/), 2019, 2013 data; from `first-hand-accounts.md`] |
| Phoning customers about delays became standard work there | Main cause was one step (result verification) and fixing it needed **no software** | same |
| Recorded status can be wrong | There, 11 of 61 logged delays were booking errors, not real lateness | same |
| | Delay can affect care, and the party to notify is the requester: labs should have a process for that | [[CAHO slides](https://caho.in/files/Release%20of%20reportsresults%20by%20Dr%20Anurag%20Bansal.pdf), n.d., med–low; secondary for ISO 15189] |
| | Causes differ: billing and collection queues, workload, IT outages, transport, repeat samples | [[AIIMS Patna study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12863637/), published Jan 2026, 2022 data; causes are perceptions, and the paper's own figures conflict] |

**Carries over: partly.** The "tell them before they ask" step carries. The blockers and data do not. (guess)

### Flat handover or repair

| Matches | Does not match | Evidence |
|---|---|---|
| A promised date, a blocker, a customer left chasing | Months or years, not hours, so a daily "at risk" list means little (guess) | |
| | A handover date has statutory consequences (refund or interest under RERA s.18), so a drafted reason and new date is a legal record; a builder may avoid sending one (guess) | RERA s.18 as summarised in search, **[UNVERIFIED]** |
| | Dates given to the regulator and to the buyer can differ | Mumbai press report, **[UNVERIFIED]** |
| Post-handover snag repair is closer in shape to a car job | I found no reliable data on how often snag dates are missed | none |

**Carries over: weakly** to handover, **unknown** for repairs. (guess)

## 6. Strongest reason not to build, and what would settle it

**The reason:** the product can only flag what it can see. If nobody records that a car is waiting for a part, an approval, a technician or a wash, no model knows it. If staff *do* record it, a sorted list by promised time does most of the job, and the DMS or a board can show it (guess). Either way the AI part is small: drafting a short message.

Supporting points:
- Advisors walk the floor to find out (`first-hand-accounts.md`).
- A vendor with a large installed base uses physical tracking tags so technicians need not type (MDD).
- The measured fixes I found were process changes (Delhi lab, Peru dealers).
- Authorised dealers run OEM systems, and at least one OEM app already advertises live updates **[UNVERIFIED]**.
- An honest "it will be late" may not be welcome where targets include on-time delivery: advisors may push the date quietly (guess).

**Evidence that would settle it** (two weeks, two or three workshops, on paper; thresholds are my guesses):

| Measure | Kill if |
|---|---|
| Cars ready after the promised time, from job records | Under about 10% |
| When the advisor first knew a late car would be late | Mostly under 30 minutes before the promise |
| Status in board or DMS against the car's real state, spot-checked 4 times a day | Wrong more than about 1 in 4 |
| Late cars whose customer was told before asking | Most are already told |
| Blocker for each late car | One fixable cause (such as washing) dominates: fix that instead |
| Who would pay, after seeing the counts | Nobody |

A cheap trial before code: an advisor keeps a four-column sheet (car, promised, blocker, new time) and sends updates by hand. If they stop within a week, software will not save it (guess).

## 7. Not found

- Any India-wide share of cars ready when promised, or of customers told about delays.
- Indian percentage breakdown of delay causes.
- Effect of lateness on satisfaction in India.
- Public OEM dealer standards on promise time and revised time.
- Any evidence on how current Indian job boards or DMS statuses are.
- A current US on-time or kept-informed figure.
- A product in India that predicts lateness.
- jdpower.com, Business Standard, ResearchGate and CarToq refused some pages; I did not work around this.
