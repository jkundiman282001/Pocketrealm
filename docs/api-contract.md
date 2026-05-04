# API Contract

Base URL: `/api`

## `GET /health`

Returns service status.

Response:

```json
{ "ok": true }
```

## `GET /api/bootstrap`

Returns shared content and canonical player state.

Response shape:

```json
{
  "player": {},
  "characters": [],
  "enemies": [],
  "gacha": {}
}
```

## `POST /api/gacha/pull`

Resolves one or ten pulls on the server.

Request:

```json
{ "count": 1 }
```

Rules:

- `count` must be `1` or `10`
- server checks currency before resolving
- pity is evaluated per pull inside the batch

Response shape:

```json
{
  "results": [],
  "player": {}
}
```

## `POST /api/player/reset`

Resets the local prototype account to baseline state.

Response shape:

```json
{
  "player": {}
}
```
