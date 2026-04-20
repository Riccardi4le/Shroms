import { useState } from 'react'
import { PhoneFrame } from '../components/PhoneFrame.jsx'
import { TAG_CATEGORIES, MAX_TAGS_PER_ROOM } from '../data/tags.js'

// Full-screen tag picker — shows every category at once, scrollable.
// Preseeded with the same selection as RoomScreen for visual consistency.

const INITIAL_SELECTED = {
  car: true,
  parking: true,
  quiet: true,
  wine: 2,
  n2: true // numeric modifier is shown as selected in the modifier row
}

// Which sections to render in the expanded selector (mockup parity).
const SECTIONS_ORDER = ['trasporto', 'accesso', 'cose', 'logistica', 'numeri']

function TagChip({ glyph, selected, number, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        'relative w-[38px] h-[38px] rounded-lg flex items-center justify-center text-[18px] border transition',
        selected
          ? 'bg-[#3a0a20] border-mushroom-arc opacity-100'
          : 'bg-bg-input border-[0.5px] border-line-hard opacity-45 hover:opacity-70',
        disabled && !selected ? 'opacity-25 cursor-not-allowed' : ''
      ].join(' ')}
    >
      <span>{glyph}</span>
      {number != null && (
        <span className="absolute -bottom-1 -right-1 bg-brand-violetDeep text-white text-[8px] font-bold font-mono min-w-[14px] h-[14px] px-[3px] rounded-[7px] flex items-center justify-center">
          {number}
        </span>
      )}
    </button>
  )
}

export function TagSelectorScreen() {
  const [selected, setSelected] = useState(INITIAL_SELECTED)

  const total = Object.keys(selected).length
  const cap = MAX_TAGS_PER_ROOM

  function toggle(id, isModifier) {
    setSelected((s) => {
      const next = { ...s }
      if (next[id] != null) {
        delete next[id]
      } else if (isModifier || total < cap) {
        next[id] = true
      }
      return next
    })
  }

  const sections = SECTIONS_ORDER
    .map((id) => TAG_CATEGORIES.find((c) => c.id === id))
    .filter(Boolean)

  return (
    <PhoneFrame
      label="selettore tag"
      header={{ title: '#K7M2 · TAG', timer: `${total} / ${cap}` }}
    >
      <div className="text-center text-[11px] text-brand-violet tracking-[2px] font-mono mt-3 mb-1">
        scegli i tag
      </div>
      <div className="text-center text-[9px] text-ink-dim mb-4 tracking-[1px]">
        max {cap} · numeri come modificatori
      </div>

      {sections.map((cat) => {
        const label = cat.id === 'cose' ? 'cose da portare'
          : cat.id === 'numeri' ? 'numeri (modificatori)'
          : cat.label

        return (
          <div key={cat.id} className="mb-4">
            <div className="text-[9px] text-ink-dim tracking-[1.5px] uppercase mb-[6px] pl-1">
              {label}
            </div>
            <div className="flex flex-wrap gap-[6px]">
              {cat.tags.map((t) => {
                const val = selected[t.id]
                const isSel = val != null
                const num = typeof val === 'number' ? val : undefined
                const disabled = !isSel && !cat.modifier && total >= cap
                return (
                  <TagChip
                    key={t.id}
                    glyph={t.glyph}
                    selected={isSel}
                    number={num}
                    disabled={disabled}
                    onClick={() => toggle(t.id, !!cat.modifier)}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </PhoneFrame>
  )
}
