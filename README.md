# Pocketrealm

Backend-first browser gacha RPG scaffold with shared TypeScript contracts, a minimal server-authoritative gacha flow, and a React frontend shell.

## Stack

- Frontend: React, TypeScript, Vite
- Backend: Fastify, TypeScript
- Shared contracts: TypeScript + Zod
- Persistence target: PostgreSQL + Prisma
- Current persistence adapter: in-memory repository for local prototyping

## Repo layout

- `apps/api`: Fastify API and game service
- `apps/web`: React client shell
- `packages/shared`: shared domain types, schemas, and config
- `docs`: architecture, domain model, API contract, and decision log

## Current scope

- Server-authoritative gacha pulls
- Shared player and content schemas
- In-memory player state with pity tracking
- Frontend shell that consumes the API

## Commands

These commands will work after installing dependencies.

```bash
npm install
npm run dev
```

Useful workspace commands:

```bash
npm run dev --workspace @pocketrealm/api
npm run dev --workspace @pocketrealm/web
npm run typecheck
```

## Notes

- Persistence is intentionally abstracted behind a repository interface so PostgreSQL/Prisma can replace the in-memory store without changing game rules.
- Randomness currently uses `Math.random()` on the backend via a dedicated RNG interface. See `docs/decision-log.md`.
- Every new gameplay feature should update the relevant file in `docs/`.
