# Spec 001: settle the trip

**Problem.** After a trip, each person paid for something and nobody knows who owes whom.

**Must**
- The amounts add up to the cent: 100.00 split by three is 33.34, 33.33 and 33.33.
- Someone outside an expense does not pay for it.
- At most `n - 1` transfers.

**Not now.** Currencies, unequal shares, saving to a server.

**Decision.** A greedy match. The exact minimum number of transfers is a hard problem and trips are small.
