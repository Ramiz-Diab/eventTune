import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useContext, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LoginModal from '../../Forms/LoginModal'
import { AuthContext } from '../../context/Context'
import UserNavProfile from './UserNavProfile'
import AnimatedSection from '../../components/shared/AnimatedSection'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Voyages', path: '/services' },
  { label: 'Worlds', path: '/djprofile' },
  { label: 'Innovation', path: '/new-booking' },
]

export default function NavBar() {
  const { logout, login, AuthUser } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const role = String(AuthUser?.role || '').toLowerCase()
  const isRegular = role === 'regular' || role === 'user'
  const isDJ = role === 'provider' || role === 'dj'

  function handleLogout() {
    logout()
    navigate('/')
  }

  function handleLogin(newUser) {
    login(newUser)
    setOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        className="fixed top-4 left-4 right-4 lg:left-16 lg:right-16 z-50"
      >
        <div className="liquid-glass rounded-full px-4 lg:px-6 py-2.5 flex items-center justify-between max-w-7xl mx-auto">
          <Link to="/" className="w-11 h-11 lg:w-12 lg:h-12 liquid-glass rounded-full flex items-center justify-center shrink-0">
            <span className="font-heading italic text-white text-xl lg:text-2xl">a</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <div className="liquid-glass rounded-full px-1.5 py-1.5 flex items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium font-body transition-colors duration-200 rounded-full ${
                    location.pathname === link.path ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              to="/new-booking"
              className="liquid-glass-strong rounded-full px-5 py-2 text-sm font-medium text-white flex items-center gap-2 ml-2"
            >
              Plan Launch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {AuthUser ? (
              <UserNavProfile user={AuthUser} logout={handleLogout} />
            ) : (
              <button
                onClick={() => setOpen(true)}
                className="text-sm font-medium text-white/90 hover:text-white font-body transition-colors"
              >
                Login
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Menu"
            >
              <span className={`block w-5 h-[1.5px] bg-white/80 transition-all ${mobileOpen ? 'rotate-45 translate-y-[3.25px]' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-white/80 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-white/80 transition-all ${mobileOpen ? '-rotate-45 -translate-y-[3.25px]' : ''}`} />
            </button>
            <div className="w-11 hidden lg:block" />
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="liquid-glass rounded-2xl mt-2 p-4 lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 text-sm font-medium font-body rounded-full transition-colors ${
                      location.pathname === link.path ? 'text-white bg-white/10' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/new-booking"
                  onClick={() => setMobileOpen(false)}
                  className="liquid-glass-strong rounded-full px-4 py-2.5 text-sm font-medium text-white text-center mt-2"
                >
                  Plan Launch
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {open && (
        <LoginModal onClose={() => setOpen(false)} onLogin={handleLogin} />
      )}
    </>
  )
}
