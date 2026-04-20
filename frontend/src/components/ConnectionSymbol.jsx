// Two parallel opposite arrows — connection symbol between paired mushrooms
// on the Confirmed screen. Replaces the heart from the early mockup.
// Violet arrow (top) goes left→right (user → contact).
// Pink arrow (bottom) goes right→left (contact → user).

export function ConnectionSymbol({ width = 48, height = 32, className = '' }) {
  return (
    <span className={`inline-flex items-center justify-center pulse-connect ${className}`}>
      <svg width={width} height={height} viewBox="0 0 48 32" fill="none">
        {/* Top arrow: user (viola) → contact */}
        <line
          x1="4" y1="11" x2="36" y2="11"
          stroke="#a78bfa" strokeWidth="2" strokeLinecap="round"
        />
        <polyline
          points="30,6 38,11 30,16"
          fill="none" stroke="#a78bfa" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        />
        {/* Bottom arrow: contact (rosa) → user */}
        <line
          x1="12" y1="22" x2="44" y2="22"
          stroke="#e0508a" strokeWidth="2" strokeLinecap="round"
        />
        <polyline
          points="18,17 10,22 18,27"
          fill="none" stroke="#e0508a" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
