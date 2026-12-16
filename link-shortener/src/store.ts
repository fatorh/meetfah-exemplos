import { Database } from 'bun:sqlite';
import { newCode } from './code.ts';

export interface Link { code: string; url: string; clicks: number }

export function openStore(file = ':memory:') {
  const db = new Database(file, { create: true });
  db.run('CREATE TABLE IF NOT EXISTS links (code TEXT PRIMARY KEY, url TEXT NOT NULL, clicks INTEGER NOT NULL DEFAULT 0)');
  return {
    create(url: string): string {
      for (let i = 0; i < 5; i++) {
        const code = newCode();
        if (db.query('INSERT OR IGNORE INTO links (code, url) VALUES (?, ?)').run(code, url).changes === 1) return code;
      }
      throw new Error('no free code');
    },
    /** The click is counted in the statement that reads the link (spec 002). */
    click: (code: string) => db.query<{ url: string }, [string]>('UPDATE links SET clicks = clicks + 1 WHERE code = ? RETURNING url').get(code)?.url ?? null,
    read: (code: string) => db.query<Link, [string]>('SELECT code, url, clicks FROM links WHERE code = ?').get(code),
  };
}
