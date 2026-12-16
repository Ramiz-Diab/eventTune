import { Link } from 'react-router-dom'
import profile from '../../assets/man.png'

export default function UserNavProfile({ user, logout }) {
  const profileLink = user.role === 'dj' ? '/djprofile' : '/profile'

  return (
    <div className="flex items-center gap-3">
      <Link
        to={profileLink}
        className="w-8 h-8 liquid-glass rounded-full flex items-center justify-center overflow-hidden"
      >
        <img src={profile} alt="Profile" className="w-full h-full object-cover opacity-70" />
      </Link>

      <span className="text-xs text-white/70 font-body hidden md:block">{user.name}</span>

      <button
        type="button"
        onClick={logout}
        className="text-xs text-white/40 hover:text-white font-body transition-colors"
      >
        Logout
      </button>
    </div>
  )
}
