# Automobile service centres in India: operations and first AI problem to solve

Desk research only, done 31 Dec 2026. No interviews, no workshop visits.

**How to read the citations:** `[link | source date | confidence]`. "n.d." means no date on the page. All pages were accessed 31 Dec 2026. **[UNVERIFIED]** means I saw only a search summary, not the page. **(guess)** means my inference. "Disproof" means what would overturn a key claim. Consumer complaints are one side's allegations.

## Bottom line

- **First user (recommendation):** the service advisor at a car workshop.
- **First problem:** turning a technician's finding into an explained, evidenced, priced, recorded yes or no from the customer, both at check-in and mid-job.
- **Honest caveat:** software that sends an approval link already exists, at an OEM (Maruti) and at Indian vendors (Autorox). The gap is the work needed to *fill* that link well. I have no direct evidence that advisors skip it. That is the first thing to test.

## 1. How it operates

Order assembled from a dealer job description, trade press and OEM pages. Role split for floor supervisor, parts and cashier is partly a guess.

| Step | Who | Tools |
|---|---|---|
| Reminder, booking or walk-in | CRM caller or advisor | Phone, OEM app, WhatsApp, DMS |
| Check-in, inventory, road test, complaints | Service advisor (SA) | Paper or tablet job card, photos |
| Estimate, promised time, approval | SA | DMS, verbal, online job card |
| Allot bay, diagnose | Floor supervisor, technician (guess) | Job card, diagnostic scanner, word of mouth |
| Parts check and issue | Parts in-charge | DMS; phone and WhatsApp at independents |
| Extra work found, revised approval | Technician → SA → customer | Phone call, SMS link, WhatsApp |
| Insurance jobs: survey, supplementary approval | Bodyshop advisor, surveyor, insurer | Email, portals, photos |
| Repair, quality check, wash | Technician, supervisor, washing staff | Checklist |
| Close job card, invoice, payment | SA, cashier | DMS or billing software (Tally etc., guess) |
| Delivery, then follow-up call | SA or CRM | Phone |

Evidence:
- A Maruti dealer's SA posting: receive vehicle, road test, open job card, share estimate and get approval, track promised time, sell value-added services, check quality and washing, close job card, present bill, deliver, follow up on day three. Targets include delivery on the promised time. [[Popular Maruti](https://popularmaruti.com/careers/service-advisor-service-division) | n.d. | high for that dealer]
- Maruti and Hyundai workshops averaged about 8–10 bays; a typical one had 7–8 advisors and 15–20 technicians. Regular service took 3–4 hours. Regular (non-premium) workshops did job cards manually. [[Autocar Pro](https://www.autocarpro.in/feature/india-oems-service-cars-26600) | Sep–Oct 2017 | med, old]
- Derived from the same article: 700–800 Hyundai cars a month per workshop over 7–8 advisors and about 26 days is roughly 4 cars per advisor per day. (my arithmetic, low)
- Maruti has sent an SMS link for added parts since at least 2018. The owner accepts or rejects each item and an advisor calls to confirm. [[Rushlane](https://www.rushlane.com/amp/maruti-customer-service-launch-new-system-12287133.html) | Nov 2018 | med]
- Maruti listed online job card approval, remote capture of requested repairs and e-invoicing in 2020. [[Maruti press release](https://www.marutisuzuki.com/corporate/media/press-releases/2020/may/no-compromises-to-safety-and-unmatched-convenience-maruti-suzuki-rolls-out-guidelines) | May 2020 | high that it was announced; adoption unknown]
- Hero MotoCorp offers booking, repair status, self-started job cards and invoices on WhatsApp. [[Autocar Pro](https://www.autocarpro.in/news-national/hero-motocorp-introduces-sales-and-aftersales-services-on-whatsapp-78958) | Apr 2021 | med]
- Phone still dominated booking: about 77% booked by calling the dealer workshop. [[J.D. Power 2021 CSI](https://japan.jdpower.com/node/10096) | Mar 2022 | high, old]
- Independents keep job cards on paper or spreadsheets and order parts by phone and WhatsApp, says a software vendor's CEO. [[Autocar Pro opinion](https://www.autocarpro.in/opinion-column/from-workshop-chaos-to-connected-networks-how-technology-is-rewriting-auto-repair-131532) | Mar 2026 | low–med, vendor]

## 2. People and their day

**Customer:** vehicle owner or driver. Wants to know what is wrong, what it will cost and when it will be ready.

| User | Day (partly guess) | What they are measured on |
|---|---|---|
| Service advisor | Morning check-ins, calls for approvals and status, evening billing and delivery | Promised-time delivery, value-added sales, follow-up, CSI, complaints ([posting](https://popularmaruti.com/careers/service-advisor-service-division)) |
| Technician | Works the job card, reports findings verbally | Jobs done (guess) |
| Bodyshop advisor | Chases surveyor, insurer, parts, customer | Claim jobs closed (guess) |
| Independent garage owner | Is advisor, cashier and buyer at once (guess) | Cash and repeat customers |

- J.D. Power links these advisor actions to satisfaction: multi-point inspection, explaining work beforehand, understanding needs, advice, technical knowledge. Score 848 with all vs 828 without, and 7% more spend. [[J.D. Power 2023 CSI](https://japan.jdpower.com/en/node/12711) | Nov 2023 | high for correlation; does not prove cause]
- Satisfaction starts falling after 20 minutes of handover, and is down 21 points past 30 minutes. So anything added at check-in must not slow it. [same | high]
- Workshops are pushed for volume, junior mechanic pay is low and attrition high. [[Autocar India opinion](https://www.autocarindia.com/auto-blogs/opinion-quality-of-two-wheeler-service-in-india-needs-to-improve-440975) | Aug 2026 | med, one columnist]

**Market shape:** unorganised garages about 64% of car repair, authorised dealers 32%, organised multi-brand chains 4% (S&P Global Mobility, as cited). [[Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) | Nov 2026 | med, second-hand; basis (value or volume) not stated]

## 3. Pains, ranked

Scores are **my judgment (guesses)** on 1–5, not measurements. Rank = frequency × cost × how badly served.

| # | Pain | User | F | C | Gap | Score |
|---|---|---|---|---|---|---|
| 1 | Work and charges not explained or evidenced; disputed extra work | SA | 4 | 4 | 3 | 48 |
| 2 | Promised date slips, no reason or new date given | SA, bodyshop advisor | 4 | 3 | 4 | 48 |
| 3 | Insurance job stuck between surveyor, insurer, garage, owner | Bodyshop advisor | 2 | 5 | 4 | 40 |
| 4 | Parts not available, job stalls | Parts in-charge, SA | 3 | 4 | 3 | 36 |
| 5 | Comeback: same fault returns | Supervisor, technician | 2 | 5 | 3 | 30 |
| 6 | Final bill above estimate | SA, cashier | 3 | 3 | 3 | 27 |
| 7 | Customer cannot verify work at independents | Garage owner | 4 | 2 | 3 | 24 |
| 8 | Unasked add-ons billed | SA | 3 | 3 | 2 | 18 |
| 9 | Technician finding lost or garbled on the way to customer | Technician, SA | (guess, folded into 1) | | | |

Pains 1 and 2 tie. I put 1 first because it has the only measured India evidence and it produces revenue, not just fewer complaints.

**1. Explanation and approval.** At check-in and whenever something new is found.
- 19% of customers who got work and charges explained before and after said charges exceeded expectations, against 45% with no explanation. [[J.D. Power 2023](https://japan.jdpower.com/en/node/12711) | Nov 2023 | high] *Disproof:* a controlled rollout where better explanation leaves surprise and disputes unchanged.
- 27% said the last service cost more than expected. [[J.D. Power 2021](https://japan.jdpower.com/node/10096) | 2022 | high]
- A Baleno owner alleges a clutch job grew into engine work, some without explicit approval, then a ₹55,000 revised estimate. [[complaint](https://www.consumercomplaints.in/nexa-varun-motors-ayyappanagar-banglore-service-issue-complaint-is-different-and-service-is-different-c3542379) | Jun 2026 | low]
- Cost: refunds, compensation, lost approvals, a car occupying a bay while waiting (bay idle time is a guess; I found no measure).
- Today: phone call, SMS link, WhatsApp photo, or nothing.

**2. "When will it be ready?"**
- A Hyundai owner reports a 20–25 day promise, three new dates, and in the owner's words "no any updated photos/ repair updated in wtsapp group." [consumercomplaints.in c3543497, link omitted because it contains a registration number | Jul 2026 | low]
- A myTVS customer alleges no car after 25 days, changing reasons, unanswered calls. [[Voxya](https://voxya.com/consumer-complaints/car-not-delivered-after-25-days/258099) | Jan 2026 | low]
- A Mahindra owner alleges 39+ days, unclear insurer status, unreachable representative. [[complaint](https://www.consumercomplaints.in/mahindra-automotive-service-center-uppal-subject-formal-complaint-against-car-dealership-and-icici-lombard-for-unreasonable-repair-delay-poor-communication-and-deficien-c3545406) | Oct 2026 | low]
- A dealer that missed a 20–25 day accident repair promise was ordered to pay ₹98,000 compensation, upheld on appeal. [[LiveLaw](https://www.livelaw.in/amp/consumer-cases/authorised-maruti-dealer-liable-for-failing-to-repair-accident-damaged-vehicle-within-promised-time-mp-state-consumer-commission-540804) | updated Jul 2026, 2016 accident | med]
- Status calls as a share of inbound calls: I found only US vendor figures with weak sourcing ([Numa](https://numa.com/blog/why-service-departments-struggle-high-call-volume-status-updates), 2026, **vendor claim, low**). No India figure.
- *Disproof:* a week of call logs in an Indian workshop showing status calls are a small share of advisor time.

**3. Insurance bodyshop.**
- Delays come from pending inspection, missing photos or forms, estimate queries after hidden damage, and garages not answering the insurer. [[Telangana Today](https://telanganatoday.com/car-insurance-claim-status-how-to-find-out-why-your-repair-approval-is-taking-longer) | Nov 2026 | med]
- A Nissan owner alleges a bill about double the estimate on an insurance body job. [[complaint](https://www.consumercomplaints.in/nissan-autorelli-nissan-authorized-service-centre-nerkundram-chennai-nissan-service-bill-amount-and-delay-delivery-c3540734) | Apr 2026 | low]

**4. Parts.**
- Owners report waits of a week to over a month for parts. [[LocalCircles](https://www.localcircles.com/a/public/post/lack-of-parts-with-the-authorized-service-centres/8142812cy) | Jan 2019 | low, old]
- "Parts availability causes 30–40% of extended turnaround": [vendor CEO column](https://www.autocarpro.in/opinion-column/from-workshop-chaos-to-connected-networks-how-technology-is-rewriting-auto-repair-131532), no source given. **Vendor claim, low.**

**5. Comebacks.**
- A Hero dealer was held deficient after repeated servicing failed to fix a bike: ₹20,000 compensation plus ₹10,000 costs, ex parte. [[LiveLaw](https://www.livelaw.in/consumer-cases/defective-bike-not-properly-repaired-despite-multiple-services-thrissur-commission-awards-30000-compensation-against-dealer-531229) | Apr 2026 | med]
- A columnist describes "chalta hai" workmanship and an unused torque wrench. [[Autocar India](https://www.autocarindia.com/auto-blogs/opinion-quality-of-two-wheeler-service-in-india-needs-to-improve-440975) | Aug 2026 | low] AI communication tools do not fix workmanship.

**6 and 8. Bill disputes and add-ons.**
- A Honda dealer billed over ₹26,000 of work not on the job card; refund plus ₹7,000. [[Tribune](https://www.tribuneindia.com/news/archive/chandigarh/courtesy-honda-penalised-for-unfair-trade-practices-442429) | Jul 2017 | med, old]
- An Audi dealer and Audi were ordered to refund ₹12,659 charged for parts under extended warranty. [[LiveLaw](https://www.livelaw.in/consumer-cases/chandigarh-district-commission-holds-audi-gurugram-and-kanish-motor-liable-for-charging-for-replaced-parts-covered-under-warranty-244724) | Dec 2023 | med]
- Forum owners report additives and AC disinfection added without consent. [Team-BHP](https://www.team-bhp.com/forum/technical-stuff/283616-4th-service-my-tata-tiago-i-fleeced.html) **[UNVERIFIED]** (site refused fetch)
- Note: add-on sales are an SA target, so some workshops may not *want* full transparency (guess). This matters for willingness to pay.

**7. Trust at independents.**
- Many owners get a verbal estimate and one total, with no parts and labour list or proof of replacement. [[Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) | Nov 2026 | med]
- The same article notes independents win on price, so itemising may expose or erode that advantage. [same | med]

## 4. Existing products and where each falls short

| Option | What it does | Price | Where it falls short |
|---|---|---|---|
| OEM DMS plus online job card (Maruti) | Itemised approval link, e-invoice | Bundled (guess) | Someone must type the finding and price; no evidence requirement found; brand-locked ([Rushlane](https://www.rushlane.com/amp/maruti-customer-service-launch-new-system-12287133.html)) |
| OEM WhatsApp and apps (Hyundai, Hero) | Booking, status, invoice | Free to owner | Status is only as good as what staff enter (guess). Hyundai details **[UNVERIFIED]** |
| Autorox | Drop-off photos, catalogue estimate, approval link with before/after photos, AI fault checklist | About $899/yr **[UNVERIFIED]** | Claims 1,400 India workshops and 80–85% checklist accuracy (**vendor**). Vendor says adoption is the obstacle ([Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892)) |
| GaragePlug | Job cards, inspections, WhatsApp | Quote only **[UNVERIFIED]** | Public detail thin |
| Low-cost Indian tools (GarageOS, AllWheels, MyBillbook) | Job card, GST bill, reminders | ₹999/mo; ₹2,999–9,999/mo; ₹399/mo **[UNVERIFIED]** | Typing-based record keeping (guess) |
| GoMechanic, myTVS | Multi-brand service platforms | Per job | Quality and communication complaints. GoMechanic: TrustScore 1.3 from 51 reviews, self-selected ([Trustpilot](https://www.trustpilot.com/review/www.gomechanic.in), Dec 2026, low) |
| Tekmetric (US) | Digital vehicle inspection (DVI) | $199 / $349 / $439 per month ([pricing](https://tekmetric.com/pricing), high) | US price and workflow. Shopmonkey similar **[UNVERIFIED]** |
| Voice AI (Haptik and others) | Booking, CSAT calls in Indian languages | ₹2–2.5/min at one vendor **[UNVERIFIED]** | Works on calls, not on what is happening in the bay. Haptik figures are unsourced **vendor claims** ([blog](https://www.haptik.ai/blog/ai-voice-agents-for-automotive), May 2026) |
| Paper plus WhatsApp plus phone | Free, familiar | ~0 | No single record, no proof of consent, finding lives in heads |
| Do nothing | | 0 | Accept surprise, disputes, repeat calls |

DVI is widely claimed to raise approval rates, but I saw only vendor-selected data **[UNVERIFIED]**.

## 5. Hard rules

- **Consumer Protection Act 2019:** faulty service can be "deficiency" (s.2(11)); deceptive practice is an unfair trade practice (s.2(47)). [[guide](https://righttoinformation.wiki/bike-service-refund-re-repair-rights-india) | updated Dec 2026 | med, secondary; I did not open the Act] Commissions look at job card, approval and records (cases above).
- **Bills:** the same guide cites the Consumer Protection (General) Rules 2020, rule 5, on bill contents. **[UNVERIFIED]** against the rules.
- **GST:** labour 18% (SAC 998714); most parts, tyres and batteries 18% since 22 Sep 2025; show labour and parts separately with HSN/SAC; separate invoices for insurer-approved and owner-paid work. [[TaxClue](https://taxclue.in/guide/gst-on-vehicle-repair) | Dec 2026 | med, secondary] *Disproof:* the current CBIC rate notification.
- **Warranty:** Maruti excludes unauthorised modifications, non-approved parts, adulterated fuel and missed prescribed service. The page does not say outside servicing voids cover. [[Maruti](https://www.marutisuzuki.com/arena/service/warranty) | n.d. | high for the page]
- **Competition:** CCI (2014) ordered carmakers to open spares and diagnostic tools to independents. Penalty on Maruti was stayed. Current appeal status not checked. [[Nishith Desai](https://nishithdesai.com/research-and-articles/hotline/competition-law-hotline/competition-commissions-landmark-ruling-cracks-the-whip-on-auto-industry-5144) | Oct 2014 | med]
- **Insurance:** surveyor inspects before repair; extra damage needs supplementary approval. Survey reportedly mandatory above ₹50,000 motor loss under IRDAI's 2024 circular. **[UNVERIFIED]**
- **DPDP:** notice, consent, security, breach and rights duties apply from May 2027. Penalty up to ₹250 crore for weak security safeguards. Phone numbers, registration numbers and photos are in scope (my reading). [[Chambers](https://chambers.com/articles/s-r-data-india-s-digital-personal-data-protection-regime-takes-effect) | 2025–26 | high on dates]
- **Channel cost:** WhatsApp gives 1,000 free service messages per number per month, charged beyond that since 1 Oct 2026. [[Meta](https://developers.facebook.com/docs/whatsapp/pricing) | 2026 | high]

## 6. AI fit and human steps

**What AI adds over plain software** (all hypotheses until tested on real workshop audio):
- Technician speaks a finding in Hindi or a mixed language → structured job card line. Speech-to-text is about ₹0.49 per minute before GST ([Sarvam](https://docs.sarvam.ai/api/getting-started/pricing.md), high). Accuracy in a noisy bay with part names is **unknown**.
- Photo plus note → plain-language explanation for the customer in their language.
- Read the job card, parts status and chat → draft the status update with reason and new date.
- Assemble the insurer's supplementary pack and list what is missing.

Plain software already does links, forms, reminders and GST bills. Do not sell AI for those.

**AI must not act alone on:** diagnosis; safety calls (brakes, steering, tyres); price or discount; adding work or parts; recording customer consent from silence or an ambiguous reply; promising a delivery date; warranty or insurance coverage; invoicing. The SA approves every outgoing message. Photos must be the real ones, never generated or retouched.

**Smallest test (guess):** shadow 3 advisors for a week. Count extra-work events, minutes from finding to decision, unreachable customers, disputes, status calls. Then run voice note plus photo plus draft message by hand. Kill the idea if decisions are already fast or advisors will not send evidence.

**Pattern for the three-business comparison (guess):** field finding or blocker → human-checked explanation → recorded customer decision → proactive status. The shared part is that loop, not the domain data.

## 7. What differs between two workshops

| Axis | Difference |
|---|---|
| Authorised vs multi-brand | Authorised has OEM DMS, warranty work, OEM parts; an add-on tool must work beside the DMS. Independent has price pressure, paper, owner decides, can switch tools fast (guess) |
| Car vs two-wheeler | Two-wheeler has small bills and fast turnover, so per-job effort and price tolerance are far lower (guess). Same trust complaints |
| Periodic vs bodyshop | Periodic is same-day, approval in hours. Bodyshop is weeks, insurer and surveyor, documents, more money per job |
| Single vs chain | Chain cares about consistency and audit across advisors; single outlet cares about the owner's time (guess) |

*Where to start (guess):* authorised or larger multi-brand car workshops. Higher ticket than two-wheelers and more than one person in the finding-to-customer chain. The counter: DMS lock-in makes selling into authorised dealers hard.

## 8. What I could not find

- Any India data on how often extra work is found, time to approval, bay idle time, or share of calls asking for status.
- Any first-person account by an Indian service advisor or technician. AmbitionBox, Team-BHP and jdpower.com refused fetches; I found no usable Reddit threads.
- A J.D. Power India service study newer than 2023.
- How much dealers actually use online job card approval.
- Current two-wheeler workshop operations: volume, job card practice, approval habits.
- Vendor prices confirmed on the vendors' own pages (except Tekmetric and Sarvam).
- Official IRDAI, CPA and GST texts.
- Whether service centres would pay, and how much.
