import { PhoneFrame } from '../components/PhoneFrame.jsx'
import { Mushroom } from '../components/Mushroom.jsx'

// 3 demo contacts. In the real app these live in IndexedDB, keyed by public
// key; name is just a local alias assigned at pairing time.
const CONTACTS = [
  { color: 'luna', name: 'luna', status: { kind: 'wants', label: 'vuole incontrarti' }, ping: true },
  { color: 'rex',  name: 'rex',  status: { kind: 'online', label: 'online' } },
  { color: 'byte', name: 'byte', status: { kind: 'offline', label: 'offline · ieri 23:14' } }
]

function ContactStatus({ status }) {
  if (status.kind === 'online') {
    return (
      <div className="text-[9px] text-ink-dim mt-[3px] tracking-[0.5px]">
        <span className="text-brand-green mr-[5px]">●</span>
        {status.label}
      </div>
    )
  }
  if (status.kind === 'wants') {
    return (
      <div className="text-[9px] text-brand-pink mt-[3px] tracking-[0.5px]">
        {status.label}
      </div>
    )
  }
  return (
    <div className="text-[9px] text-ink-dim mt-[3px] tracking-[0.5px]">
      {status.label}
    </div>
  )
}

function ContactRow({ contact }) {
  const notification = contact.ping
  return (
    <div
      className={[
        'rounded-xl p-[10px_12px] flex items-center gap-[14px] mb-2 cursor-pointer transition',
        notification
          ? 'border border-brand-pink bg-[#1a0a18]'
          : 'border-[0.5px] border-line bg-bg-card hover:bg-bg-elev'
      ].join(' ')}
    >
      <Mushroom color={contact.color} size={38} delay={0.3} />
      <div className="flex-1">
        <div className="text-[11px] text-ink font-mono tracking-[1px]">
          {contact.name}
        </div>
        <ContactStatus status={contact.status} />
      </div>
      {notification && <span className="ping-pulse text-base">💗</span>}
    </div>
  )
}

export function HomeScreen() {
  return (
    <PhoneFrame
      label="home"
      header={{ title: 'SHROOMS' }}
    >
      <div className="text-center mt-3 mb-1">
        <div className="text-[9px] text-ink-dim tracking-[2px] mb-[6px]">SEI</div>
        <div className="flex justify-center">
          <Mushroom color="arc" size={72} />
        </div>
        <div className="text-[11px] text-brand-violet font-mono tracking-[1.5px] mt-[2px]">
          arc · #7C3AED
        </div>
      </div>

      <div className="text-[9px] text-ink-dim tracking-[2px] mt-[22px] mb-[10px] px-1">
        CONTATTI · 3 / 3
      </div>

      {CONTACTS.map((c) => (
        <ContactRow key={c.name} contact={c} />
      ))}

      <div className="mt-4 p-3 bg-bg-card border-[0.5px] border-dashed border-line rounded-xl text-center text-ink-dim text-[11px] tracking-[1px] cursor-pointer">
        + aggiungi contatto
      </div>
    </PhoneFrame>
  )
}
