# For the agent

- Never edit `evals/cases.jsonl` to make the evaluation pass, and never lower the bar.
- A new word in `src/rules.ts` needs a message that shows why, as a new case in a separate change.
- Run `bun test` and `bun run eval` before saying that something is done, and paste the result.
