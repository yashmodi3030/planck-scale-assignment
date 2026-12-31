# Promise Desk

Helps the front desk of a diagnostic lab tell patients about a late report before they have to ask.

## Run it

Needs Node 22 or later.

```
npm install
npm run setup    # creates .env.local with a random secret
npm run dev      # http://localhost:3000
```

Click **Connect OpenRouter** to let AI read staff messages. Without it, fill in the same form by hand.

## Check it

```
npm test
npm run typecheck
```

## Where things are

- `lib/lab.ts`: everything specific to a lab: machines, run times, kinds of problem, wording
- `lib/core.ts`: the rules. `act()` is the only function that changes data
- `lib/reading.ts`: checks the AI's answer against the message
- `lib/openrouter.ts`: sign-in, key encryption, prompt
- `components/`: the screen

## Known limits

- All patients are invented. The day lives in one browser, so two people cannot share it yet.
- Messages are copied for you to send. Nothing is sent automatically.
- Run times and the 15-minute sign-off are assumptions. A real lab would set its own.
- How well the AI reads messages has not been measured yet.
