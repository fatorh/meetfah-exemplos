import { currentStreak, longestStreak } from './streak.ts';

export interface Habit { name: string; days: string[] }

export const report = (habits: readonly Habit[], today: string): string =>
  habits.map((h) => `${h.name}: ${currentStreak(h.days, today)} now, ${longestStreak(h.days)} at best`).join('\n');
