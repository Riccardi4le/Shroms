// Shrooms relay server.
//
// DESIGN NOTE
// -----------
// This server is a dumb forwarder. It never inspects payloads, never
// stores them beyond in-memory room state with TTL, and never links a
// client to a real-world identity. Clients are identified only by their
// socket id (ephemeral) and by the public keys they signal to peers
// out-of-band (via QR / 6-digit pairing code exchanged on a trusted
// channel — never through this server).
//
// Everything in a `room:payload` frame is ciphertext. The server routes
// by room id. That's it.

import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { Server } from 'socket.io'
import { createRoomRegistry } from './rooms.js'

const PORT = process.env.PORT || 3001
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'
const ROOM_TTL_MS = Number(process.env.ROOM_TTL_MS) || 1000 * 60 * 60 * 24 // 24h

const app = express()
app.use(cors({ origin: CORS_ORIGIN }))
app.use(express.json({ limit: '32kb' }))

app.get('/health', (_req, res) => {
  res.json({ ok: true, rooms: rooms.size() })
})

const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: { origin: CORS_ORIGIN },
  maxHttpBufferSize: 64 * 1024 // 64 KB cap per message — tags + address, no payloads of size
})

const rooms = createRoomRegistry({ ttlMs: ROOM_TTL_MS })

io.on('connection', (socket) => {
  // Client opens or joins a room. `roomId` is a random id chosen by the
  // initiating client (128 bits, base64url). The server treats it as opaque.
  socket.on('room:join', ({ roomId }, ack) => {
    if (!isValidRoomId(roomId)) return ack?.({ ok: false, error: 'bad_room_id' })
    rooms.touch(roomId)
    socket.join(roomId)
    ack?.({ ok: true })
  })

  // Forward a ciphertext payload to everyone else in the room.
  // The server does not decrypt, parse, or persist `payload`.
  socket.on('room:payload', ({ roomId, payload }, ack) => {
    if (!isValidRoomId(roomId)) return ack?.({ ok: false, error: 'bad_room_id' })
    if (!socket.rooms.has(roomId)) return ack?.({ ok: false, error: 'not_joined' })
    if (typeof payload !== 'string' || payload.length > 8 * 1024) {
      return ack?.({ ok: false, error: 'bad_payload' })
    }
    socket.to(roomId).emit('room:payload', { roomId, payload })
    rooms.touch(roomId)
    ack?.({ ok: true })
  })

  // Either participant can finalize a room. We evict immediately.
  socket.on('room:close', ({ roomId }, ack) => {
    if (!isValidRoomId(roomId)) return ack?.({ ok: false, error: 'bad_room_id' })
    io.to(roomId).emit('room:closed', { roomId })
    io.in(roomId).socketsLeave(roomId)
    rooms.drop(roomId)
    ack?.({ ok: true })
  })
})

function isValidRoomId(roomId) {
  return typeof roomId === 'string' && /^[A-Za-z0-9_-]{16,64}$/.test(roomId)
}

httpServer.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`🍄 Shrooms relay listening on :${PORT}`)
})
