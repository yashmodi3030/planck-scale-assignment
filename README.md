# Promise Desk

When something goes wrong in a diagnostic lab, Promise Desk shows which promised report times will be missed and drafts a message to each affected patient before they have to call.

AI only reads the staff member's messy message (Hindi, Hinglish or English) and fills in a form. Code does all the time calculations. A person confirms the problem and approves every message.

Status: working prototype with invented patients. It has not been tested in a real lab.

## Run it

```bash
cd web
npm install
npm run setup
npm run dev
```

Open http://localhost:3000. Connect your own OpenRouter account to use the AI reading, or fill in the form by hand.

## Read more

- [PRD](docs/PRD.md): the problem, the user, the scope and the versions
- [Decisions](docs/DECISIONS.md)
- [Ideas](docs/IDEAS.md) and [leaderboard](docs/LEADERBOARD.md): what else was considered, and why this won
- [Research](docs/research/): real estate developers, diagnostic centres and car service centres, with sources
- [The case against this idea](docs/research/final-case-against-promise-at-risk.md)
