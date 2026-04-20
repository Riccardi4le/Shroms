import { useState } from 'react'
import { PhoneFrame, Block, BlockHeader } from '../components/PhoneFrame.jsx'
import { Mushroom } from '../components/Mushroom.jsx'
import { MapPreview } from '../components/MapPreview.jsx'
import { TAG_CATEGORIES, MAX_TAGS_PER_ROOM } from '../data/tags.js'

const TIME_SLOTS = [
  { time: '21:30' },
  { time: '22:00', proposedBy: 'luna' },
  { time: '22:30' },
  { time: '23:00' }
]

function TimeSlot({ slot, selected, onClick }) {
  const style = selected
    ? 'bg-[#1a3a18] border border-brand-green'
    : slot.proposedBy === 'luna'
    ? 'bg-[#2a0818] border border-brand-pink'
    : slot.proposedBy === 'arc'
    ? 'bg-[#3a0a20] border border-mushroom-arc'
    : 'bg-bg-input border-[0.5px] border-line'

  return (
    <button
      onClick={onClick}
      className={`flex-1 rounded-md py-2 px-1 text-center transition ${style}`}
    >
      <div className="text-[12px] font-medium text-ink">{slot.time}</div>
      {slot.proposedBy && (
        <div className="text-[8px] text-ink-dim mt-[3px]">{slot.proposedBy}</div>
      )}
    </button>
  )
}

function TagChip({ glyph, selected, number, onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        'relative w-[38px] h-[38px] rounded-lg flex items-center justify-center text-[18px] border transition',
        selected
          ? 'bg-[#3a0a20] border-mushroom-arc opacity-100'
          : 'bg-bg-input border-[0.5px] border-line-hard opacity-45 hover:opacity-70'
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

export function RoomScreen() {
  const [activeCatId, setActiveCatId] = useState('accesso')
  const [selectedSlot, setSelectedSlot] = useState(null)
  // Simulated selected tags: 🚗, 🅿️, 🤫, 🍷²
  const [selectedTags, setSelectedTags] = useState({
    car: true,
    parking: true,
    quiet: true,
    wine: 2
  })

  const activeCat = TAG_CATEGORIES.find((c) => c.id === activeCatId) ?? TAG_CATEGORIES[0]

  const selectedCount = Object.keys(selectedTags).length

  function toggleTag(tagId) {
    setSelectedTags((s) => {
      const next = { ...s }
      if (next[tagId] != null) delete next[tagId]
      else if (selectedCount < MAX_TAGS_PER_ROOM) next[tagId] = true
      return next
    })
  }

  return (
    <PhoneFrame
      label="negoziazione"
      header={{ title: '#K7M2', timer: '23:42:18' }}
    >
      {/* Mushroom pair */}
      <div className="flex justify-around items-center my-[6px_8px_18px] mx-2 mb-[18px]">
        <Mushroom color="arc" size={46} delay={0} />
        <span className="text-ink-dim text-sm tracking-[4px]">···</span>
        <Mushroom color="luna" size={46} delay={0.3} />
      </div>

      {/* Luogo */}
      <Block active>
        <BlockHeader
          label={
            <>
              LUOGO · <span className="text-brand-pink">luna propone</span>
            </>
          }
        />
        <input
          className="bg-bg-input border-[0.5px] border-line rounded-md py-[7px] px-[10px] text-ink text-[11px] w-full mb-2 outline-none"
          defaultValue="Via Garibaldi 12, Milano"
          readOnly
        />
        <MapPreview />
      </Block>

      {/* Orario */}
      <Block>
        <BlockHeader label="ORARIO" />
        <div className="flex gap-[6px]">
          {TIME_SLOTS.map((slot) => (
            <TimeSlot
              key={slot.time}
              slot={slot}
              selected={selectedSlot === slot.time}
              onClick={() => setSelectedSlot(slot.time)}
            />
          ))}
        </div>
      </Block>

      {/* Tag */}
      <Block>
        <BlockHeader
          label="TAG"
          rightLabel={`${selectedCount} / ${MAX_TAGS_PER_ROOM}`}
        />
        <div className="flex gap-[5px] mb-[10px] overflow-x-auto no-scrollbar pb-[2px]">
          {TAG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCatId(cat.id)}
              className={[
                'text-[9px] px-[9px] py-1 rounded-xl whitespace-nowrap tracking-[0.5px] transition border-[0.5px]',
                cat.id === activeCatId
                  ? 'bg-[#2a1a4a] text-brand-violet border-brand-violetDeep'
                  : 'bg-bg-input text-ink-muted border-line'
              ].join(' ')}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-[6px]">
          {activeCat.tags.map((t) => {
            const val = selectedTags[t.id]
            const selected = val != null
            const number = typeof val === 'number' ? val : undefined
            return (
              <TagChip
                key={t.id}
                glyph={t.glyph}
                selected={selected}
                number={number}
                onClick={() => toggleTag(t.id)}
              />
            )
          })}
        </div>
      </Block>

      <button className="bg-brand-violetDeep text-white rounded-[10px] py-3 text-[12px] font-medium w-full mt-[6px] tracking-[0.5px] hover:bg-[#8b4dff] transition">
        accetta proposta
      </button>
    </PhoneFrame>
  )
}
