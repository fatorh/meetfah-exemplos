export interface Transfer { from: string; to: string; cents: number }

/** The largest debt pays the largest credit, until everyone is at zero: at most one transfer less than people. */
export function settle(balances: ReadonlyMap<string, number>): Transfer[] {
  const people = [...balances].map(([who, cents]) => ({ who, cents }));
  if (people.reduce((s, p) => s + p.cents, 0) !== 0) throw new Error('the balances do not add up to zero');
  const out: Transfer[] = [];
  for (;;) {
    people.sort((a, b) => a.cents - b.cents || a.who.localeCompare(b.who));
    const debtor = people[0];
    const creditor = people.at(-1);
    if (!debtor || !creditor || debtor.cents === 0) return out;
    const cents = Math.min(-debtor.cents, creditor.cents);
    debtor.cents += cents;
    creditor.cents -= cents;
    out.push({ from: debtor.who, to: creditor.who, cents });
  }
}
