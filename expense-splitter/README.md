# Expense splitter

After a trip, says who pays whom with the fewest transfers it can find. Money is kept in cents, so no cent is lost.

## Run
```
bun test
bun src/cli.ts examples.json
```

## How it works
1. `balance.ts` splits each expense; the leftover cents go to the first people of the list, one each.
2. `settle.ts` matches the largest debt with the largest credit until everyone is at zero.

The choice of a greedy match is in [the spec](specs/001-settle.md): it is simple and never needs more than `n - 1` transfers.
