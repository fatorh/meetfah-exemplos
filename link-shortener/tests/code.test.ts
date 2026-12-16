import { expect, test } from 'bun:test';
import { newCode } from '../src/code.ts';

test('seven characters, none that looks like another', () => {
  for (let i = 0; i < 500; i++) expect(newCode()).toMatch(/^[a-km-zA-HJ-NP-Z2-9]{7}$/);
});
test('codes do not repeat', () => expect(new Set(Array.from({ length: 2_000 }, () => newCode())).size).toBe(2_000));
