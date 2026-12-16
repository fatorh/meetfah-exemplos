import { expect, test } from 'bun:test';
import { BAR, evaluate } from '../evals/run.ts';
import { triage } from '../src/triage.ts';

test('says the words that led to the area', () => expect(triage('I was charged twice')).toEqual({ area: 'billing', reasons: ['charg', 'twice'] }));
test('capitals and punctuation do not change it', () => expect(triage('REFUND!!!').area).toBe('billing'));
test('a tie is other, never a guess', () => expect(triage('courier password').area).toBe('other'));
test('a tie with billing is billing: money waiting is the worst mistake', () => expect(triage('refund password').area).toBe('billing'));
test('nothing known is other', () => expect(triage('').area).toBe('other'));
test('a short word inside a longer one is not a hit', () => expect(triage('a logical question').area).toBe('other'));
test('the evaluation stays over the bar', () => {
  const r = evaluate();
  expect(r.right).toBeGreaterThanOrEqual(BAR);
  expect(r.billingLost).toBe(0);
});
