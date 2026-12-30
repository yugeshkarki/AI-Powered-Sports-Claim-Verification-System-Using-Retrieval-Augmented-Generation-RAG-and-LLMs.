import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { useAuth } from '../../hooks/useAuth'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { isAuthenticated, isAdmin } = useAuth()
  const { pathname } = useLocation()

  const buildHref = (hash) => (pathname === '/' ? hash : `/${hash}`)

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur-sm">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <BrandLogo />

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={buildHref(link.href)}
              className={`relative py-1 text-sm font-semibold transition-colors ${
                index === 0 && pathname === '/'
                  ? 'text-navy after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-green-brand'
                  : 'text-ink/80 hover:text-navy'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-2.5 md:flex">
          {isAuthenticated ? (
            <Link
              to={isAdmin ? '/admin/dashboard' : '/dashboard'}
              className="rounded-lg bg-green-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-brand-dark"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-green-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-brand-dark"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg p-2 text-navy hover:bg-surface md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={buildHref(link.href)}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex gap-2 border-t border-line pt-3">
            {isAuthenticated ? (
              <Link
                to={isAdmin ? '/admin/dashboard' : '/dashboard'}
                onClick={() => setOpen(false)}
                className="w-full rounded-lg bg-green-brand px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg bg-navy px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-lg bg-green-brand px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
