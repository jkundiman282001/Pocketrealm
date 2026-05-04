# Decision Log

## 2026-05-04: Backend included from the start

- Reason: economy state, pity counters, and roster mutations should be authoritative immediately.
- Consequence: frontend remains thin and replaceable.

## 2026-05-04: Shared contract package

- Reason: frontend/backend drift is one of the easiest ways to break AI handoff.
- Consequence: new features should add or update shared schemas before UI work.

## 2026-05-04: In-memory repository before PostgreSQL

- Reason: it keeps the domain code moving while preserving the backend boundary.
- Consequence: persistence API must remain interface-driven so the Prisma adapter can drop in cleanly.

## 2026-05-04: RNG uses `Math.random()` behind an interface

- Reason: acceptable for local prototype speed while still isolating randomness as a dependency.
- Consequence: a seeded or crypto-backed RNG can replace it later without touching gacha rules.
