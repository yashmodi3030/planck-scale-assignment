# Promise Desk

Helps the front desk tell people about a late promise before they have to ask. Built for a diagnostic lab; the same core also runs a car service centre at `/car`.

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

- `lib/setups/`: one file per business type: stations, work times, kinds of problem, wording. A new industry is a new file here
- `lib/setup.ts`: what such a file must contain
- `lib/core.ts`: the rules. `act()` is the only function that changes data
- `lib/reading.ts`: checks the AI's answer against the message
- `lib/openrouter.ts`: sign-in, key encryption, prompt
- `lib/import.ts`: checks rows pasted from a sheet
- `evals/`: 100 messages with right answers, the keyword rules, the scorer. Run it at `/test`
- `components/`: the screen

## Known limits

- The sample days are invented. The day lives in one browser, so two people cannot share it yet.
- Messages are copied for you to send. Nothing is sent automatically.
- Work times are assumptions. A real business would set its own.
- The AI was tested on messages we wrote, not real ones. See `../docs/READING_TEST.md`.
