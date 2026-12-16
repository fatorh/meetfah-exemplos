# Support triage

Reads a customer's message and says which area answers it: billing, delivery, access or other.

A person always confirms. With no known word, or a tie, the answer is `other`, never a guess; a tie
with billing is billing, because money waiting is the worst mistake.

## Run
```
bun test
bun run eval     # reads evals/cases.jsonl and fails under the bar
```

## Result
The evaluation has 24 invented messages, written before the rules, some of them hard on purpose. The bar is 80% right
and **no** billing message sent to another area. `bun run eval` prints the misses, so the next change has a target.

## Why rules and not a model
The first version answers from words with weights. It is free, instant and shows its reasons. The evaluation is the same
for a model: [spec 002](specs/002-model.md) says what a model has to beat before it replaces the rules.
