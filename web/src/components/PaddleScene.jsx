// Decorative animated paddle + ball in the hero (hidden on mobile via CSS).
export default function PaddleScene() {
  return (
    <div className="paddle-scene">
      <div className="paddle-scene__paddle">
        <svg width="110" height="200" viewBox="0 0 110 200" fill="none">
          <rect x="44" y="130" width="22" height="65" rx="10" fill="#7B5E3A" />
          <rect x="48" y="140" width="14" height="50" rx="6" fill="#9B7A52" />
          <ellipse cx="55" cy="90" rx="50" ry="58" fill="#1A3A1A" />
          <ellipse cx="55" cy="90" rx="50" ry="58" fill="url(#pg)" opacity="0.9" />
          <circle cx="42" cy="72" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="55" cy="65" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="68" cy="72" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="36" cy="88" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="50" cy="84" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="64" cy="84" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="74" cy="88" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="42" cy="102" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="55" cy="106" r="4" fill="rgba(0,0,0,0.35)" />
          <circle cx="68" cy="102" r="4" fill="rgba(0,0,0,0.35)" />
          <ellipse cx="55" cy="90" rx="50" ry="58" stroke="#B8E000" strokeWidth="3" fill="none" opacity="0.7" />
          <defs>
            <linearGradient id="pg" x1="0" y1="0" x2="110" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2A5A2A" />
              <stop offset="100%" stopColor="#0F2A0F" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="paddle-scene__ball">
        <div className="paddle-scene__ball-dot"></div>
      </div>
    </div>
  )
}
