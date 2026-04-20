import { PhoneFrame } from '../components/PhoneFrame.jsx'
import { Mushroom } from '../components/Mushroom.jsx'
import { ConnectionSymbol } from '../components/ConnectionSymbol.jsx'

const CONFIRMED = {
  luogo: 'Via Garibaldi 12',
  orario: 'stasera 22:00',
  tags: '🚗 🅿️ 🤫 🍷²',
  codice: 'K7M2',
  scade: '22:30'
}

function Row({ label, children, className = '' }) {
  return (
    <div className={`flex justify-between items-center py-[11px] border-b-[0.5px] border-line-soft last:border-0 text-[11px] ${className}`}>
      <span className="text-ink-dim tracking-[1.5px] uppercase text-[9px]">
        {label}
      </span>
      {children}
    </div>
  )
}

export function ConfirmedScreen() {
  return (
    <PhoneFrame
      label="confermato"
      time="22:18"
      header={{
        title: '#K7M2 ✓',
        titleColor: '#4ade80',
        timer: 'CONFERMATO',
        timerColor: '#f472b6'
      }}
    >
      {/* Pair w/ arrows */}
      <div className="flex justify-center items-center gap-6 mt-7 mb-[22px]">
        <Mushroom color="arc" size={56} delay={0} />
        <ConnectionSymbol />
        <Mushroom color="luna" size={56} delay={0.3} />
      </div>

      {/* Confirmed card */}
      <div className="bg-bg-card rounded-[14px] px-4 py-[6px] border-[0.5px] border-line">
        <Row label="LUOGO">
          <span className="text-ink">{CONFIRMED.luogo}</span>
        </Row>
        <Row label="ORARIO">
          <span className="text-ink">{CONFIRMED.orario}</span>
        </Row>
        <Row label="TAG">
          <span className="text-sm tracking-[1px]">{CONFIRMED.tags}</span>
        </Row>
        <Row label="CODICE">
          <span className="text-brand-pinkLight font-mono tracking-[1px]">
            {CONFIRMED.codice}
          </span>
        </Row>
        <Row label="SCADE">
          <span className="text-ink">{CONFIRMED.scade}</span>
        </Row>
      </div>

      <div className="text-center text-ink-faint text-[9px] mt-[22px] px-6 leading-[1.6] tracking-[0.5px]">
        questa stanza sparirà automaticamente<br />
        dopo l'incontro — zero tracce
      </div>
    </PhoneFrame>
  )
}
