import { expect, test } from 'bun:test';
import { settle } from '../src/settle.ts';

test('one debtor, one creditor', () => expect(settle(new Map([['Ana', 500], ['Bia', -500]]))).toEqual([{ from: 'Bia', to: 'Ana', cents: 500 }]));
test('nothing to pay', () => expect(settle(new Map([['Ana', 0]]))).toEqual([]));
test('balances that do not add up are refused', () => expect(() => settle(new Map([['Ana', 1]]))).toThrow('add up'));
test('everyone ends at zero with at most n - 1 transfers', () => {
  const start = new Map([['a', 700], ['b', -300], ['c', -650], ['d', 400], ['e', -150]]);
  const end = new Map(start);
  const transfers = settle(start);
  for (const t of transfers) {
    end.set(t.from, end.get(t.from)! + t.cents);
    end.set(t.to, end.get(t.to)! - t.cents);
  }
  expect([...end.values()].every((v) => v === 0)).toBe(true);
  expect(transfers.length).toBeLessThanOrEqual(4);
});
