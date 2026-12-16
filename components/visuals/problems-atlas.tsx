/**
 * Archive-plate field for the Problems band: botanical specimen silhouette
 * with survey ticks and faint leader lines. Decorative; not clinical data.
 */
export function ProblemsAtlas({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 420"
      className={className}
      fill="none"
      aria-hidden
    >
      <defs>
        <radialGradient id="problems-field" cx="50%" cy="42%" r="68%">
          <stop offset="0%" stopColor="#1b2a21" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#0a0d0b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#060807" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="420" fill="url(#problems-field)" />

      {/* Survey frame */}
      <rect
        x="18"
        y="18"
        width="284"
        height="384"
        stroke="#f5f0e4"
        strokeOpacity="0.14"
        strokeWidth="0.6"
      />
      <rect
        x="28"
        y="28"
        width="264"
        height="364"
        stroke="#9db3a1"
        strokeOpacity="0.2"
        strokeWidth="0.4"
        strokeDasharray="1.5 2.5"
      />

      {/* Tick marks */}
      {Array.from({ length: 12 }, (_, i) => {
        const y = 40 + i * 30;
        return (
          <g key={i}>
            <path d={`M18 ${y}h6`} stroke="#f5f0e4" strokeOpacity="0.22" strokeWidth="0.5" />
            <path d={`M296 ${y}h6`} stroke="#f5f0e4" strokeOpacity="0.22" strokeWidth="0.5" />
          </g>
        );
      })}

      {/* Leader lines toward annotation anchors (left / right / bottom) */}
      <path
        d="M92 118 L48 96"
        stroke="#9db3a1"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />
      <circle cx="48" cy="96" r="1.6" fill="#f5f0e4" fillOpacity="0.7" />
      <path
        d="M228 150 L272 128"
        stroke="#9db3a1"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />
      <circle cx="272" cy="128" r="1.6" fill="#f5f0e4" fillOpacity="0.7" />
      <path
        d="M160 310 L160 352"
        stroke="#9db3a1"
        strokeOpacity="0.45"
        strokeWidth="0.6"
      />
      <circle cx="160" cy="352" r="1.6" fill="#f5f0e4" fillOpacity="0.7" />

      {/* Soft specimen oval (image sits on top in the component) */}
      <ellipse
        cx="160"
        cy="200"
        rx="78"
        ry="118"
        stroke="#bccabd"
        strokeOpacity="0.18"
        strokeWidth="0.5"
      />
    </svg>
  );
}
