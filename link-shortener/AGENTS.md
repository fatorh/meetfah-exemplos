# For the agent

- Read `specs/` before changing a route. A new behaviour starts as a line in the spec.
- Every route error has a test. Run `bun test` before saying that something is done.
- Only `http` and `https` links. Never log the full link: it may hold a token.
