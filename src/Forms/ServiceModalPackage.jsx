import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function ServiceModalPackage({ item, category = '', onClose }) {
  const navigate = useNavigate()
  const safeItem = item ?? {}

  const title = safeItem.title || safeItem.name || 'Service'
  const img = safeItem.image || safeItem.photoURL || safeItem.img || ''
  const price = safeItem.price ?? safeItem.totalPrice ?? safeItem.pricePerHour ?? safeItem.pricePerPerson ?? 0
  const desc = safeItem.description || safeItem.bio || '—'
  const cate = safeItem.category || '—'
  const capacity = safeItem.capacity ?? safeItem.maxGuests ?? '—'
  const eventsCompleted = safeItem.eventsCompleted ?? safeItem.eventsCount ?? '—'
  const experience = safeItem.experienceYears ?? safeItem.yearsExperience ?? '—'
  const city = safeItem.location || safeItem.city || safeItem.address || '—'
  const isAvailable = Boolean(safeItem.isAvailable)
  const rating = Number(safeItem.rating ?? safeItem.stars ?? 0)
  const ratingText = Number.isFinite(rating) && rating > 0 ? rating.toFixed(1) : '—'

  const tags = useMemo(() => {
    const arr = safeItem.tags || safeItem.genres || safeItem.styles || safeItem.categories || safeItem.features || []
    return Array.isArray(arr) ? arr.filter(Boolean) : []
  }, [safeItem])

  const infoRows = [
    { label: 'Price', value: `₪${Number(price || 0).toLocaleString()}` },
    { label: 'Location', value: city },
    { label: 'Rating', value: ratingText },
    { label: 'Email', value: safeItem.email || '—' },
    { label: 'Phone', value: safeItem.phone || '—' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="liquid-glass rounded-[1.5rem] overflow-hidden"
    >
      <div className="flex items-center justify-between p-6 border-b border-white/5">
        <div>
          <h2 className="font-heading italic text-white text-2xl tracking-tight">{title}</h2>
          <p className="text-xs text-white/40 font-body mt-0.5">{String(category || '').toUpperCase()}</p>
        </div>
        <button onClick={onClose} className="w-8 h-8 liquid-glass rounded-full flex items-center justify-center text-white/60 hover:text-white" aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-6 flex flex-col lg:flex-row gap-6">
        <div className="lg:w-[280px] shrink-0">
          {img ? (
            <img className="w-full h-48 lg:h-full object-cover rounded-[1rem]" src={img} alt={title} />
          ) : (
            <div className="w-full h-48 lg:h-full rounded-[1rem] bg-white/5 flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" className="opacity-20">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <p className="text-sm text-white/70 font-body font-light leading-relaxed">{desc}</p>

          <div className="grid grid-cols-2 gap-3">
            {infoRows.map((row) => (
              <div key={row.label} className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
                <span className="text-[11px] text-white/40 font-body">{row.label}</span>
                <span className="text-xs text-white/80 font-medium font-body">{row.value}</span>
              </div>
            ))}
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Events</span>
              <span className="text-xs text-white/80 font-medium font-body">{eventsCompleted}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Experience</span>
              <span className="text-xs text-white/80 font-medium font-body">{experience}</span>
            </div>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 6).map((t, i) => (
                <span key={`${t}-${i}`} className="text-[10px] px-3 py-1 rounded-full bg-white/10 text-white/60 font-body">
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button onClick={onClose} className="rounded-full px-5 py-2.5 text-sm text-white/60 font-body liquid-glass hover:text-white transition-colors">
              Close
            </button>
            <button
              onClick={() => {
                if (!safeItem.id) {
                  alert('Book failed: missing service id.')
                  return
                }
                navigate(`/package/${safeItem.id}`)
                onClose()
              }}
              disabled={!isAvailable}
              className={`rounded-full px-6 py-2.5 text-sm font-medium font-body transition-all ${
                isAvailable ? 'liquid-glass-strong text-white hover:opacity-90' : 'bg-white/5 text-white/30 cursor-not-allowed'
              }`}
            >
              {isAvailable ? 'Book Now' : 'Unavailable'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
