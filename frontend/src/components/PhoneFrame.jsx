// Reusable phone shell — 320x680, status bar, title header, scrollable body.
//
// The `header` prop controls what's shown in the title strip: either a plain
// title string or an object with { title, timer, titleColor, timerColor }.

export function PhoneFrame({ label, time = '22:17', header, children }) {
  const h = typeof header === 'string' ? { title: header } : header ?? {}

  return (
    <div className="flex flex-col items-center">
      <div className="w-80 h-[680px] bg-[#0d0d1a] rounded-[38px] border-8 border-[#1a1a25] overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex flex-col">
        {/* Status bar */}
        <div className="h-7 flex justify-between items-center px-[22px] text-ink text-[11px] font-semibold">
          <span>{time}</span>
          <span>📶 ●●●●</span>
        </div>

        {/* Header */}
        <div className="h-10 bg-bg-card border-b border-line flex justify-between items-center px-[14px]">
          <span
            className="font-mono tracking-[2px] text-[11px]"
            style={{ color: h.titleColor ?? '#a78bfa' }}
          >
            {h.title}
          </span>
          {h.timer && (
            <span
              className="font-mono text-[11px]"
              style={{ color: h.timerColor ?? '#f472b6' }}
            >
              {h.timer}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-[14px_14px] phone-scroll">
          {children}
        </div>
      </div>

      {label && (
        <div className="mt-[14px] text-ink-dim text-[10px] tracking-[2.5px] uppercase">
          {label}
        </div>
      )}
    </div>
  )
}

// Shared block container used inside several screens.
export function Block({ active = false, confirmed = false, children, className = '' }) {
  const border = active
    ? 'border border-brand-pink'
    : confirmed
    ? 'border-[0.5px] border-line'
    : 'border-[0.5px] border-line'
  return (
    <div className={`bg-bg-card rounded-xl px-3 py-[10px] mb-[10px] ${border} ${className}`}>
      {children}
    </div>
  )
}

export function BlockHeader({ label, rightLabel, rightColor }) {
  return (
    <div className="flex justify-between items-center mb-2">
      <span className="text-[9px] text-ink-dim tracking-[1.5px] uppercase">
        {label}
      </span>
      {rightLabel && (
        <span
          className="text-[9px] tracking-[1.5px] uppercase"
          style={{ color: rightColor ?? '#a78bfa' }}
        >
          {rightLabel}
        </span>
      )}
    </div>
  )
}
