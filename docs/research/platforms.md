# One platform for very different service industries: cross-industry view

Researched 31 Dec 2026. Scope: platforms and cross-industry patterns. Industry detail is covered elsewhere.

**How to read the tags:** `link | source date | confidence`. "n.d." = no date shown. **[UNVERIFIED]** = seen only as a search summary, page not opened. **Vendor** = the source sells the thing it describes. **Guess** = my own reasoning, not evidence.

## 0. Bottom line

- One platform can share **mechanics**: a case record, commitments with dates, consent gates, evidence, messages, tasks, an event log. It cannot share the **domain**: object types, states, rules, documents, integrations, and who may say what to the customer. (Guess, built from the evidence below. No source tests a developer, a diagnostic centre and a workshop on one core.)
- "A thing moving through stages" is too simple. It breaks on splits, merges, loops and shared milestones.
- AI makes configuration and data entry cheaper. It does not remove integration, verification, liability or upkeep.
- Disproved if: one product runs, say, a lab and a workshop in production, with paying SMBs that stay past a year, on the same data model and mostly the same configuration. I found none.

## 1. Horizontal platforms adapted per industry

| Platform | Shared | Rebuilt per industry | What goes wrong |
|---|---|---|---|
| Zoho | Cloud, components, sign-on, security, links to Books etc. | Industry workflows, rules, apps; partners build and sell | Early vertical deployments, little outcome data |
| Odoo | One suite, apps, project templates | 100+ industry packages | Customisation and upgrade cost [UNVERIFIED] |
| Salesforce | CRM platform | Industry data models (bought Vlocity) | Two data models to migrate between [UNVERIFIED] |
| Palantir | Ontology machinery: objects, links, actions, security | The ontology itself, per customer | Not an SMB model |
| ERPNext (India) | Accounting, stock, framework | Healthcare moved out into its own app | Monolith grew too large for one team |
| ServiceTitan | Shared services, trade workflows | New products per trade; bought two for other trades | Heavy onboarding even inside "trades" |

- **Zoho** offers Vertical Studio: Zoho supplies infrastructure and modular components; partners bring industry knowledge, build, price and sell. [zoho.com/verticalstudio](https://www.zoho.com/verticalstudio) | n.d. | high (vendor)
- Zoho's verticals are co-built with customers and partners; early ones had one major customer each in production. [diginomica](https://diginomica.com/zohoday-alleviating-horizontalvertical-tension) | 14 Feb 2025 | med (author discloses Zoho is a premier partner of the outlet)
- Zoho now ships vertical apps for seven industries, including real estate, automotive (dealer management) and healthcare; its restaurant POS is free up to ₹12 lakh annual billing. [fonearena](https://www.fonearena.com/blog/493177/zoho-zia-chat-features.html/amp) | n.d. (late 2026?) | med (vendor announcement). **Meaning:** a horizontal giant went vertical rather than serving these with one generic app. Disproved if these are only templates over one schema; I could not tell.
- **Odoo 19** added over 100 industry modules; project templates pre-fill stages, tasks and assignees. [odoo.com](https://www.odoo.com/blog/odoo-news-5/meet-odoo-19-1851) | ~Sep 2025 (inferred) | high for the claim, vendor. Odoo implementation blogs blame heavy customisation for upgrade pain [UNVERIFIED] ([ksolves](https://www.ksolves.com/blog/odoo/why-odoo-implementations-fail), vendor).
- **ERPNext** removed Healthcare from the core app in 2021: the monolith was too big, few users needed all of it, 3–4 engineers covered everything, and each domain needed its own owner. [Frappe forum](https://discuss.frappe.io/t/separating-healthcare-module-into-an-app/80995) | 4 Oct 2021 | high. Its healthcare app has its own patient, encounter, lab test and inpatient records but reuses ERPNext invoicing. [docs](https://docs.frappe.io/erpnext/frappe-healthcare) | n.d. | high. This is the cleanest public example of "share money and framework, separate the domain". Disproved if the split was only for release engineering, which was also a stated reason.
- **Palantir** shares a grammar, not a schema: objects (nouns), links, actions (verbs), governed by one security layer; actions can be staged for human review before commit. [docs](https://palantir.com/docs/foundry/ontology/why-ontology) | n.d. | high (vendor). Note that the organisation's ontology is still modelled per customer (guess).
- **Salesforce** industry clouds came largely via Vlocity, with its own data model. Moving to the standard runtime needs migration, and some industry objects do not move automatically. [UNVERIFIED] ([developer blog](https://developer.salesforce.com/blogs/2026/08/migrate-from-managed-package-runtime-to-the-omnistudio-standard-runtime), refused fetch). Veeva left the Salesforce platform for its own life-sciences CRM [UNVERIFIED] ([Everest](https://www.everestgrp.com/life-sciences-industry/will-it-be-happily-ever-after-post-veeva-salesforce-divorce.html)).
- **ServiceNow:** customisation builds upgrade debt and cross-department deployments can fragment [UNVERIFIED] ([docs](https://www.servicenow.com/docs/r/zurich/servicenow-platform/service-catalog/customization-vs-configuration-concepts.html), [KPMG](https://kpmg.com/us/en/how-we-work/client-stories/uncovered-true-power-service-now.html), both interested parties).
- **Airtable:** cut staff in Dec 2022 and narrowed to large companies [UNVERIFIED] ([TechCrunch](https://techcrunch.com/2022/12/08/airtable-layoffs/)). This is a focus signal, not proof that horizontal fails.
- **ServiceTitan** (vertical, many trades): its prospectus says general-purpose tools need heavy customisation that trade businesses lack the IT staff for. It reached new trades partly by following customers (HVAC, garage, roofing), bought FieldRoutes and Aspire to cover pest, lawn and landscaping, and says unserved trades need new products. SMB customers may lack staff for onboarding. [SEC S-1](https://www.sec.gov/Archives/edgar/data/1638826/000119312524260611/d577298ds1.htm) | Nov 2024 | high (vendor; first 200k of 441k characters read). Even "trades" was not one product.
- **Where one platform did span verticals** [all UNVERIFIED]: LeadSquared (India; lead-to-sale workflows across education, healthcare, lending, real estate, auto) [leadsquared.com](https://www.leadsquared.com/), Jobber (many home services; one request-quote-job-invoice flow) [industries](https://www.getjobber.com/industries/), Zenoti/Mindbody (salon, spa, fitness). Guess: these work when the industries share **the same unit of work** (a lead; a job visit; an appointment), not merely "service".
- **Constellation Software** owns many vertical products and keeps them decentralised rather than merging them [UNVERIFIED] ([AGM recap](https://thecompoundingtortoise.substack.com/p/constellation-softwares-2026-agm)).
- **Toast / Shopify:** Toast is the standard vertical example [UNVERIFIED] ([analysis](https://alexandre.substack.com/p/-toast-the-ultimate-vertical-saas)). I did not research Shopify properly.

## 2. India SMB reality

- **Free is the anchor.** OkCredit, a free ledger app, had cumulative operating revenue of about ₹9 crore against ₹428.5 crore accumulated losses by FY23. [Entrackr](https://entrackr.com/2023/12/okcredit-lost-rs-428-cr-to-earn-rs-9-cr-since-incorporation/) | 4 Dec 2023 | high for figures. It does not measure willingness to pay for operations software; a paid, growing SMB ops product at scale would weaken the inference.
- **Invisible losses sell badly.** A founder who closed a voice-AI company (US home services) says owners compared the price with zero, because a missed call never appears as a cost; and voice AI needed ongoing tending like a new employee. [AI Contio](https://www.aicontio.com/2026/11/16/why-i-closed-my-voice-ai-company-and-why-im-still-here/) | 16 Nov 2026 | med (one firm, not India).
- **Price points seen**
  - Zoho Creator: US$8–25 per user per month billed yearly; INR is offered but the rupee table did not load. [pricing](https://www.zoho.com/creator/pricing.html) | live page | high. Third parties say ₹480–1,500 [UNVERIFIED].
  - Odoo India Standard: about ₹580–1,150 per user per month, sources disagree [UNVERIFIED] ([oec.sh](https://oec.sh/odoo-pricing/india)).
  - Tally Silver: ₹22,500 + GST once, about ₹4,500 + GST yearly renewal [UNVERIFIED] ([tallysolutions.com](https://tallysolutions.com/lifetime-license), refused fetch).
  - Vertical lab software: about ₹400–6,000 per lab per month [UNVERIFIED] ([codingclave](https://codingclave.com/guides/best-diagnostic-lab-software-india-2026)).
  - Catering software: ₹799–10,000 per month. [DineOpen](https://www.dineopen.com/blog/best-catering-management-software-india) | 12 Mar 2026 | low (vendor, self-contradictory).
- **WhatsApp is the interface, and it is metered.** From 1 Oct 2026, service replies cost ₹0.115 + GST after 1,000 free per number per month; utility templates cost the same rate from the first message, even inside the 24-hour window. [BestMediaInfo](https://bestmediainfo.com/mediainfo/mediainfo-digital/whatsapp-to-charge-businesses-for-service-messages-from-october-1-india-rate-set-at-rs-0115-per-message-12593709) | 2026 | med. Meta's rate card is the authority.
- **Platform risk.** From 15 Jan 2026 Meta bans general-purpose AI assistants on the Business API; a business using AI to serve its own customers is allowed; Meta decides which is which. [TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/) | 18 Oct 2025 | high.
- **Vernacular voice is cheap per minute.** Sarvam: ₹3–3.50 per minute + GST, English and 11 Indian languages, telephony extra. [Sarvam](https://www.sarvam.ai/products/voice-agents/pricing) | live page | high (vendor). Bolna self-serve about ₹5.5 per minute. [Inc42](https://inc42.com/features/the-unit-economics-of-indias-voice-ai-boom/) | 15 Jul 2026 | med. Inc42 puts healthy economics at roughly 60,000–90,000 connected minutes per use case, far above a small business (my reading).
- **Tally stays the books.** Guess: integrate with it, do not replace it.
- **Data law.** Core DPDP consent and security duties are reported to apply from May 2027; a lab's vendor would process health data [UNVERIFIED] ([Legal500](https://www.legal500.com/firms/237811-saga-legal/c-india/news-and-developments/the-privacy-timer-starts-now-analysing-the-dpdp-rules-and-its-18-month-countdown)).
- **Churn and implementation effort:** no reliable India SMB figure found.

## 3. AI-native entrants, 2024–2026

- **AI-native ERPs** (Rillet, Campfire, DualEntry: accounting-led; Doss: inventory) are mostly finance for larger or software firms, not service operations. [UNVERIFIED] ([TechCrunch](https://techcrunch.com/2025/06/30/tiny-ai-erp-startup-campfire-is-winning-so-many-startups-from-netsuite-accel-led-a-35m-series-a)).
- **Netic** (US): voice/chat agents and campaigns for HVAC, plumbing, roofing; adapts to each business's workflows and policies. Stays in one sector. [Greylock](https://greylock.com/blog/introducing-netic-the-ai-revenue-engine-for-americas-essential-services/) | Jun 2025, updated Oct 2026 | med (investor).
- **Decagon** (multi-industry support agents): non-engineers now configure agents in plain English; recurring custom work was turned into product; it reports 80% less custom engineering per agent. [Decagon](https://decagon.ai/blog/how-decagon-is-redefining-forward-deployment) | 22 Jun 2026 | med (vendor, unaudited). Each customer still needs its own agent design. **This is the most useful pattern: a forward-deployed person configures, and anything repeated moves into the core.** Disproved for SMBs if that person's hours cost more than a year of SMB revenue (likely without heavy templating: guess).
- **Sierra** calls such people agent engineers [UNVERIFIED] ([Latent Space](https://latent.space/p/forward-deployed-engineers-aiewf)).
- **"Service as software"** (selling finished work, not seats) is an investor framing; a16z argues durable value is in complex, industry-specific "systems of work", and generic agents will be absorbed by model makers. [a16z](https://a16z.com/avoiding-death-on-the-yellow-brick-road/) | 27 May 2026 | high that they argue it; it is opinion.
- **Indian multi-industry:** see section 7. Gallabox and others build agentic messaging for SMBs [UNVERIFIED] ([Inc42](https://inc42.com/buzz/prime-ventures-backed-gallabox-nets-3-5-mn-to-build-agentic-ai-solutions/)).
- **What fails**
  - CRM agents: about 58% success single-turn, 35% multi-turn, over 83% on single-turn workflow execution; near-zero native confidentiality awareness. [CRMArena-Pro](https://arxiv.org/abs/2505.18878) | May 2025 | high (benchmark, older models). Disproved if current models pass the same tasks reliably.
  - Production agents: 68% run at most 10 steps before a human steps in; 74% of teams rely mainly on human evaluation; reliability is the top challenge. [Measuring Agents in Production](https://arxiv.org/abs/2512.04123) | Dec 2025, v4 Jun 2026 | high (abstract).
  - Gartner predicts over 40% of agentic projects cancelled by end-2027 (cost, unclear value, weak risk controls). [UNVERIFIED] ([release](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), refused fetch). A forecast, not a measurement.
  - Klarna brought people back so customers can always reach a human, after its CEO said cost had weighed too heavily; the bot still handles about two-thirds of queries. [CX Dive](https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI/747586/) | 9 May 2025 | high. Not an SMB.
  - Extraction: semantic errors can be well-formed and pass schema checks, so sensitive fields need human review. [UNVERIFIED] ([arXiv](https://arxiv.org/pdf/2601.09053)).
- **Where to keep a human (guess from the above):** releasing a lab report or anything clinical; any new price or extra work; a new or moved promise date; legal/contractual statements (possession, refunds, penalties); identity-sensitive disclosures.

## 4. Candidate common core, tested

Fit judgements are mine (**guess**) unless linked. They need checking against the industry research.

| Candidate | Developer (RE) | Diagnostic centre (DX) | Auto service (AU) | Verdict |
|---|---|---|---|---|
| Thing moving through stages | Unit + booking + buyer, years; construction happens per tower | One order → many samples/tests, hours; redraw loops | Vehicle visit; jobs in parallel; car returns | **Partial.** Need a case linked to persistent party/asset, with child items |
| Promise date | Possession date, contractual and legal | Report turnaround per test, computed | Same-day delivery time, often revised | **Fits**, if a date carries source, consequence and history |
| Approval of extra cost | Modifications, extras; scheduled demands are not approvals | Weak: add-on tests may be a doctor's decision | Core: extra work mid-job | **Partial.** Generalise to a "consent gate" |
| Evidence | Site photos, demand letters, certificates | Signed report, chain of custody | Before/after photos, old parts, invoice | **Fits storage**; access and release rules differ |
| Staff handoffs | Sales → CRM → finance → site → handover | Desk → phlebotomy → analyser → pathologist | Advisor → technician → QC → billing | **Fits** (owner + next action) |
| "Where is mine?" questions | Slow, legally loaded | Frequent; answer must not interpret results | Frequent, same day | **Fits best**, with per-industry limits on what AI may say |
| Exceptions | Delay, payment default, snag | Sample rejected, critical value | Part unavailable, comeback | **Fits as a queue**; types and fixes do not |

- Evidence available: delayed possession is a leading RERA complaint [UNVERIFIED] ([Housing.com](https://housing.com/news/what-to-do-if-a-builder-keeps-delaying-the-project/)); Indian lab products sell WhatsApp report delivery [UNVERIFIED, vendor]; workshop vendors sell digital job cards and sign-off [UNVERIFIED, vendor]. I found **no** data on how often status questions or mid-job approvals occur in Indian SMBs.
- Process research supports not hard-coding stages: case handling lets the worker decide what can be done to reach the goal instead of following a fixed control flow, and exception handling in case management is under-researched. [UNVERIFIED] (van der Aalst et al. 2005, [PDF](https://www.vdaalst.com/publications/p252.pdf) opened but unreadable; [Andree et al. 2022](https://link.springer.com/article/10.1007/s10270-022-00993-3)).

**Proposed core (guess):** Party · Asset (optional, persistent) · Case · Item (child of case) · Commitment (what, when, to whom, source) · Consent gate · Evidence · Message thread · Task/owner · Event log. Plus one mechanism people miss: a **shared event that fans out to many cases** (tower slab cast, analyser down, parts shipment late).

Per industry: states, item types, rules, message permissions, documents, integrations.

**Where it breaks:** parent/child and many-to-many work; loops (redraw, rework); shared milestones; scheduling of scarce capacity (bays, analysers); money rules (instalments vs per-test vs job estimate); regulated release.

## 5. Fourth-industry stress tests (all guesses unless linked)

| Industry | Survives | Breaks | Needs added |
|---|---|---|---|
| School | Parties, messages, documents, fees | No "case": cohorts, recurring timetable, attendance, many-to-many, years; children's data rules | Groups, recurrence, rosters. Practically a different product |
| Wedding caterer | Quote, consent, dates, handoffs | Date cannot move; work runs backwards from it; headcount changes; perishable procurement; temporary crew | Backward scheduling, versioned orders, quantities/inventory |
| Law firm | Matter as case, documents, tasks | Stages not fixed; dates set by courts; confidentiality walls; time billing, client money | Open-ended cases, access walls, external deadlines |
| Freight forwarder | Case, milestones, exceptions, evidence | Several parties per shipment, multiple legs, external data feeds, document reconciliation, customs | Roles per case, legs, carrier integrations |

- Vendor support: freight specialists list bills of lading, customs filings, multi-source tracking and per-shipment accounting as beyond generic software. [GoFreight](https://gofreight.com/blog/why-freight-forwarders-need-specialized-software) | 14 Sep 2026 | med (vendor).
- Caterers need guest-count changes, ingredient scaling, event conflicts and instalments. [DineOpen](https://www.dineopen.com/blog/best-catering-management-software-india) | 12 Mar 2026 | low (vendor).
- Law: a vertical vendor argues generic CRMs need heavy customisation, add-ons and upkeep. [Filevine](https://filevine.com/blog/vertical-or-horizontal-case-management-software/) | 27 Aug 2024 | low (vendor).

**Admission test for a fourth industry (guess):** (1) one case per customer engagement; (2) a promised outcome with dates; (3) under about a dozen states with few loops; (4) customer asks for status; (5) staff can update by message or photo; (6) no regulated core the platform must own. Caterer passes most, law and freight some, school few.

## 6. Vertical vs horizontal, and what AI changes

**Strongest for vertical**
- Horizontal tools need heavy customisation SMBs cannot staff ([S-1](https://www.sec.gov/Archives/edgar/data/1638826/000119312524260611/d577298ds1.htm), high, vendor).
- Value is in industry workflow, data and compliance; the model is interchangeable ([a16z](https://a16z.com/avoiding-death-on-the-yellow-brick-road/), opinion).
- Zoho, Odoo and ERPNext all ended up with per-industry layers (above). This supports "vertical on a shared base", not "no shared base".

**Strongest for horizontal**
- AI makes configuration and custom code cheap, so one core plus generated industry layers may replace many products; critics say maintenance, security and audit cost remain. [UNVERIFIED] ([Entrepreneur](https://www.entrepreneur.com/business-news/tech/vibe-coding-has-everyone-predicting-the-end-of-saas-heres-the-part-theyre-missing)).
- Shared grammar plus governance works across very different organisations ([Palantir](https://palantir.com/docs/foundry/ontology/why-ontology)), at enterprise scale with people doing the modelling.

**What AI changes (guess)**
- Cheaper: drafting an industry configuration; reading job cards, photos, voice notes and PDFs; answering in the customer's language.
- Not changed: connecting Tally/lab machines/dealer systems; clean data; getting staff to record events; liability for wrong promises; ongoing tuning.
- New risk: configurations generated per customer drift into many unmaintainable forks. Rule: AI may configure within the fixed core; it may not invent new core objects.
- Test that would disprove "AI closes the gap": onboard one lab and one workshop from documents and chats; if each needs more than a few days of human work or custom code, it has not.

## 7. Does "one AI operations layer for service businesses" already exist?

No proven example found. Closest:

| Product | What it is | Gap |
|---|---|---|
| [MyBizAI](https://mybizai.in/) (India) | WhatsApp inbox, agents, CRM, bookings, staff dispatch; clinics, salons, retail, services, coaching. Each business pastes price list and policies | Conversation layer; no evident case model; no price on page, no customers or results. n.d., vendor, opened |
| Zoho suite + verticals + Creator | Broadest India option, AI chat on top | Separate vertical apps and partner builds |
| Odoo industry packages | One suite, 100+ packages | ERP-shaped; implementation effort |
| LeadSquared [UNVERIFIED] | Multi-vertical Indian CRM | Sales side, not service delivery; not SMB-first |
| Palantir Foundry | The architecture idea | Enterprise only |
| [Digi Vyapaar](https://digivyapaar.ai/), [ChanaqAI](https://chanaqai.com/) [UNVERIFIED] | Self-described AI/WhatsApp business operating systems | Not inspected (first site's certificate had expired) |

So "one layer, configured by AI" is being **claimed**; I found no evidence it works across unlike operations.

## Strongest argument against the platform

What the three share (messages, tasks, dates, files) is what WhatsApp, spreadsheets and cheap suites already give them. What is worth paying for (lab report release, contractual possession and payments, job estimate and parts) is exactly what differs, and vertical tools already sell it. So the shared core risks being either too thin to pay for or so configurable that each customer becomes a consulting project that SMB revenue cannot fund.

**Would disprove it:** a paid pilot where the shared core alone (status answers, promise tracking, consent capture) measurably cuts calls or delayed payments in all three, sitting **on top of** existing systems, with onboarding measured in hours.

**Defensible framing (guess):** not "one ERP for all" but a **promise-and-consent layer** over whatever each business already uses.

## What I could not find

- Any product proven across real estate, diagnostics and auto service, or any controlled comparison of shared-core vs vertical for SMBs.
- A published post-mortem of a horizontal service-operations platform failing across industries.
- Reliable India SMB churn, willingness-to-pay or implementation-time figures.
- Data on frequency of status queries, missed promises or mid-job approvals in these three industries.
- Zoho partner outcomes, or how much schema Zoho's verticals share.
- Pages refusing or failing to load: Gartner, Tally, Jobber, LeadSquared, Salesforce developer blog, Frappe blog, Business Standard, Digi Vyapaar.
