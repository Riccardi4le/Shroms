# 🍄 Shrooms

> Meet in person. Leave nothing behind.

Shrooms is a private coordination app for people who already know each other. No chat. No history. No traces. Pin a place, pick a time, tag the vibe with structured icons — then everything auto-deletes.

**This repository is a portfolio / proof-of-concept implementation.** It is not a commercial product and is not deployed to the App Store or Google Play. The goal is to demonstrate the architecture of a zero-knowledge, messaging-free coordination protocol as a progressive web app.

---

## Concept

Most coordination tools (WhatsApp, iMessage, Signal) leave a paper trail of messages, screenshots, and backups. Shrooms removes the chat entirely: two paired contacts negotiate only the three things that matter for an in-person meet — **location, time, and a small set of structured tags** (transport, dress code, mood, numbers, etc.) — then the room auto-deletes from both devices and from the server.

- **Zero free text.** The protocol does not allow written messages. By design.
- **End-to-end encrypted.** libsodium + non-exportable keypairs in the browser's Web Crypto.
- **No account, no profile.** Identity is a cryptographic key and a pixel mushroom avatar.
- **No discovery.** Contacts are paired only in person (QR code) or via 6-digit code shared on a trusted channel.
- **Auto-deletion is real.** Rooms vanish from devices and from the server after the meet.

See [`docs/concept.md`](./docs/concept.md) for the full product spec (Italian).

---

## Architecture

```
┌─────────────────────────┐        ┌─────────────────────────┐
│   Frontend (PWA)        │        │   Backend (relay)       │
│                         │        │                         │
│   React + Vite          │◄──────►│   Node + Express        │
│   Tailwind              │   WS   │   Socket.io             │
│   libsodium-wrappers    │        │   In-memory rooms (TTL) │
│   IndexedDB (paired     │        │   Zero content storage  │
│   contacts, keys)       │        │                         │
└─────────────────────────┘        └─────────────────────────┘
```

The backend is a dumb relay. It never sees plaintext content — only encrypted blobs addressed to a room. Rooms expire server-side by TTL. Paired contacts and keys never leave the client.

### Tech stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- `libsodium-wrappers` for E2E crypto (Ed25519 / X25519 / XChaCha20-Poly1305)
- IndexedDB for paired contacts + encrypted local state
- PWA manifest + service worker
- No external analytics. No tracking.

**Backend**
- Node.js + Express
- Socket.io for real-time room negotiation
- In-memory room registry with TTL
- No database. No user accounts. No content retention.

---

## Running locally

Requires Node 20+.

```bash
# Install dependencies
cd frontend && npm install
cd ../backend && npm install

# Start backend (port 3001)
cd backend && npm run dev

# Start frontend (port 5173) in a second terminal
cd frontend && npm run dev
```

The frontend talks to the backend on `http://localhost:3001` by default. Configure via `frontend/.env.local` if needed.

---

## Live demo

**[riccardi4le.github.io/Shroms](https://riccardi4le.github.io/Shroms/)** — UI mockup, no backend required.

---

## Project status

This is an in-progress portfolio project. The tag system, UI mockup, landing page, and protocol design are complete. Implementation is underway.

- [x] Concept + product spec
- [x] UI mockup
- [x] Public landing page + copy deck
- [x] Repo scaffold
- [x] UI components from mockup
- [x] GitHub Pages deploy
- [ ] Pairing flow (QR + 6-digit code)
- [ ] Room negotiation protocol
- [ ] libsodium E2E layer
- [ ] PWA polish + deploy demo

---

## License

MIT — see [LICENSE](./LICENSE).

---

🍄 Coordinated. Met. Gone.
