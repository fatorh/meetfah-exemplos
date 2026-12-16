import { triage } from '../src/triage.ts';

export const BAR = 0.8;
const cases = (await Bun.file(new URL('cases.jsonl', import.meta.url)).text()).trim().split('\n').map((l) => JSON.parse(l) as { text: string; area: string });

export function evaluate() {
  const misses = cases.map((c) => ({ ...c, got: triage(c.text).area })).filter((c) => c.got !== c.area);
  return { total: cases.length, right: 1 - misses.length / cases.length, billingLost: misses.filter((m) => m.area === 'billing').length, misses };
}

if (import.meta.main) {
  const r = evaluate();
  console.log(`${Math.round(r.right * 100)}% of ${r.total} right, ${r.billingLost} billing messages lost`);
  for (const m of r.misses) console.log(`- "${m.text}": expected ${m.area}, got ${m.got}`);
  if (r.right < BAR || r.billingLost > 0) process.exit(1);
}
