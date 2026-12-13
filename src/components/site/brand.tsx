/** The hallmark: a clipped-corner cartouche with an engraved line and a drawn "1" + "D" (the maker's stamp). */
export function Hallmark({ className = "", ink = "#C8A24A", cut = "#0E0F12" }: { className?: string; ink?: string; cut?: string }) {
  const p = (x: number, y: number, w: number, h: number, c: number) => `M${x + c} ${y}H${x + w - c}L${x + w} ${y + c}V${y + h - c}L${x + w - c} ${y + h}H${x + c}L${x} ${y + h - c}V${y + c}Z`;
  return (
    <svg viewBox="0 0 344 180" className={className} aria-hidden="true">
      <path d={p(0, 0, 344, 180, 40)} fill={ink} />
      <path d={p(13.5, 13.5, 317, 153, 25)} fill="none" stroke={cut} strokeWidth="5" />
      <g fill={cut}>
        <path d="M137 50 L111 70 L111 85 L127 74 L127 54 Z" />
        <rect x="127" y="50" width="16" height="80" />
        <rect x="114" y="122" width="42" height="8" />
        <text x="162" y="92" dominantBaseline="central" fontFamily="Fraunces, serif" fontWeight="700" fontSize="112">D</text>
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`serif font-semibold tracking-[-0.03em] ${className}`}>
      <span className="text-brass">1</span> Dollar Apps
    </span>
  );
}

/** A text button to Google Play (the Play logo itself is only used via the official badge image). */
export function PlayButton({ href, label = "View on Google Play", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-5 py-3 text-sm font-semibold text-ink backdrop-blur-xl transition hover:border-brass/60 hover:bg-white/10 ${className}`}>
      {label}
      <span className="transition group-hover:translate-x-0.5">→</span>
    </a>
  );
}

/** The official "Get it on Google Play" badge. */
export function PlayBadge({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-block transition hover:opacity-90 ${className}`}>
      <img src="/google-play-badge.png" alt="Get it on Google Play" className="h-full w-auto" />
    </a>
  );
}
