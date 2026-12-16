# Link shortener

Turns a long link into a short one and counts the clicks. One process, one SQLite file.

## Run
```
bun src/server.ts        # http://localhost:3000
curl -X POST localhost:3000/links -d '{"url":"https://example.com/a/long/path"}'
bun test
```

## Structure
| File | What it does |
|---|---|
| `src/code.ts` | Random short code, without letters that look alike |
| `src/store.ts` | SQLite: create, open, count |
| `src/server.ts` | The HTTP routes and their errors |

## Limits
No accounts and no rate limit: run it behind something that has one. See [the spec](specs/001-links.md).
