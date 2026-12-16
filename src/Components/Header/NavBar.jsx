import { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import LoginModal from '../../Forms/LoginModal'
import { AuthContext } from '../../context/Context'
import UserNavProfile from './UserNavProfile'

export default function NavBar() {
  const { logout, login, AuthUser } = useContext(AuthContext)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()

  const role = String(AuthUser?.role || '').toLowerCase()
  const isDJ = role === 'provider' || role === 'dj'

  const links = [
    { label: 'الرئيسية', path: '/' },
    { label: 'الخدمات', path: '/services' },
    ...(isDJ
      ? [{ label: 'ملفي', path: '/djprofile' }, { label: 'الطلبات', path: '/dj-dashboard' }]
      : AuthUser ? [{ label: 'حجوزاتي', path: '/profile' }] : []),
  ]

  function handleLogout() {
    logout()
    setMenu(false)
    navigate('/')
  }

  function handleLogin(newUser) {
    login(newUser)
    setOpen(false)
  }

  // الحجز بدو حساب، فالزائر بيشوف شاشة الدخول بدل ما يرجع للرئيسية
  function startBooking() {
    setMenu(false)
    if (AuthUser) navigate('/new-booking')
    else setOpen(true)
  }

  const linkClass = ({ isActive }) =>
    `rounded-xl px-3.5 py-2.5 transition-colors hover:bg-wash ${isActive ? 'font-semibold text-ink' : 'text-soft'}`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex min-h-[68px] max-w-[1180px] items-center justify-between gap-4 px-4 md:px-5">
        <div className="flex items-center gap-5">
          <Link to="/" dir="ltr" className="text-xl font-bold">EventTune</Link>
          <nav aria-label="القائمة الرئيسية" className="hidden items-center md:flex">
            {links.map((l) => <NavLink key={l.path} to={l.path} end className={linkClass}>{l.label}</NavLink>)}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {AuthUser
            ? <div className="hidden md:block"><UserNavProfile user={AuthUser} logout={handleLogout} /></div>
            : <button type="button" onClick={() => setOpen(true)} className="btn-line min-h-[44px] px-4 py-2">دخول</button>}
          {!isDJ && <button type="button" onClick={startBooking} className="btn-dark hidden min-h-[44px] px-4 py-2 md:inline-flex">حجز جديد</button>}
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="mobile-menu" className="btn-line min-h-[44px] px-4 py-2 md:hidden">
            {menu ? 'إغلاق' : 'القائمة'}
          </button>
        </div>
      </div>

      {menu && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-line bg-white px-4 pb-4 pt-2 shadow-[0_12px_24px_rgba(22,25,27,.08)] md:hidden">
          {links.map((l) => <NavLink key={l.path} to={l.path} end onClick={() => setMenu(false)} className={linkClass}>{l.label}</NavLink>)}
          {!isDJ && <button type="button" onClick={startBooking} className="btn-dark mt-1">حجز جديد</button>}
          {AuthUser && <div className="mt-2 border-t border-line pt-3"><UserNavProfile user={AuthUser} logout={handleLogout} /></div>}
        </div>
      )}

      {open && <LoginModal onClose={() => setOpen(false)} onLogin={handleLogin} />}
    </header>
  )
}
