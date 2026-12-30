const VERDICT_STYLES = {
  TRUE: 'bg-verdict-true text-white',
  FALSE: 'bg-verdict-false text-white',
  UNCERTAIN: 'bg-verdict-uncertain text-white',
}

export default function VerdictBadge({ verdict = 'UNCERTAIN', className = '' }) {
  const normalized = String(verdict).toUpperCase()
  const style = VERDICT_STYLES[normalized] || VERDICT_STYLES.UNCERTAIN

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ${style} ${className}`}
    >
      {normalized}
    </span>
  )
}
