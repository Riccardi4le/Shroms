// In-memory room registry with TTL. No persistence by design.
//
// Rooms are just a last-seen timestamp keyed by room id. There is no
// content, no participant list (beyond what socket.io tracks in memory),
// no history. On TTL expiry a room id is dropped; any lingering socket
// in that room is kicked the next time it tries to touch it.

export function createRoomRegistry({ ttlMs, sweepIntervalMs = 60_000 } = {}) {
  const rooms = new Map() // roomId -> lastSeenMs

  const sweep = setInterval(() => {
    const now = Date.now()
    for (const [id, lastSeen] of rooms) {
      if (now - lastSeen > ttlMs) rooms.delete(id)
    }
  }, sweepIntervalMs)

  // Don't keep the event loop alive just to sweep.
  sweep.unref?.()

  return {
    touch(roomId) {
      rooms.set(roomId, Date.now())
    },
    has(roomId) {
      return rooms.has(roomId)
    },
    drop(roomId) {
      rooms.delete(roomId)
    },
    size() {
      return rooms.size
    },
    _stopForTests() {
      clearInterval(sweep)
    }
  }
}
