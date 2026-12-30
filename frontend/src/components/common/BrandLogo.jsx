import { Link } from 'react-router-dom'

export default function BrandLogo({ dark = false, to = '/' }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="27"
          fill={dark ? '#FFFFFF' : '#FFFFFF'}
          stroke={dark ? '#E2E8F0' : '#142B4A'}
          strokeWidth="4.5"
        />
        <polygon points="32,19 42,26 38,38 26,38 22,26" fill="#142B4A" />
        <line x1="32" y1="19" x2="32" y2="6" stroke="#142B4A" strokeWidth="3.2" />
        <line x1="42" y1="26" x2="55" y2="21" stroke="#142B4A" strokeWidth="3.2" />
        <line x1="38" y1="38" x2="48" y2="51" stroke="#142B4A" strokeWidth="3.2" />
        <line x1="26" y1="38" x2="16" y2="51" stroke="#142B4A" strokeWidth="3.2" />
        <line x1="22" y1="26" x2="9" y2="21" stroke="#142B4A" strokeWidth="3.2" />
      </svg>
      <span className="text-xl font-extrabold tracking-tight">
        <span className={dark ? 'text-white' : 'text-navy'}>Sports</span>
        <span className="text-green-brand">Claim</span>
      </span>
    </Link>
  )
}
