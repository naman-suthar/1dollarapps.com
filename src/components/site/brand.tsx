export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-extrabold tracking-[-0.03em] ${className}`}>
      <span className="text-accent">1</span> Dollar Apps
    </span>
  );
}

/** A text button to Google Play (the Play logo itself is only used via the official badge image). */
export function PlayButton({ href, label = "View on Google Play", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`group inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-3 text-sm font-semibold text-ink transition hover:border-white/30 ${className}`}>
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
