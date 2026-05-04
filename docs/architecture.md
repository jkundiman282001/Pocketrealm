# Architecture

## Goal

Pocketrealm is structured for rapid gameplay iteration without losing the ability to hand the project to another AI or developer at any point.

## System boundaries

- `apps/web` owns rendering, input handling, and local view state.
- `apps/api` owns player progression, currency spending, pity counters, and pull resolution.
- `packages/shared` owns typed contracts and content schemas used by both sides.

## Authority rules

- The server is authoritative for:
  - premium and soft currency balances
  - pity counters
  - roster mutations
  - rewards and progression updates
- The client is not allowed to mutate economy state directly.
- Content definitions are loaded from shared modules so both frontend and backend describe the same units and banner config.

## Persistence strategy

- Current adapter: in-memory repository for one local player profile.
- Target adapter: PostgreSQL via Prisma.
- Rule: domain services must depend on repository interfaces, not storage implementation details.

## Data flow

1. Client requests bootstrap data.
2. API returns content plus current player state.
3. Client sends pull request.
4. API validates currency, resolves gacha, updates pity and roster, and returns canonical result.
5. Client re-renders from returned server state.

## Near-term roadmap

1. Replace in-memory repository with Prisma-backed repository.
2. Add party management endpoints.
3. Add battle session creation and authoritative reward resolution.
4. Add content versioning and migration notes for live balancing.
