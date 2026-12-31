# Promise Desk: PRD

Version 1.0, 31 Dec 2026. This file and the Notion page say the same thing. Scope changes go here first, then into code.

## 1. One sentence

Promise Desk helps the front desk of a diagnostic lab tell patients about a late report before they have to ask.

## 2. Problem and evidence

A lab gives a patient a time. Something breaks inside the lab. Staff know, the patient does not, and the patient finds out by calling or turning up.

**Facts (opened at the source)**
- One hospital lab in New Delhi found 16%, 13% and 13% of outpatient reports not ready at the promised time, three months running. Of 61 delayed tests with a recorded reason, 40 were equipment breakdown. When the front desk was shown each delay, it phoned all 28 affected patients, and this became standard work. ([BMJ Open Quality](https://pmc.ncbi.nlm.nih.gov/articles/PMC6830465/), 2013 data)
- In the same lab, staff typed a reason for only 17% of delays in the first test of a reason field, later 63%.
- The lab quality standard ISO 15189:2022 (final draft read) asks for a way to notify users of delayed results based on the impact on the patient. It is voluntary for most small Indian labs.
- In a study of 16 home blood collectors in Bengaluru and Delhi, staff used a WhatsApp group for what their app could not do. ([study](https://www.nimishakarnatak.com/publication/phlebo-study/phlebo-study.pdf))

**Not known (guesses until a lab confirms)**
- How often small private labs miss promised times. All the figures above are from hospitals.
- Whether staff write the cause down before the report is late. This is the riskiest assumption.
- Whether an owner would pay.

**Honest counterpoint:** the Delhi lab fixed most of its lateness with a fixed sign-off time and no software. Promise Desk does not make reports faster. It makes the lateness known early.

## 3. User

- **User:** the front desk person at a single-location lab, at the moment a colleague says "machine band hai".
- **Payer (guess):** the lab owner, to stop losing patients and referring doctors over silence.
- **Also touched:** technician, pathologist, collection staff. They keep writing messages the way they already do.

## 4. Success measures

1. **Told in time:** of reports that slipped, the share where the patient was told before the promised time passed. Target in a trial: 80%. A guess, to be reset after a baseline week.
2. **Minutes from the staff message to the last affected patient being told.**

**Must never happen:** a patient gets a wrong time or a medical statement because the AI guessed.

## 5. How it works, step by step

1. The desk sees today's promised reports on a time rail, with "now" marked.
2. A technician writes: "Biochem analyser band hai, 2 ghante mein theek ho jayega". If the message only says when an engineer arrives, that is never treated as a ready time; patients are promised an update instead.
3. The desk pastes it in. AI fills a short form: what is blocked, which machine, when it is expected back, with the exact words it relied on.
4. The person checks the form, changes anything wrong, and sees how many reports it touches before confirming.
5. Code works out new times and sorts patients by who is hurt most by waiting.
6. For each patient there is a ready message in their language. The person edits or approves it. Nothing goes out without approval.
7. When the machine is back, the same box clears the blocker.

Without AI connected, step 3 is filled in by hand. Everything else is identical.

## 6. Who decides what

| Step | Done by | Why |
|---|---|---|
| Read a messy Hindi, Hinglish or English message | AI | The one thing rules do badly |
| Check the AI's quote, machine, report numbers and time against the message | Code | The AI must not invent |
| Confirm the blocker | Person | They know the lab |
| Find affected reports, new times, order | Code | Must be right and repeatable |
| Who must act next | Code, a rule per blocker | No judgement needed |
| Draft the patient message | Code, templates in 3 languages | Fixed wording is safer |
| Approve or edit each message | Person | Always |

One AI call per message, plus one to write down a voice note, which the person reads before going on. That is deliberate.

## 7. Scope

**MVP must-haves**

| # | Feature | Done when |
|---|---|---|
| 1 | Connect OpenRouter by sign-in | The user signs in at OpenRouter, comes back connected, and can disconnect. No key is typed or shown |
| 2 | Today's promises | A sample day loads. Each report shows late, at risk or on track, worked out by code |
| 3 | Read a staff message | A pasted message fills the form, shows the words it relied on, and says so when it cannot tell |
| 4 | Fill the form by hand | The same form works with no AI |
| 5 | One cause, many reports | Confirming a blocker marks every report it touches, with new times and an order |
| 6 | Draft and approve | A message in the patient's language, editable, approved one at a time, copied for sending |
| 7 | Clear a blocker, mark a report ready | The rail and list update |
| 8 | History | Every change is listed with time and who or what did it |

**V1**

| # | Feature | Status |
|---|---|---|
| 9 | Scored test set for message reading, with a plain-rules baseline | Built. 39 of 40 unseen forms right, none false ([results](READING_TEST.md)) |
| 10 | Car service centre on the same core | Built |
| 11 | Add or paste own reports | Built |
| 12 | Voice notes | Built. Tested with generated speech only |
| 13 | Public link | Live: https://promise-desk-lyart.vercel.app |
| 14 | Step-by-step tutorial on every fresh day | Built. One part of the page is usable at a time, with a skip button |

**V2:** shared data for several staff, home-builder repairs and marketplace seller setups, reading patient replies, owner's weekly view of causes.

**Not doing:** sending messages by itself, explaining results or giving medical advice, predicting delays with a model, payments, a general chatbot, replacing lab software.

## 8. Architecture

| Part | Kind | Input to output | If it fails |
|---|---|---|---|
| Rail, list, form | Interface | State to screen | - |
| Core rules | Code | State + action to new state + history line. The only place that changes state | Refuses an invalid action |
| Reader | AI, one call | Message + machine list to a filled form | Form stays, person fills it by hand |
| Checker | Code | AI answer + original message to accepted fields only | Drops any field it cannot prove |
| OpenRouter sign-in | Code | Sign-in code to a key kept in an encrypted cookie that page scripts cannot read | Clear message, retry |
| Storage (MVP) | Browser | One browser holds one lab's day | V2 replaces it with a shared database |

## 9. Models

- All calls go through OpenRouter, so the model is one setting.
- Started with `anthropic/claude-haiku-5.5`. The reading test chose `google/gemma-4-31b-it` ($0.059 per million input tokens, $0.098 output, 31 Dec 2026).
- Voice notes: `elevenlabs/scribe-v3`, because it kept spoken report numbers as digits.
- **Choosing rule, written before any results:** on the V1 test set, take the cheapest model that never accepts a wrong machine or wrong time, and fills at least 90% of forms correctly.

## 10. Data and privacy

- All patients in the sample day are invented.
- The AI gets the staff message, the machine list and the current time. It does not get the patient list. A voice recording goes to the speech model and is not kept by us.
- Patient messages carry a report number and a time, never a test name or result.

## 11. Security

- Sign-in uses PKCE with a state check. The page suggests a $2 limit and 7-day expiry for the key; the user can change both.
- Text in a staff message is data. The AI has no tools and can only fill a form that a person confirms.
- Limits: 1,000 characters per message, one call per click, 30-second timeout.

## 12. Same core, other businesses

| Shared, built once | Per industry | Per business |
|---|---|---|
| Promise, blocker, next person, approved update, history, message reader | Kinds of blocker, stations, who acts, wording, what "ready" means | Machines, run times, people, languages, opening hours |

What the car setup needed: one file of stations, causes, wording and sample data. What did not fit: workshop staff name cars by model ("Swift wala"), and the core only knows job card numbers, so the person types the number.

Known break point: home-builder repairs need "failed again" and proof of the fix, which this core does not have.

## 13. Plan (IST)

| When | What |
|---|---|
| 31 Dec afternoon | PRD, flow, MVP working locally |
| 31 Dec evening | Owner tests the MVP, fixes |
| 31 Dec night | V1 |
| 1 Jan morning | V2 items only if every must-have passes; answers to the six brief questions |
| 1 Jan 12:00 | Freeze |
| 1 Jan 15:30 | Own deadline |

**Cut order:** V2, then voice notes, then import, then the second industry's demo data. Never cut checking.

## 14. Risks

| Risk | What we do |
|---|---|
| Staff do not write causes down | Hand-filled form works alone; ask one lab about its last 10 late reports |
| It is "a list and a template" | Say so openly. The value is the order and the speed, not clever AI |
| AI misreads a message | Checker, visible quote, person confirms |
| Lab software adds this | True risk. A small lab without such software is the first customer |

## 15. Change log

| Time | Change | Approved by |
|---|---|---|
| 31 Dec, 12:30 | First version | Idea approved by owner |
| 31 Dec, 22:30 | V1 built: car service, own entries, voice, reading test. Model changed by the test | V1 approved by owner |
| 1 Jan, 05:00 | Public link and tutorial. The owner found the page confusing on first use | Asked for by owner |
