# Round 3: "Finding to Yes" (car service advisor, India)

Desk research, 31 Dec 2026. No interviews, no workshop visits, no product trials. All links accessed that day.

**Idea:** technician speaks a mid-job finding in Hindi and takes a photo; tool drafts a plain explanation with photo, price from the price list and what happens if the customer waits; advisor checks and sends; yes/no recorded per item.

**Tags:** `link | source date | confidence`. n.d. = no date. **Opened** pages were read through a fetch tool that summarises, so check wording before quoting. **[UNVERIFIED]** = search summary only, or page refused. **Vendor claim** = the source sells it. **Guess** = my inference. "Not stated" means the page is silent, not that the feature is absent. Earlier findings in this folder are not repeated.

## Verdict

**Weakened as a product, unchanged as a problem (guess).** The draft-and-approve pieces already ship, several abroad and some in India. The open space is narrow: Hindi speech from an Indian bay turned into a sendable, priced, per-item message inside software the workshop already uses. I found no product stating it does all of that. That is not proof none does.

## 1. Who already does it

### India

| Product | Live or announced | Languages | Price | Evidence of use | What it lacks (per page) | Source |
|---|---|---|---|---|---|---|
| **Autorox** (closest) | Live: AI checklist, gaps filled by voice or text, estimate, WhatsApp link with approve / reject / revise per line, before-after photos. Newer mobile app still rolling out in small groups | Hindi for technicians or customers not stated | Quote only; directories show $899 per user per year [UNVERIFIED] | Close to 1,400 workshops, about one lakh repair orders a month (**vendor claim**). No count using approvals | No stated Hindi voice to customer explanation; no "if you wait" text | [Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) \| 2026-11-13 \| med |
| Autorox Lite (app) | Live; version notes add simpler approvals and "AI-assisted workflows" | App listed in English | Not stated | Too few ratings to show | No voice stated | [App Store](https://apps.apple.com/app/id6755298348) \| 2026 \| med |
| DigiWorkshop | Sold: complaints spoken in Hindi, estimate by voice, WhatsApp updates in Hindi | Hindi | ₹2,999 per garage per year + GST | None stated | Per-item approval and technician finding to explanation not stated | [maker's guide](https://digitaliiisla.co.in/best-garage-management-software-india) \| 2026 \| low, **vendor claim** |
| GaragePulse | Live: approval link, re-approval when total changes | UI in English, Hindi, Gujarati | ₹499/month, ₹4,999/year | None stated | No voice, AI, photos or per-item approval stated | [site](https://garagepulse.in/) \| n.d. \| med |
| GarageSaarthi | Live app: check-in and before/after photos, "AI Garage Copilot" (not described) | Not stated | Not on page; 7-day trial | None stated | No voice or per-item approval on the page opened. A search summary claims one-click approval of parts and labour [UNVERIFIED] | [site](https://garagesaarthi.com/solutions/garage-management-app/) \| n.d. \| med |
| MotoDoc | **Not open yet.** Per-finding photo, urgent/recommended mark, per-line approve or decline on WhatsApp | English; Hindi planned | Not published | None; demo data | No voice; not live | [site](https://motodoc.in/) \| n.d. \| high for status |
| GNG Garage | Pilot build: Hindi/Hinglish/Marathi voice or photo to job card and bill | Hindi, Marathi, English | None | None | No customer approval described; noise untested (own README) | [GitHub](https://github.com/aniket-017/gnggarage) \| 2026 \| med |
| GarageBol | Prototype (repo): voice job card, priced estimate, WhatsApp approval, optional items can be switched off; two-wheelers | Voice en/hi/te/ta | None | None | No photos; not a commercial launch | [GitHub](https://github.com/Hemanthnalla5691/GarageBol) \| n.d. \| med |
| GaragePlug | Live: "AI-assisted digital inspections" | Hindi not stated | Listed ₹8,910–89,910/month on a third-party directory | Vendor footprint only | Voice and per-item approval not documented in anything I saw | [guide](https://codingclave.com/guides/best-auto-repair-shop-software-india-2026) \| 2026-10-05 \| low |
| Garage360 ERP | Directory lists voice commands to operate the software | Not stated | ₹31,125/year listed | None | Voice is for operating the app, no drafting stated | [UNVERIFIED] search only, low |

### Carmakers in India (approval with photo or video already exists)

| Tool | Detail | Source |
|---|---|---|
| Maruti online job card | Item approval link (round 1) | see `auto-service-centre.md` |
| BMW Smart Video | Technician records video, quote shared, online approval | [Autocar Pro](https://www.autocarpro.in/news-national/bmw-india-enables-customers-to-give-realtime-video-approval-for-vehicle-servicing-44276) \| 2019-10-04 \| high that it launched; current use unknown |
| Mahindra CustomerLIVE | Advisor live video from the bay; approval and payment via app and WhatsApp | [Autocar Pro](https://www.autocarpro.in/news-national/mahindra-rolls-out-contactless--digitised-service-experience-56354) \| 2020-05-13 \| high that announced; use unknown |
| Skoda Service Cam | Video plus cost on a link; customer picks now or later; page says 61 dealerships | [Skoda India](https://www.skoda-auto.co.in/owners-support/service-cam) \| n.d. \| med-high |

None of these pages mentions Hindi voice or AI drafting.

### Outside India (none states Hindi or India availability)

| Product | Status | Notes | Source |
|---|---|---|---|
| Tekmetric DVI Quick Capture | **Early access**, top plan only | Photos, video, audio to customer-friendly draft findings; technician accepts or edits. Free through 2026. Languages not stated. No measured results | [Tekmetric](https://www.tekmetric.com/post/new-tekmetric-tools-help-shops-fix-more-vehicles-finish-inspections-faster-and-answer-more-calls) \| 2026-11-03 \| high for offer, **vendor** |
| Tekmetric Smart DVI (talk through video) | Announced, "coming soon" in April | | [Ratchet+Wrench](https://www.ratchetandwrench.com/news/article/55370320/tekmetric-unveils-new-platform-innovations-at-tektonic-2026) \| 2026-04-13 \| high |
| AutoVitals Otto Notes | Live release | Rewrites typed technician notes into customer language; bundled in higher packages; no performance data | [release](https://www.financialcontent.com/article/accwirecq-2026-2-10-autovitals-launches-otto-notes-ai-powered-technician-notes-rewrite-to-increase-approvals) \| 2026-02-10 \| med-high, **vendor** |
| Tekion Technician AI | Shown in a webinar; availability, languages not stated | | [Tekion](https://tekion.com/resources/technician-ai-video) \| 2026-02 \| low-med, **vendor** |
| Shopmonkey | Voice notes on inspections | | [UNVERIFIED] low |
| Shop-Ware | AI writing assistant (AutoWrite) | | [UNVERIFIED] low |
| UVeye | Camera-rig scanning, US dealer tie-ups; a different input. No India launch found | | [UNVERIFIED] low |

ARI, AutoX3 and others are in `round2-other-ideas.md`. I found **no funded Indian voice-AI startup** aimed at workshop technicians [UNVERIFIED, search only]; general Indian voice vendors sell calling agents.

**Closest overall:** Tekmetric Quick Capture for the drafting; Autorox for India. Autorox already has the price catalogue, the workshops and the per-line approval. What it does not state: Hindi speech from the technician becoming the customer's explanation, and a consequence-of-waiting line.

## 2. Numbers

### Survey or research data (not from a tool seller)

| Number | Who measured | Limits | Source |
|---|---|---|---|
| Recommended work **done**: 51% with inspection photo/video, 24% without. Only 23% got any photo or video | J.D. Power, 10,264 US owners | Correlation; recall survey; US; measures work done, not time; read via a republished release (jdpower.com refused) | [AutoConnectedCar](https://www.autoconnectedcar.com/2024/04/satisfaction-increased-for-aftermarket-services-reports-j-d-power/) \| 2024-04-30 \| med-high |
| Spend per visit $640 with dealer photo/video vs $410 without; 63% of recipients say more likely to approve, 62% faster | Cox Automotive, 2,502 US consumers | Cox sells dealer software; correlation; self-report | [Cox](https://www.coxautoinc.com/retail/resources/ownership-study/) \| 2026-04-09 \| med |
| 64% want photo/video; 26% mass-market, 44% premium get it | J.D. Power US CSI | Demand, not approval. Page refused | [UNVERIFIED] \| 2026 \| med |

### Vendor claims

| Number | Source |
|---|---|
| Median approval **6 minutes** for digital estimates with photos vs **22–23 hours** by phone; 871 dealerships, 16.8 million repair orders. Vendor notes its value figures are correlational; 76% of orders had no digital conversation | [Kimoby](https://www.kimoby.com/reports/the-cost-of-silence) \| 2026-08 \| low-med, **vendor claim** |
| Digital inspection goes from 30+ minutes to a target under 10 | [Tekmetric](https://www.tekmetric.com/post/new-tekmetric-tools-help-shops-fix-more-vehicles-finish-inspections-faster-and-answer-more-calls) \| 2026-11 \| a target, not a result |
| Video linked to 70% more revenue per order (Xtime data; Xtime sells video tools) | [Motor1](https://www.motor1.com/news/762126/mechanic-sends-video/) \| 2025-06-09 \| low, vendor data second-hand |
| AI checklist 80–85% accurate | [Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) \| 2026-11 \| low, **vendor claim** |

No independent randomised study of photos or explanations on repair approval turned up, and **no India number** on approval rate, repair value or time to approve.

## 3. Is explanation the weak point?

**For**
- The J.D. Power India explanation finding (round 1) and the US photo/video figures above. Both are correlations.

**Against, or pointing elsewhere**
- Distrust reasons, US drivers: unnecessary recommendations 76%, overcharging 73%, past bad experience 63%. [AAA](https://newsroom.aaa.com/wp-content/uploads/2016/12/Auto-Repair-Survey-FINAL.pdf) | 2016 | med, old, US. These are about honesty, not wording.
- Undercover field study: mechanics recommended completely unnecessary repairs in 33% of experimental visits and 27% of Canadian ones, and often missed real faults. Posing as a repeat customer did not help. [Schneider, J. Industrial Economics](http://houdekpetr.cz/!data/papers/Schneider%202012.pdf) | Sep 2012 | high for that sample; US and Canada. A clearer message cannot tell a needed item from an unneeded one.
- Dealer customers with a frustration: finding out the charge 13%, pushed services 13%, final price above estimate 12%; top one was time taken (24%). Poor explanation is not among the top four shown. [Cox service study](https://www.coxautoinc.com/wp-content/uploads/2025/10/2025-Service-Industry-Study-FINAL.pdf) | 2025, n=1,974 US | med.
- Indian advisor incentives on add-ons: see `first-hand-accounts.md`.

**Judgement (guess):** explanation and evidence probably raise the yes rate for honest findings. Nothing I found separates their effect from price or trust, and nothing tests the written explanation on its own, apart from the photo. The photo may be doing most of the work, and WhatsApp already sends photos free.

## 4. Would an Indian owner pay?

**No direct evidence either way.** What exists:

- Full suites list cheaply: ₹499/month ([GaragePulse](https://garagepulse.in/)), ₹2,999/year ([DigiWorkshop](https://digitaliiisla.co.in/best-garage-management-software-india), vendor), up to ₹8,910+/month for GaragePlug on a directory ([guide](https://codingclave.com/guides/best-auto-repair-shop-software-india-2026), low). Listed prices are not sales.
- Who buys: multi-brand independents and chains appear to be Autorox's base (**vendor claim**, 1,400). Carmaker dealers get OEM tools (BMW, Skoda, Mahindra, Maruti above).
- Buying is not using. Autorox says workshops often buy and use little of it, and that staff may answer "ismein toh kuchh nahi hai" (nothing in it for me). It attributes this to the system reducing their importance. [Autocar Pro](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) | 2026-11 | med (a seller admitting a problem).
- The same article notes a garage that benefits from an unclear bill has little reason to adopt itemising.

**Guess:** the plausible buyer is an owner of a multi-brand car workshop with 2+ advisors, itemised price list and customers who are not in the shop. A standalone add-on would likely be capped near a few hundred to ₹1,000 a month, given what whole suites list at. A one-bay garage where the owner walks over to the car will not pay. A dealer is hard to sell into beside the carmaker's system.

## 5. Strongest reason not to build it

**The hard part is getting the finding captured, priced and sent inside the workshop's existing job card, and incumbents own that. The new part (AI drafting) is the easy part and is already being added.**

- Drafting is shipping abroad (Tekmetric, AutoVitals) and hobby builds already do Hindi voice job cards, so it is no moat.
- "Price from the price list" needs their parts and labour data; per-item records must reach their invoice. A separate tool means typing twice (guess).
- Technicians resist recording: unpaid time and feeling like salespeople, in US flat-rate shops ([Motor1](https://www.motor1.com/news/762126/mechanic-sends-video/) | 2025-06 | med; Indian pay structures differ).
- A consequence-of-waiting line written by AI from a photo is a safety and liability risk, and can sharpen upselling (guess). It should come only from the technician's words or a fixed approved list, and be left blank otherwise.

### Evidence that would settle it (thresholds are my guesses)

Two weeks, two or three multi-brand workshops, no software build beyond a WhatsApp number and a person or script drafting.

1. Baseline week: log every extra-work finding, channel, minutes to decision, yes/no, rupees.
2. Trial week: technician sends Hindi voice note and photo; advisor gets a draft. Compare the same measures.
3. Also compare **photo plus one typed line** against **photo plus drafted explanation**. If equal, drop the AI.
4. Ask the owner to pay at the end.

**Stop if:** technicians send notes for under about 60% of findings without reminders; advisors rewrite most drafts; most approvals are already decided within 15 minutes by phone; the owner will not pay; or their current software vendor can show Hindi voice drafting. **Continue if:** capture holds in week two, decisions are clearly faster or more often yes, and someone pays.

## What I could not find

- Any India figure for approval rate, repair value, time to approve, or how often extra work is found.
- Any Indian owner saying they pay, or would pay, for this; any churn or active-use figure.
- A product stating Hindi voice plus photo to priced per-item customer message.
- A study isolating explanation from photo, price and trust.
- Hinglish accuracy in a noisy bay (still unknown, see round 2).
- Current usage of Maruti, BMW, Mahindra or Skoda approval tools.
- Pages refused and not retried: jdpower.com, resolve.jdpower.com, yourstory.com, the Team-BHP Maruti thread.
