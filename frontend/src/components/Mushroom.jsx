// Pixel art mushroom avatar — 16x16 grid, Super Mario-inspired.
// Cap + face + tiny feet. Ported from the original mockup.
//
// Each named color variant is just a (cap, highlight) pair. The face, spots,
// and outline are shared.

const PALETTE = {
  arc:  { color: '#e03020', highlight: '#ff6050' }, // red — "the user"
  luna: { color: '#e0508a', highlight: '#f890c0' }, // pink
  rex:  { color: '#5080d0', highlight: '#90c0f8' }, // blue
  byte: { color: '#d0a010', highlight: '#f8d840' }  // yellow
}

export function Mushroom({ color = 'arc', size = 64, delay = 0, className = '', animated = true }) {
  const p = PALETTE[color] ?? PALETTE.arc

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixel-art ${animated ? 'mushroom-bounce' : ''} ${className}`}
      style={animated ? { animationDelay: `${delay}s` } : undefined}
      aria-label={`${color} mushroom`}
    >
      {/* Cap fill */}
      <rect x="5" y="1" width="6" height="1" fill={p.color} />
      <rect x="3" y="2" width="10" height="1" fill={p.color} />
      <rect x="1" y="3" width="14" height="5" fill={p.color} />

      {/* Cap highlight */}
      <rect x="2" y="3" width="3" height="1" fill={p.highlight} opacity="0.8" />
      <rect x="1" y="4" width="2" height="2" fill={p.highlight} opacity="0.7" />

      {/* White spots */}
      <rect x="2" y="4" width="3" height="3" fill="#ffffff" />
      <rect x="6" y="3" width="4" height="4" fill="#ffffff" />
      <rect x="11" y="4" width="3" height="3" fill="#ffffff" />

      {/* Cap outline */}
      <rect x="5" y="0" width="6" height="1" fill="#111" />
      <rect x="3" y="1" width="2" height="1" fill="#111" />
      <rect x="9" y="1" width="2" height="1" fill="#111" />
      <rect x="1" y="2" width="2" height="1" fill="#111" />
      <rect x="13" y="2" width="2" height="1" fill="#111" />
      <rect x="0" y="3" width="1" height="5" fill="#111" />
      <rect x="15" y="3" width="1" height="5" fill="#111" />
      <rect x="0" y="8" width="16" height="1" fill="#111" />

      {/* Face fill */}
      <rect x="2" y="9" width="12" height="5" fill="#f5e8c0" />

      {/* Face outline */}
      <rect x="1" y="9" width="1" height="5" fill="#111" />
      <rect x="14" y="9" width="1" height="5" fill="#111" />
      <rect x="2" y="13" width="12" height="1" fill="#111" />

      {/* Eyes */}
      <rect x="4" y="10" width="2" height="2" fill="#111" />
      <rect x="10" y="10" width="2" height="2" fill="#111" />
      <rect x="4" y="10" width="1" height="1" fill="#ffffff" opacity="0.8" />
      <rect x="10" y="10" width="1" height="1" fill="#ffffff" opacity="0.8" />

      {/* Cheeks */}
      <rect x="2" y="11" width="2" height="2" fill="#f08090" opacity="0.55" />
      <rect x="12" y="11" width="2" height="2" fill="#f08090" opacity="0.55" />

      {/* Smile */}
      <rect x="5" y="12" width="6" height="1" fill="#111" opacity="0.4" />

      {/* Feet outline */}
      <rect x="3" y="14" width="4" height="1" fill="#111" />
      <rect x="9" y="14" width="4" height="1" fill="#111" />
      <rect x="2" y="15" width="5" height="1" fill="#111" />
      <rect x="9" y="15" width="5" height="1" fill="#111" />

      {/* Feet fill */}
      <rect x="3" y="15" width="3" height="1" fill="#f5e8c0" />
      <rect x="10" y="15" width="3" height="1" fill="#f5e8c0" />
    </svg>
  )
}

export { PALETTE as MUSHROOM_PALETTE }
