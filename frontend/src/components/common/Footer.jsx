import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <BrandLogo />
          <p className="text-xs text-muted">
            AI-Powered Sports Claim Verification System (RAG &amp; LLMs)
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-muted">
          <a href="/#home" className="hover:text-navy">Home</a>
          <a href="/#about" className="hover:text-navy">About</a>
          <a href="/#features" className="hover:text-navy">Features</a>
          <Link to="/verify" className="hover:text-navy">Verify</Link>
          <Link to="/history" className="hover:text-navy">History</Link>
        </div>

        <p className="text-xs text-muted">
          © {CURRENT_YEAR} SportsClaim
        </p>
      </div>
    </footer>
  )
}
