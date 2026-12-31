# Promise Desk

When something goes wrong in a diagnostic lab, Promise Desk shows which promised report times will be missed and drafts a message to each affected patient before they have to call.

AI only reads the staff member's messy message (Hindi, Hinglish or English) and fills in a form. Code does all the time calculations. A person confirms the problem and approves every message.

The same core also runs a car service centre (`/car`). Only one setup file differs.

The AI filled 39 of 40 unseen test forms correctly and accepted nothing false; keyword rules managed 15. We wrote those messages ourselves. [Full results](docs/READING_TEST.md)

Status: working prototype with invented people. It has not been tested in a real lab or workshop.

## Run it

```bash
cd web
npm install
npm run setup
npm run dev
```

Live: https://promise-desk-lyart.vercel.app. On your own computer, open http://localhost:3000. Connect your own OpenRouter account to use the AI reading, or fill in the form by hand.

## Read more

- [PRD](docs/PRD.md): the problem, the user, the scope and the versions
- [Decisions](docs/DECISIONS.md)
- [Ideas](docs/IDEAS.md) and [leaderboard](docs/LEADERBOARD.md): what else was considered, and why this won
- [Research](docs/research/): real estate developers, diagnostic centres and car service centres, with sources
- [The case against this idea](docs/research/final-case-against-promise-at-risk.md)
