import { Link } from 'react-router-dom'

export default function UserNavProfile({ user, logout }) {
  const profileLink = user.role === 'dj' ? '/djprofile' : '/profile'
  const name = user.name || 'حسابي'

  return (
    <div className="flex items-center gap-2">
      <Link to={profileLink} className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-xl px-2 hover:bg-wash">
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-wash font-semibold">{name.trim().charAt(0).toUpperCase()}</span>
        <bdi className="max-w-[130px] truncate font-medium">{name}</bdi>
      </Link>
      <button type="button" onClick={logout} className="min-h-[44px] rounded-xl px-3 text-soft hover:bg-wash hover:text-ink">خروج</button>
    </div>
  )
}
