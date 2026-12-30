# Round 2: four other product ideas

Researched 2026-12-31. Desk research only: no interviews, no product trials. Background is in the three business files in this folder and is not repeated here.

**How to read.** Each claim carries `link | source date | confidence`. "n/d" = no date seen. `[UNVERIFIED]` = only a search summary seen, page not opened. **Vendor** = the seller says it. **Guess** = my inference. "What it lacks" means "not described on the page read", not proven absent. Page reads were through an automated summariser, so check exact figures before quoting them.

## Verdicts

| Idea | Verdict | One reason |
|---|---|---|
| A. Prescription photo to test order | **Drop** (at most one feature) | Handwriting reading is too weak to trust, and the pain has no measured size |
| B. Walk-through video to snag list | **Keep, narrowly** | Clear legal duty and an easy demo; but walk-through-to-snag-list already ships abroad |
| C. Bodyshop claim pack | **Drop for now** | No measured delay data, and the real inputs sit in insurer and dealer systems (**guess**) |
| D. Voice note to customer yes/no | **Keep** | Closest to the best-evidenced car-service pain; crowded, so it needs Hinglish proven in noise |

"Keep" means worth a demo and interviews, not that demand is shown.

## A. Prescription photo to confirmed test order plus preparation

### Closest products

| Product | What it lacks | Source |
|---|---|---|
| RichAutomate WhatsApp flow: photo parsing, test selection, fasting reminders (**vendor**) | No proof it is live or used; no accuracy | [link](https://richautomate.in/blog/whatsapp-diagnostic-labs-home-phlebotomy-india-2026) \| 2026-05-17 \| med that it is claimed, low that it works |
| Ayuslab LIMS: prescription upload "for future reference" | No AI reading, no preparation text | [link](https://ayuslab.com/ayuslab_feature) \| n/d \| med |
| Tata 1mg upload flow: reads handwriting and calls the patient | Serves 1mg, not an independent lab; does not say AI | [link](https://1mg.com/articles/order-lab-tests-via-prescription) \| 2017-11-17 \| med, old |
| Consumer prescription readers (several) | Patient tools; no lab order | [link](https://prescriptionreader.in/) \| n/d \| `[UNVERIFIED]` |

I found no confirmed lab-side product that does the whole step. That is not proof none exists.

### Reading accuracy

| Claim | Source \| date \| confidence |
|---|---|
| 200 real handwritten Indian outpatient prescriptions, four current models. Overall correctness: GPT-5.6 68%, Gemini 3.1 Pro 67%, Muse Spark 1.2 64%, Claude Opus 5 62%. Medicine-only: 47% to 58% | [RxScribe Bench](https://arxiv.org/html/2609.13280v1) \| 2026-09-08 \| med (preprint) |
| Same study: about 2.3 to 3.7 fabrications per run, including invented drug ingredients | same \| med |
| Same study reports **no separate figure for lab-test names** | same \| med |
| Egyptian (not Indian) prescriptions: best of 20 models got 1.6% of orders fully right, pharmacists 87% | [Rosheta](https://arxiv.org/abs/2612.11437) \| 2026-12-07 \| med |
| Older models untuned on simulated Indian records: GPT-4o 7.6% F1, Gemini 1.5 Pro 5.5%; a fine-tuned model reported 82% on medicine name and dose | [MIRAGE](https://arxiv.org/html/2410.09729v2) \| 2024-11-12 \| low for today's models |

**Guess:** test names should read better than drug names, because a lab has a short menu to match against (CBC, LFT, TSH). Nobody I found has measured it.

### Public samples

| Dataset | Licence | Note |
|---|---|---|
| [MIRAGE subset](https://arxiv.org/html/2410.09729v2), 100 prescriptions, simulated | none stated in the paper | A [100-row Hugging Face set](https://huggingface.co/datasets/tavishm/100-handwritten-medical-records) has no card or licence; I could not confirm it is the same set |
| [HMR-65](https://huggingface.co/datasets/Zaynoid/hmr-65-handwritten-prescriptions), 65 Indian pages, medicine annotations | CC BY 4.0 `[UNVERIFIED]` | Gated (page refused fetch); about a third typed |
| [Bangladesh set](https://www.kaggle.com/datasets/mamun1113/doctors-handwritten-prescription-bd-dataset) | ODbL `[UNVERIFIED]` | Not Indian |
| [Kaggle collection](https://www.kaggle.com/datasets/mehaksingal/illegible-medical-prescription-images-dataset) | MIT `[UNVERIFIED]` | Origin unknown |

For a public repo, use self-written fake prescriptions. Do not commit third-party images.

### How errors hurt patients (all **guess**)

- Missed or wrong test: delayed diagnosis, a second visit and blood draw.
- Extra test: money the patient did not need to spend.
- Wrong preparation: a glucose or lipid result that misleads the doctor, or a redraw. Fasting advice to someone on diabetes medicine can be dangerous.
- No study of harm from wrongly booked lab tests in India was found.

### Judgement

- **Evidence the pain is real:** weak. A large platform treats reading the prescription as a manual step ([1mg](https://1mg.com/articles/order-lab-tests-via-prescription) \| 2017-11-17 \| med). No failure rate found.
- **Riskiest assumption:** front desks misread often enough to want a tool they must still check line by line.
- **Demo in about 20 hours:** yes (**guess**): photo, candidate tests from a fixed menu, human confirms, approved preparation text. It would prove little, since neat fake handwriting flatters the model.
- **Verdict: drop** as the product. Keep as an input feature with every test confirmed by staff. Would reverse if 3 labs show frequent misreads and a test set of their real slips reads well.

## B. Walk-through video to snag list

### Closest products

| Product | What it does | What it lacks | Source |
|---|---|---|---|
| Smart Snag (UK) | Narrated phone video to report by room with photo and clip; £59/month (**vendor**) | No trade or due date described; no India | [link](https://www.smartsnag.net/) \| n/d \| med |
| SnagBook (UAE) | Narrated video to rooms, defects, signed PDF; free, $24 or $99/month (**vendor**) | No trade or due date | [link](https://snagbook.ae/) \| n/d \| med |
| Construction AI (UK) | Spoken walk to draft list with likely trade; human confirms; price not published (**vendor**) | No deadline for voice snags; no video or India described | [link](https://www.constructionai.io/blog/best-snagging-apps-uk) \| 2026-11-16 \| med |
| SnagHQ (Ireland) | Voice to snags with severity; "coming soon to iOS" (**vendor**) | No trade or due date; no price | [link](https://www.snaghq.ie/) \| n/d \| med |
| Farvision (India) | Handover snags by room, contractor by trade, severity time limits, blocks keys (**vendor**) | Tap-and-photo, no voice or video capture described | [link](https://farvisionerp.com/farvision-module-crm-support) \| n/d \| med |

Also: Snagr Talk, hands-free spoken snags ([Play Store](https://play.google.com/store/apps/details?id=com.mdst.checkrapp) \| 2026-11 \| `[UNVERIFIED]`). Other list prices: PlanRadar from £23 per user per month, Fieldwire £33 to £76 ([comparison](https://www.constructionai.io/blog/best-snagging-apps-uk) \| 2026-11-16 \| med, second-hand).

**Gap (guess):** none read combines Indian developer handover, Hindi/Hinglish speech, video, trade and a statutory or promised date. It is a thin gap.

### Snags per flat

| Claim | Source \| date \| confidence |
|---|---|
| Median 98 defects in 221 fully logged Pune homes (87 in 2 BHK, 101 in 3 BHK, 151 in 4 BHK); 26% high severity | [SnagEasy](https://www.snageasy.in/home-inspection-pune) \| © 2026 \| low-med, **vendor**, sells inspections to buyers |
| "100 or more" in Bengaluru, no sample | [Nemmadi](https://nemmadi.in/what-is-snagging-a-new-flat-snag-list-guide-for-indian-homebuyers/) \| 2026-09-04 \| low, **vendor** |

A professional inspection with instruments finds more than a talking walk-through would; hollow tiles and damp need tools.

### Judgement

- **Pain evidence:** MahaRERA ordered a developer to fix seepage and cracks in two flats within 30 days ([FPJ](https://www.freepressjournal.in/mumbai/maharera-directs-borivali-developer-to-fix-structural-defects-in-flats-within-30-days) \| 2026-03-24 \| med). The law and another order are in `real-estate-developer.md`. No developer-side cost or hours found.
- **Legal caution:** the 30-day duty in s.14(3) covers defects reported in the 5 years **after** possession. A pre-handover walk is not automatically on that clock. Show the developer's promised date before handover and the statutory date after it. My reading; get it checked.
- **Riskiest assumption:** a handover engineer prefers narrating to tapping, and will trust a list they must review anyway (about 100 lines).
- **Demo in about 20 hours:** yes (**guess**). Film any home with staged defects; transcribe, split into snags, take a frame at each timestamp, assign room, trade and date, let the engineer edit, export.
- **Verdict: keep, narrowly.** Best demo of the four and errors are cheap to catch. Would disprove: developers already use an ERP snag module and are content, or handover volume is too low to pay.

## C. Insurance bodyshop claim pack

### Closest products

| Product | What it does | What it lacks | Source |
|---|---|---|---|
| GarageSaarthi (India) | Claim document store, stages, surveyor log, supplementary requests (**vendor**) | No next-action owner or query thread described | [link](https://www.garagesaarthi.com/features/insurance-management/) \| n/d \| med |
| Autorox (India) | Flags missing documents and mismatched estimates before submission (**vendor**) | No surveyor, supplementary or next action on that page | [link](https://www.autorox.ai/insurance-auto-repair-claims-management-system) \| n/d \| med |
| ICICI Lombard InstaSpect | Garage video survey; approval in "a few hours"; over 1 million approvals (**vendor**) | One insurer only | [link](https://www.autocarpro.in/news-national/icici-lombards-selfinspection-for-damage-assessment-sees-over-a-million-settlements-78710) \| 2021-03-11 \| med, old |
| DigiWorkshop (India) | Garage claim papers, job cards; ₹2,999 a year (**vendor**) | No missing-item or next-action tracking seen (page only partly read) | [link](https://digitaliiisla.co.in/) \| n/d \| low-med |
| Claimory (market not stated, US carriers) | Claim workspace, aging alerts, AI follow-up drafts; $50 to $350/month (**vendor**) | US workflow | [link](https://claimory.io/collision-claims-management) \| n/d \| med |

AI damage estimation is separate and busy: CamCom reports HDFC ERGO inspection time falling from 8 hours to 5 minutes, FY21 to FY24 ([CamCom](https://camcom.ai/blogs/can-ai-damage-assessment-replace-insurance-surveyors) \| 2026-09-25 \| low-med, **vendor**). Smart Garage and Oriental Insurance announced photo estimation with survey status ([release](https://www.business-standard.com/amp/content/press-releases-ani/smart-garage-and-oriental-insurance-announce-strategic-pan-india-cashless-tie-up-to-revolutionize-motor-insurance-claims-126081401002_1.html) \| 2026-08 \| `[UNVERIFIED]`, page refused fetch).

### Approval time

| Claim | Source \| date \| confidence |
|---|---|
| Stated IRDAI limits: surveyor appointed in 24 hours, report in 15 days, decision 7 days after. These are rules, not measured times | [Motor Claim Expert](https://motorclaimexpert.com/motor-insurance-claim-settlement-timeline-irdai/) \| reviewed 2026-07, cites 2024 circulars \| med; circular not opened |
| Survey by licensed surveyor needed from ₹50,000 loss | same; [CamCom](https://camcom.ai/blogs/can-ai-damage-assessment-replace-insurance-surveyors) \| med |
| Causes of slow approval: pending inspection, missing photos or forms, estimate queries, garage not replying | [Telangana Today](https://telanganatoday.com/car-insurance-claim-status-how-to-find-out-why-your-repair-approval-is-taking-longer) \| 2026-11-27 \| med, no durations |
| Cashless repair 7 to 21 days; figures vary widely between blogs | [example](https://aeroinsurance.in/cashless-car-insurance-claim-process-india-2026/) \| 2026 \| `[UNVERIFIED]`, low |

No measured approval or bay-waiting time was found.

### Judgement

- **Pain evidence:** the causes list above, plus one owner complaint and one consumer-commission order on late accident repair in `auto-service-centre.md`.
- **Riskiest assumption:** advisors will feed a third tool beside the dealer system and each insurer's portal.
- **Demo in about 20 hours:** yes as a mock (**guess**): made-up claim, document checklist, "who acts next" from fake emails. A rules checklist does most of it, so AI looks thin.
- **Verdict: drop for now.** Revisit if a bodyshop shows its open-claim list and most jobs are stuck on things the garage itself can clear.

## D. Technician voice note to customer-ready yes/no

### Closest products

| Product | What it does | What it lacks | Source |
|---|---|---|---|
| Tekmetric DVI Quick Capture (US) | Photos and voice notes to findings, technician approves; early access | US product; limited shops; no price or Hindi stated | [link](https://newzino.com/story/tekmetric-launches-ai-shop-tools) \| 2026-11 \| med |
| ARI Walkaround Dictation | Speech to ratings, notes and customer summary (**vendor**) | No languages, price or noise claim | [link](https://ari.app/2026/08/ari-vehicle-inspections-walkaround-dictation/) \| 2026-08-18 \| high that it is offered |
| Autorox (India) | Photos, estimate, approval link | No technician voice input found | see `auto-service-centre.md`; [search lead](https://www.autocarpro.in/feature/can-a-garage-earn-more-by-showing-you-the-bill-135892) \| 2026-11 \| low for absence |
| DigiWorkshop (India) | Complaints typed or spoken in Hindi, WhatsApp updates | Voice seems limited to complaints | [link](https://digitaliiisla.co.in/) \| n/d \| `[UNVERIFIED]` for voice |
| AutoX3, GarageInsight, Detect Auto | Voice to customer explanation (**vendor**) | No India evidence found | [AutoX3](https://autox3.com/) (page showed only a title), [GarageInsight](https://www.garageinsight.com/features/ai-summaries) \| n/d \| `[UNVERIFIED]` |

Hobby projects already do Hinglish garage job cards ([GarageVoice](https://github.com/balamandula-bit/garage-voice-ai), [MechMitra](https://github.com/PVDPrakash1/mechmitra) \| n/d \| `[UNVERIFIED]`). **The demo itself is not a moat.**

### Accuracy in noise

| Claim | Source \| date \| confidence |
|---|---|
| Repair-shop speech in **Brazilian Portuguese**: a tuned Conformer model reached 13% word error | [STIL paper](https://sol.sbc.org.br/index.php/stil/article/download/37840/37618) \| 2025-09-29 \| med; not Hindi |
| Hinglish benchmark with simulated phone and white noise, not workshop noise; headline score is mixed error rate | [BoloBench](https://github.com/jatinbishla/bolobench) \| 2026 \| low |
| Under 4% word error on noisy Indian phone audio; no Hinglish-only figure | [Gnani](https://www.gnani.ai/resources/blogs/blog-code-switching-speech-recognition-hinglish-asr) \| 2026-08-05 \| low, **vendor** |
| Speech to text ₹0.49 per minute plus GST | [Sarvam](https://docs.sarvam.ai/api/getting-started/pricing.md) \| n/d \| high |

**No accuracy figure for Hinglish in an Indian workshop was found.**

### Judgement

- **Pain evidence:** J.D. Power data on explaining work and charges, in `auto-service-centre.md`. A fresh case: an owner says work was done before an estimate was approved ([complaint](https://www.consumercomplaints.in/jubilant-motorworks-pvt-ltd-mahindra-service-keelkattalai-service-scam-questionable-billing-unresolved-brekdown-demand-for-refund-and-compensation-c3544767) \| 2026-09-15 \| low, one side).
- **Riskiest assumption:** technicians will record a note and photo mid-job, and some workshops will want this much openness.
- **Demo in about 20 hours:** yes (**guess**): record with workshop noise, transcribe, draft in Hindi or English, price from a made-up list (never from the model), advisor approves, customer taps yes/no on a web page. Report errors on part names, not just a clean run.
- **Verdict: keep.** Would disprove: part names and left/right are often wrong in real noise, or advisors already get fast decisions by phone.

## What I could not find

- Any accuracy figure for reading lab-test names from Indian prescriptions; any rate of wrongly booked tests; any India outpatient rate for preparation redraws.
- An Indian snagging app with voice or video AI; independent data on snags per flat; developer handover hours or cost.
- Measured motor-claim approval times, or an Indian tool that names who must act next.
- Hinglish speech accuracy in a workshop; an Indian commercial product doing D end to end.
- Prices for most Indian products.
- Pages refused: Hugging Face HMR-65, Business Standard release, ICICI Lombard site, Deepgram. Kaggle pages showed only titles.
