// Crypto layer — libsodium-wrappers.
// This file is a placeholder scaffold. Full implementation will include:
//   - identity keypair (Ed25519 signing, X25519 key exchange derived)
//   - pairing handshake (QR / 6-digit code)
//   - per-room symmetric key derivation (BLAKE2b of shared secret + room id)
//   - XChaCha20-Poly1305 for room payload encryption
//   - BIP-39 12-word seed phrase for recovery
//
// All keys live in IndexedDB on the client. Nothing is ever sent to the
// server unencrypted.

import _sodium from 'libsodium-wrappers'

let sodium = null

export async function initCrypto() {
  if (sodium) return sodium
  await _sodium.ready
  sodium = _sodium
  return sodium
}

/**
 * Generate a new identity keypair. Ed25519 for signing, derived X25519 for DH.
 * Returns { publicKey, privateKey } as base64 strings.
 *
 * TODO: persist to IndexedDB, encrypt private key with a device-derived key.
 */
export async function createIdentity() {
  const s = await initCrypto()
  const kp = s.crypto_sign_keypair()
  return {
    publicKey: s.to_base64(kp.publicKey, s.base64_variants.URLSAFE_NO_PADDING),
    privateKey: s.to_base64(kp.privateKey, s.base64_variants.URLSAFE_NO_PADDING)
  }
}

/**
 * Encrypt a room payload for a paired contact.
 * TODO: derive per-room key via KX + BLAKE2b(shared, roomId).
 */
export async function encryptPayload(/* plaintext, roomKey */) {
  throw new Error('encryptPayload: not implemented yet')
}

/**
 * Decrypt a room payload from a paired contact.
 */
export async function decryptPayload(/* ciphertext, roomKey */) {
  throw new Error('decryptPayload: not implemented yet')
}
