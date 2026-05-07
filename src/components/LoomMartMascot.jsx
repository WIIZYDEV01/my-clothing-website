/**
 * Tiny walking cartoon beside the logo — legs swing in place (CSS loop).
 */
export function LoomMartMascot() {
  return (
    <span
      className="mascot-bob relative inline-flex h-11 w-11 shrink-0 items-end justify-center"
      aria-hidden
    >
      <svg viewBox="0 0 40 44" className="h-10 w-10 overflow-visible">
        {/* Body */}
        <ellipse cx="20" cy="16" rx="14" ry="13" fill="#fff8ef" stroke="#2b1810" strokeWidth="1.4" />
        {/* Eye */}
        <circle cx="24" cy="14" r="2.2" fill="#1a120e" />
        <circle cx="24.6" cy="13.4" r="0.65" fill="#fff" />
        {/* Smile */}
        <path
          d="M14 21 Q20 26 26 21"
          fill="none"
          stroke="#2b1810"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Shopping bag */}
        <rect
          x="6"
          y="18"
          width="10"
          height="11"
          rx="2"
          fill="#f68b1e"
          stroke="#2b1810"
          strokeWidth="1.2"
        />
        <path
          d="M9 18 V15 Q9 11 13 11 Q17 11 17 15 V18"
          fill="none"
          stroke="#2b1810"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Leg pivot groups */}
        <g className="mascot-leg-l" style={{ transformOrigin: '14px 28px' }}>
          <path
            d="M14 28 L11 38"
            stroke="#2b1810"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="10" cy="39.5" rx="4" ry="2.2" fill="#313133" />
        </g>
        <g className="mascot-leg-r" style={{ transformOrigin: '26px 28px' }}>
          <path
            d="M26 28 L29 38"
            stroke="#2b1810"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse cx="31" cy="39.5" rx="4" ry="2.2" fill="#313133" />
        </g>
      </svg>
    </span>
  )
}
