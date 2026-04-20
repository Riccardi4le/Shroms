# Shrooms — protocol notes

This document describes the pairing and room protocol at a level of detail sufficient to implement it. It is intentionally minimal; the whole point of Shrooms is that there is very little protocol surface.

## Primitives

- **Identity keypair**: Ed25519. Generated on first launch, stored in IndexedDB on the client.
- **Key exchange**: X25519 (derived from the Ed25519 identity). Used during pairing to compute a shared long-term secret with each paired contact.
- **Room key**: `BLAKE2b(shared_secret, roomId, 32)` — deterministic from the pair's shared secret and the room's random id.
- **Symmetric encryption**: XChaCha20-Poly1305.
- **Recovery**: BIP-39 12-word mnemonic. No server-side recovery.

All primitives are from `libsodium`.

## Pairing

Two devices A and B want to become paired contacts. Because the server has no notion of identity and no directory, pairing must happen through a channel that both trust.

Two supported paths:

1. **In-person QR.** Device A displays a QR code containing its public key + a short-lived pairing nonce. Device B scans it and replies over a one-shot relay room with its public key. Both derive the shared secret and persist the pair locally. The room is torn down as soon as both sides confirm.

2. **6-digit code.** A generates a 6-digit code and a pairing room id, shares both with B on a channel they already trust (phone call, Signal, sticky note). B enters the code, both connect to the room, exchange public keys, derive the shared secret, then tear the room down.

Neither path lets the server learn the real-world identities involved, and neither leaves a lookup record behind. Paired contacts live only on the devices that paired.

## Rooms

A room is the unit of coordination for one in-person meet.

- Either paired contact can **open** a room. They generate a random `roomId` (16 bytes, base64url) and send an encrypted `room:open` payload to the server addressed to that id. The server routes it to the other side based on socket.io membership.
- Both sides derive the same room key from their shared secret + `roomId`. Every payload in the room is XChaCha20-Poly1305 encrypted with this key.
- A room payload is a small structured object — never free text:

  ```json
  {
    "v": 1,
    "type": "proposal" | "counter" | "accept" | "cancel",
    "location": { "lat": 45.4642, "lng": 9.1900, "label": "Porta Venezia, Milano" },
    "slots": ["2026-04-22T19:30+02:00", "2026-04-22T20:30+02:00"],
    "tags": ["transport:metro", "dress:casual", "mood:relaxed", "n:2"],
    "note": null
  }
  ```

- The server stores no payloads. It only forwards them and keeps a `lastSeen` timestamp per room id for TTL sweeping.
- When both sides accept, the room moves to a `confirmed` state client-side. The UI shows the final details; nothing new is exchanged through the server until either the meet happens or someone cancels.

## Auto-deletion

- **Client-side**: the confirmed room lives in IndexedDB until the slot + a short grace period passes, then the client wipes it.
- **Server-side**: the room id is swept from the registry after `ROOM_TTL_MS` of inactivity (default 24h). Since the server never had the plaintext, sweeping the id is sufficient to make the room unroutable.
- **Panic wipe** (Stealth tier, later): a client-side gesture that instantly wipes IndexedDB, device keys, and asks the server to drop all rooms the identity was recently part of.

## What the server knows

| Thing | Server sees it? |
|---|---|
| Your public key | Only if you emit it inside a payload. The server treats the payload as opaque, so: no. |
| Your real identity | Never. |
| Who you are paired with | Never. Pairing happens off-relay; the server sees only transient socket ids. |
| Room content | Never. Payloads are ciphertext. |
| Location, time, tags | Never. They are inside the ciphertext. |
| Room ids in use | Yes, transiently, until TTL expires. |
| Socket timing | Yes, as long as the connection is open. This is the only meaningful metadata leak, mitigated by the short lifecycle. |

## Threat model — brief

- **Untrusted server**: assumed. The server can be compromised, subpoenaed, or operated by an adversary. It still cannot decrypt anything.
- **Untrusted network**: assumed. All traffic is TLS + a second layer of application-level encryption.
- **Device compromise**: out of scope for protocol. A compromised device gives up everything that device held. Stealth tier adds duress PIN + panic wipe to mitigate.
- **Unpaired strangers**: the product surface gives them nothing to attack. No discovery, no search, no invitations from strangers.

## Non-goals

- Shrooms is not a general-purpose messenger. There is no chat, no media sharing, no group chat beyond a 2-person room.
- Shrooms does not offer forward secrecy on individual rooms within a paired relationship (the room key is derived deterministically from the long-term shared secret + room id). A future version may add a double-ratchet if there's demand.
- Shrooms does not authenticate the real-world identity of paired contacts. That's what in-person QR pairing is for.
