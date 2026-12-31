# Decisions

| When | Decision | Why |
|---|---|---|
| 31 Dec | One AI call, to read a messy message. Everything else is code or a person | It is the only step rules do badly, and a wrong time given to a patient is the worst failure |
| 31 Dec | The AI must quote the message, and code checks the quote, report numbers and time | An answer that cannot be traced to the message is not used |
| 31 Dec | "Engineer comes in 2 hours" is not a ready time | Found while testing the screen. The first version would have given patients a time the lab could not keep |
| 31 Dec | A doctor being away delays sign-off only, not the machine | The first version made new times too late |
| 31 Dec | Messages are copied, not sent | No WhatsApp business account needed for a trial, and nothing leaves without a person |
| 31 Dec | Each user connects their own OpenRouter account. No shared key on the server | A public page with a shared key can be drained by anyone |
| 31 Dec | The day is kept in one browser | Enough to test the idea. A shared database comes when two people use the same desk |
