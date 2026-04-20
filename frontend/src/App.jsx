import { useState } from 'react'
import { HomeScreen } from './screens/HomeScreen.jsx'
import { RoomScreen } from './screens/RoomScreen.jsx'
import { TagSelectorScreen } from './screens/TagSelectorScreen.jsx'
import { ConfirmedScreen } from './screens/ConfirmedScreen.jsx'

const SCREENS = [
  { id: 'home',      label: 'home',         Component: HomeScreen },
  { id: 'room',      label: 'negoziazione', Component: RoomScreen },
  { id: 'tags',      label: 'tag selector', Component: TagSelectorScreen },
  { id: 'confirmed', label: 'confermato',   Component: ConfirmedScreen }
]

function ModeToggle({ mode, onChange }) {
  return (
    <div className="inline-flex gap-1 bg-bg-card border border-line rounded-lg p-1 text-[10px] tracking-[1px] uppercase">
      {['gallery', 'single'].map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          className={[
            'px-3 py-[6px] rounded-md transition',
            mode === m
              ? 'bg-brand-violetDeep text-white'
              : 'text-ink-muted hover:text-ink'
          ].join(' ')}
        >
          {m}
        </button>
      ))}
    </div>
  )
}

export default function App() {
  const [mode, setMode] = useState('gallery')
  const [activeId, setActiveId] = useState('home')

  const active = SCREENS.find((s) => s.id === activeId) ?? SCREENS[0]

  return (
    <div className="min-h-dvh px-5 py-10">
      <header className="max-w-[1500px] mx-auto mb-10 text-center">
        <h1 className="text-brand-violet text-sm font-medium tracking-[4px] uppercase mb-[6px]">
          🍄 Shrooms
        </h1>
        <p className="text-ink-dim text-[11px] tracking-[1.5px] mb-6">
          UI mockup · home → negoziazione → selettore tag → confermato
        </p>
        <ModeToggle mode={mode} onChange={setMode} />
      </header>

      <main className="max-w-[1500px] mx-auto">
        {mode === 'gallery' ? (
          <div className="flex gap-7 justify-center flex-wrap items-start">
            {SCREENS.map(({ id, Component }) => (
              <Component key={id} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <nav className="flex gap-2 flex-wrap justify-center">
              {SCREENS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={[
                    'text-[10px] uppercase tracking-[1.5px] px-3 py-[7px] rounded-md border-[0.5px] transition',
                    s.id === activeId
                      ? 'bg-[#2a1a4a] text-brand-violet border-brand-violetDeep'
                      : 'bg-bg-card text-ink-muted border-line hover:text-ink'
                  ].join(' ')}
                >
                  {s.label}
                </button>
              ))}
            </nav>
            <active.Component />
          </div>
        )}
      </main>

      <footer className="max-w-[1500px] mx-auto mt-12 text-center text-ink-faint text-[10px] tracking-[1.5px]">
        🍄 Coordinated. Met. Gone.
      </footer>
    </div>
  )
}
