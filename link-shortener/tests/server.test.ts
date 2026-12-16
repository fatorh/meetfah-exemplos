import { expect, test } from 'bun:test';
import { cleanUrl, handler } from '../src/server.ts';
import { openStore } from '../src/store.ts';

const app = handler(openStore());
const call = (method: string, path: string, body?: unknown) => app(new Request(`http://localhost${path}`, { method, body: body === undefined ? undefined : JSON.stringify(body) }));
const create = async (url: string) => ((await (await call('POST', '/links', { url })).json()) as { code: string }).code;

test('creates, redirects and counts', async () => {
  const code = await create('https://example.com/a?b=1');
  const hit = await call('GET', `/${code}`);
  expect([hit.status, hit.headers.get('location')]).toEqual([302, 'https://example.com/a?b=1']);
  await call('GET', `/${code}`);
  expect(await (await call('GET', `/links/${code}`)).json()).toEqual({ code, url: 'https://example.com/a?b=1', clicks: 2 });
});
test('the same link twice has two counts', async () => expect(await create('https://example.com')).not.toBe(await create('https://example.com')));
test('reading the count is not a click', async () => {
  const code = await create('https://example.com');
  await call('GET', `/links/${code}`);
  expect(((await (await call('GET', `/links/${code}`)).json()) as { clicks: number }).clicks).toBe(0);
});
test.each(['javascript:alert(1)', 'ftp://example.com', 'not a link', '', 42, null])('refuses %p', async (url) => {
  expect(cleanUrl(url)).toBeNull();
  expect((await call('POST', '/links', { url })).status).toBe(400);
});
test('a body that is not JSON is 400, not a crash', async () => expect((await app(new Request('http://localhost/links', { method: 'POST', body: '{' }))).status).toBe(400));
test('unknown codes and routes are 404', async () => {
  for (const path of ['/aaaaaaa', '/links/aaaaaaa', '/', '/x/y']) expect((await call('GET', path)).status).toBe(404);
});
