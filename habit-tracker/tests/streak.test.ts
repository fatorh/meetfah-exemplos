import { expect, test } from 'bun:test';
import { currentStreak, longestStreak } from '../src/streak.ts';

const days = ['2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-04', '2026-12-05'];

test('today not done yet keeps the streak', () => expect(currentStreak(days, '2026-12-06')).toBe(2));
test('a missed day breaks it', () => expect(currentStreak(days, '2026-12-08')).toBe(0));
test('the longest streak crosses the month', () => expect(longestStreak([...days, '2026-11-30'])).toBe(4));
