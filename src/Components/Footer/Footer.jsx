import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/Context'

export default function Footer() {
  const { AuthUser } = useContext(AuthContext)
  const role = String(AuthUser?.role || '').toLowerCase()
  const isRegular = role === 'regular' || role === 'user'

  const categories = [
    { label: 'Music', path: '/music' },
    { label: 'DJ', path: '/dj' },
    { label: 'Photography', path: '/photographers' },
    { label: 'Venues', path: '/venues' },
    { label: 'Decorations', path: '/decorations' },
  ]

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 liquid-glass rounded-full flex items-center justify-center">
              <span className="font-heading italic text-white text-lg">a</span>
            </div>
            <span className="font-heading italic text-white text-lg tracking-tight">EventTune</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.path}
                to={cat.path}
                className="text-sm text-white/60 hover:text-white font-body transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {isRegular && (
              <Link
                to="/new-booking"
                className="liquid-glass-strong rounded-full px-4 py-2 text-xs font-medium text-white"
              >
                New Booking
              </Link>
            )}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 liquid-glass rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-body">
            &copy; {new Date().getFullYear()} EventTune. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40 font-body">
            <span>Crafted beyond the ordinary</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
