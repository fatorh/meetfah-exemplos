# Spec 001: short links

**As** someone who shares links, **I want** a short one that I can read aloud.

1. `POST /links {url}` answers `201 {code}`. Only `http` and `https`; anything else is `400`.
2. `GET /:code` redirects (`302`, not `301`: a browser would stop asking and the clicks would stop counting).
3. `GET /links/:code` answers the link and its clicks. An unknown code is `404`.
4. The code has 7 characters without `0 O 1 l I`.

**Success.** The same link twice gives two codes: each share has its own count.
