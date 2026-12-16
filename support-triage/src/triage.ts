import { AREAS, RULES, type Area } from './rules.ts';

export interface Triage { area: Area | 'other'; reasons: string[] }

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function triage(message: string): Triage {
  const words = plain(message).split(/[^a-z0-9]+/).filter(Boolean);
  const scored = AREAS.map((area) => {
    const hits = Object.entries(RULES[area]).filter(([start]) => words.some((w) => `${w} `.startsWith(start)));
    return { area, score: hits.reduce((s, [, weight]) => s + weight, 0), reasons: hits.map(([start]) => start.trim()) };
  }).sort((a, b) => b.score - a.score);
  const first = scored[0];
  if (!first || first.score === 0) return { area: 'other', reasons: [] };
  const tied = scored.filter((s) => s.score === first.score);
  // A tie is nobody's, except with billing: money waiting is the worst mistake (spec 001).
  const chosen = tied.length === 1 ? first : tied.find((s) => s.area === 'billing');
  return chosen ? { area: chosen.area, reasons: chosen.reasons } : { area: 'other', reasons: [] };
}
