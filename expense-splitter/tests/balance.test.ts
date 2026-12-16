import { expect, test } from 'bun:test';
import { balances } from '../src/balance.ts';

const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);

test('no cent is lost when the split is not exact', () => {
  const b = balances([{ paidBy: 'Ana', cents: 10_000, among: ['Ana', 'Bia', 'Caio'] }]);
  expect(Object.fromEntries(b)).toEqual({ Ana: 6_666, Bia: -3_333, Caio: -3_333 });
  expect(sum(b)).toBe(0);
});
test('someone who paid but did not take part receives it all', () => expect(balances([{ paidBy: 'Ana', cents: 900, among: ['Bia'] }]).get('Ana')).toBe(900));
test('refuses amounts that are not whole positive cents', () => {
  for (const cents of [0, -5, 1.5]) expect(() => balances([{ paidBy: 'Ana', cents, among: ['Ana'] }])).toThrow('invalid amount');
});
test('refuses an expense for nobody', () => expect(() => balances([{ paidBy: 'Ana', cents: 100, among: [] }])).toThrow('at least one'));
