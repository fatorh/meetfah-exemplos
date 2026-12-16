const DAY = 86_400_000;
const at = (day: string) => Date.parse(`${day}T00:00:00Z`);

/** Days are `YYYY-MM-DD`. Today not done yet does not break the streak: the day is not over. */
export function currentStreak(days: readonly string[], today: string): number {
  const done = new Set(days);
  let t = done.has(today) ? at(today) : at(today) - DAY;
  let n = 0;
  while (done.has(new Date(t).toISOString().slice(0, 10))) {
    n++;
    t -= DAY;
  }
  return n;
}

export function longestStreak(days: readonly string[]): number {
  const sorted = [...new Set(days)].map(at).sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  sorted.forEach((t, i) => {
    run = i > 0 && t - sorted[i - 1]! === DAY ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}
