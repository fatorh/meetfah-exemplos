export interface Expense { paidBy: string; cents: number; among: string[] }

/** What each person should receive (positive) or pay (negative), in cents. The total is always zero. */
export function balances(expenses: readonly Expense[]): Map<string, number> {
  const out = new Map<string, number>();
  const add = (who: string, cents: number) => out.set(who, (out.get(who) ?? 0) + cents);
  for (const e of expenses) {
    if (!Number.isInteger(e.cents) || e.cents <= 0) throw new Error(`invalid amount: ${e.cents}`);
    if (e.among.length === 0) throw new Error('an expense needs at least one person');
    const share = Math.floor(e.cents / e.among.length);
    const left = e.cents % e.among.length;
    add(e.paidBy, e.cents);
    e.among.forEach((who, i) => add(who, -(share + (i < left ? 1 : 0))));
  }
  return out;
}
