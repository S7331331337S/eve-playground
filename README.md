# eve playground

A public [eve](https://eve.dev) agent next to an interactive React Three Fiber scene, with a small field-notes docs app.

```
apps/web    Next.js 16 + eve agent + R3F scene (the deployed app)
apps/docs   Next.js field notes (local only, port 3001)
```

## Run it

Requires Node 24 and pnpm.

```bash
pnpm install
pnpm dev          # playground on http://localhost:3000
pnpm dev:docs     # docs on http://localhost:3001
```

`apps/web` also has `pnpm eve:info` (inspect the agent) and `pnpm eve:build`.

## The agent

`apps/web/agent/` holds the agent: `instructions.md` is its prompt and `agent.ts` sets the model, which is routed through the Vercel AI Gateway. eve's agent endpoint fails closed, so in production it rejects anonymous requests until you add an authenticator to the channel. Read eve's auth guide before opening it up, because a public agent spends your Gateway credits.

## History

This project was first deployed with the Vercel CLI and never had a repository. Its builds failed because eve 1.x removed `createAgent` from `agent/agent.ts` in favour of `defineAgent`. The source was recovered from that last CLI upload. The page layout around the 3D scene, the end of `apps/web/app/globals.css` and the last docs section were cut off in the recovered copy and were rewritten to match the surviving parts.
