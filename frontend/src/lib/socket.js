// Thin wrapper around socket.io-client.
// The backend only sees ciphertext blobs addressed to a room id.
// No plaintext leaves this layer.

import { io } from 'socket.io-client'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? 'http://localhost:3001'

let socket = null

export function getSocket() {
  if (socket) return socket
  socket = io(BACKEND_URL, {
    autoConnect: false,
    transports: ['websocket']
  })
  return socket
}

export function connect() {
  const s = getSocket()
  if (!s.connected) s.connect()
  return s
}

export function disconnect() {
  if (socket?.connected) socket.disconnect()
}
