// Tiny stylized map — streets, buildings, a park, and a pin.
// Used inside RoomScreen's "LUOGO" block. Static SVG; no real tiles.

export function MapPreview({ className = '' }) {
  return (
    <div className={`h-[70px] bg-bg-map rounded-md overflow-hidden relative ${className}`}>
      <svg
        viewBox="0 0 280 70"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        preserveAspectRatio="none"
      >
        <rect width="280" height="70" fill="#1a1a2e" />
        {/* Street grid */}
        <line x1="0"  y1="20" x2="280" y2="20" stroke="#374151" strokeWidth="2" opacity="0.5" />
        <line x1="0"  y1="48" x2="280" y2="48" stroke="#374151" strokeWidth="3" opacity="0.6" />
        <line x1="60" y1="0"  x2="60"  y2="70" stroke="#374151" strokeWidth="2" opacity="0.5" />
        <line x1="180" y1="0" x2="180" y2="70" stroke="#374151" strokeWidth="3" opacity="0.6" />
        {/* Buildings */}
        <rect x="10"  y="25" width="40"  height="20" fill="#3b82f6" opacity="0.30" />
        <rect x="70"  y="25" width="100" height="20" fill="#3b82f6" opacity="0.25" />
        <rect x="190" y="25" width="80"  height="20" fill="#3b82f6" opacity="0.30" />
        <rect x="10"  y="55" width="40"  height="12" fill="#3b82f6" opacity="0.25" />
        <rect x="70"  y="55" width="100" height="12" fill="#3b82f6" opacity="0.30" />
        {/* Park */}
        <rect x="190" y="55" width="80" height="12" fill="#6ee7b7" opacity="0.30" />
        {/* Pin */}
        <circle cx="140" cy="36" r="6" fill="#7c3aed" />
        <polygon points="140,42 136,49 144,49" fill="#7c3aed" />
        <circle cx="140" cy="36" r="2.5" fill="#ffffff" />
      </svg>
    </div>
  )
}
