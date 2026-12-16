import { balances } from './balance.ts';
import { settle } from './settle.ts';

const file = process.argv[2];
if (!file) throw new Error('usage: bun src/cli.ts <expenses.json>');
for (const t of settle(balances(await Bun.file(file).json()))) console.log(`${t.from} pays ${t.to} ${(t.cents / 100).toFixed(2)}`);
