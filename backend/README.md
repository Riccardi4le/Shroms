# Shrooms — relay backend

A dumb WebSocket relay. Forwards ciphertext blobs between paired contacts in a named room. Never sees plaintext.

## Events

| Event | Direction | Payload | Notes |
|---|---|---|---|
| `room:join` | client → server | `{ roomId }` | Join or create a room. Returns `{ ok }`. |
| `room:payload` | client → server | `{ roomId, payload }` | `payload` is an opaque ciphertext string ≤ 8 KB. Server rebroadcasts to the room. |
| `room:payload` | server → client | `{ roomId, payload }` | Forwarded from peer. Never inspected. |
| `room:close` | client → server | `{ roomId }` | Either participant evicts the room immediately. |
| `room:closed` | server → client | `{ roomId }` | Notification that the room was closed. |

## State

Room state lives in a `Map<roomId, lastSeenMs>`. A background sweep drops rooms that haven't been touched within `ROOM_TTL_MS` (default 24h). There is no database, no logging of payloads, no analytics.

## Running

```bash
npm install
cp .env.example .env   # optional
npm run dev
```

The server listens on `PORT` (default `3001`) and accepts Socket.io and HTTP connections from `CORS_ORIGIN`.

## Deploy

Designed to fit free tiers: Railway, Render, Fly.io, or Cloudflare Workers (with an adapter — not included here). The server has no external dependencies other than the Node runtime.
