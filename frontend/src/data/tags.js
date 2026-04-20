// Tag vocabulary — structured, no free text.
//
// Each category holds a short set of glyphs. The room negotiation allows up
// to MAX_TAGS_PER_ROOM, and numbers act as modifiers attached to another tag
// (e.g. 🍷 + 2 → bring 2 bottles of wine).
//
// Keep this file small and readable — the vocabulary is the product.

export const MAX_TAGS_PER_ROOM = 6

export const TAG_CATEGORIES = [
  {
    id: 'trasporto',
    label: 'trasporto',
    tags: [
      { id: 'car',       glyph: '🚗' },
      { id: 'moto',      glyph: '🏍️' },
      { id: 'bike',      glyph: '🚲' },
      { id: 'walk',      glyph: '🚶' },
      { id: 'metro',     glyph: '🚇' },
      { id: 'taxi',      glyph: '🚕' }
    ]
  },
  {
    id: 'accesso',
    label: 'accesso',
    tags: [
      { id: 'parking',   glyph: '🅿️' },
      { id: 'door',      glyph: '🚪' },
      { id: 'house',     glyph: '🏠' },
      { id: 'lift',      glyph: '🛗' },
      { id: 'bell',      glyph: '🔔' }
    ]
  },
  {
    id: 'vestito',
    label: 'vestito',
    tags: [
      { id: 'casual',    glyph: '👕' },
      { id: 'formal',    glyph: '👔' },
      { id: 'elegant',   glyph: '👗' },
      { id: 'sport',     glyph: '👟' },
      { id: 'coat',      glyph: '🧥' }
    ]
  },
  {
    id: 'logistica',
    label: 'logistica',
    tags: [
      { id: 'quiet',     glyph: '🤫' },
      { id: 'solo',      glyph: '🧍' },
      { id: 'group',     glyph: '👥' },
      { id: 'short',     glyph: '⏱️' },
      { id: 'quick',     glyph: '⚡' }
    ]
  },
  {
    id: 'cose',
    label: 'cose',
    tags: [
      { id: 'wine',      glyph: '🍷' },
      { id: 'gift',      glyph: '🎁' },
      { id: 'money',     glyph: '💰' },
      { id: 'flowers',   glyph: '🌹' },
      { id: 'chocolate', glyph: '🍫' },
      { id: 'none',      glyph: '❌' }
    ]
  },
  {
    id: 'meteo',
    label: 'meteo',
    tags: [
      { id: 'sun',       glyph: '☀️' },
      { id: 'rain',      glyph: '🌧️' },
      { id: 'snow',      glyph: '❄️' },
      { id: 'wind',      glyph: '💨' },
      { id: 'hot',       glyph: '🥵' },
      { id: 'cold',      glyph: '🥶' }
    ]
  },
  {
    id: 'numeri',
    label: 'numeri',
    modifier: true,
    tags: [
      { id: 'n1',  glyph: '1️⃣' },
      { id: 'n2',  glyph: '2️⃣' },
      { id: 'n3',  glyph: '3️⃣' },
      { id: 'n4',  glyph: '4️⃣' },
      { id: 'n5',  glyph: '5️⃣' },
      { id: 'n6',  glyph: '6️⃣' },
      { id: 'n7',  glyph: '7️⃣' },
      { id: 'n8',  glyph: '8️⃣' },
      { id: 'n9',  glyph: '9️⃣' },
      { id: 'n10', glyph: '🔟' }
    ]
  }
]

// Find a tag by id across all categories (convenience).
export function findTag(tagId) {
  for (const cat of TAG_CATEGORIES) {
    const t = cat.tags.find((t) => t.id === tagId)
    if (t) return { ...t, categoryId: cat.id }
  }
  return null
}
