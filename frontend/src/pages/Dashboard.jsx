import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  XCircle,
} from 'lucide-react'
import VerdictBadge from '../components/verification/VerdictBadge'
import { useAuth } from '../hooks/useAuth'
import { SAMPLE_VERIFICATIONS } from '../data/mockData'

const VERDICT_ICONS = {
  TRUE: { Icon: CheckCircle2, color: 'text-verdict-true' },
  FALSE: { Icon: XCircle, color: 'text-verdict-false' },
  UNCERTAIN: { Icon: HelpCircle, color: 'text-verdict-uncertain' },
}

export default function Dashboard() {
  const { user } = useAuth()
  const firstName = user?.name?.split(' ')[0] || 'User'

  // Uses clearly separated sample data while backend is not connected
  const items = SAMPLE_VERIFICATIONS
  const stats = [
    { label: 'Total Claims', value: items.length, icon: ClipboardList, color: 'text-navy bg-slate-100' },
    { label: 'True', value: items.filter((i) => i.verdict === 'TRUE').length, icon: CheckCircle2, color: 'text-verdict-true bg-emerald-50' },
    { label: 'False', value: items.filter((i) => i.verdict === 'FALSE').length, icon: XCircle, color: 'text-verdict-false bg-red-50' },
    { label: 'Uncertain', value: items.filter((i) => i.verdict === 'UNCERTAIN').length, icon: HelpCircle, color: 'text-verdict-uncertain bg-amber-50' },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
      {/* Subtle right-side stadium graphic matching mockup #4 */}
      <img
        src="/images/dashboard-stadium.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover object-right opacity-85 lg:block"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-white via-white/95 via-58% to-white/25 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-sm text-muted">
          Let&apos;s verify some sports claims today.
        </p>

        {/* 4 Stat Cards matching mockup #4 */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-xl border border-line bg-white p-4 text-center shadow-sm"
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${stat.color}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-xs font-medium text-muted">{stat.label}</p>
                <p className="mt-0.5 text-2xl font-extrabold text-navy">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Recent Activity Card */}
        <div className="mt-6 rounded-xl border border-line bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between pb-3">
            <h2 className="text-base font-bold text-navy">Recent Activity</h2>
            <Link
              to="/history"
              className="inline-flex items-center gap-1 text-xs font-semibold text-green-brand hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-line">
            {items.map((item) => {
              const verdictMeta = VERDICT_ICONS[item.verdict] || VERDICT_ICONS.UNCERTAIN
              const VerdictIcon = verdictMeta.Icon
              return (
                <Link
                  key={item.verificationId}
                  to={`/verification/${item.verificationId}`}
                  state={{ verification: item }}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm transition-colors hover:bg-surface/60"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <VerdictIcon className={`h-4.5 w-4.5 shrink-0 ${verdictMeta.color}`} />
                    <span className="truncate font-medium text-ink">{item.claim}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <VerdictBadge verdict={item.verdict} />
                    <span className="w-12 text-right text-xs text-muted">
                      {item.relativeTime}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Quick Verify Button */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/verify"
            className="inline-flex items-center gap-2 rounded-lg bg-green-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-brand-dark"
          >
            Verify New Claim
            <ArrowRight className="h-4 w-4" />
          </Link>
          {!user && (
            <span className="text-xs text-muted">
              Showing sample preview data until backend API is connected.
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
