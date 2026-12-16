import { openStore } from './store.ts';

const json = (body: unknown, status = 200) => Response.json(body, { status });

/** The link in its normal form, or null when it is not an http(s) link. */
export function cleanUrl(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.length > 2_000) return null;
  const url = URL.parse(raw);
  return url && /^https?:$/.test(url.protocol) ? url.href : null;
}

export function handler(store: ReturnType<typeof openStore>) {
  return async (req: Request): Promise<Response> => {
    const { pathname } = new URL(req.url);
    if (req.method === 'POST' && pathname === '/links') {
      const url = cleanUrl(((await req.json().catch(() => null)) as { url?: unknown } | null)?.url);
      return url ? json({ code: store.create(url) }, 201) : json({ error: 'Send an http or https link.' }, 400);
    }
    const info = /^\/links\/(\w{7})$/.exec(pathname);
    if (req.method === 'GET' && info) {
      const link = store.read(info[1]!);
      return link ? json(link) : json({ error: 'Link not found.' }, 404);
    }
    const url = req.method === 'GET' && /^\/\w{7}$/.test(pathname) ? store.click(pathname.slice(1)) : null;
    return url ? new Response(null, { status: 302, headers: { location: url } }) : json({ error: 'Link not found.' }, 404);
  };
}

if (import.meta.main) {
  const server = Bun.serve({ port: Number(process.env.PORT ?? 3000), fetch: handler(openStore('links.sqlite')) });
  console.log(`listening on ${server.url}`);
}
