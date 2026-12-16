import { useMemo, useState } from 'react'

export default function ServicesCard({ item, category, onClick }) {
  const safeItem = item ?? {}
  const title = item.title || item.name || item.packageName || 'Service'
  const desc = item.description || item.bio || null
  const img = item.image || item.photoURL
  const [imgOk, setImgOk] = useState(true)
  const cate = item.category
  const city = item.location || item.city
  const isAvailable = Boolean(safeItem.isAvailable)

  const price = item.price ?? item.totalPrice ?? item.pricePerHour ?? item.packagePrice ?? 0

  const rating = Number(item.rating ?? item.stars ?? 4.8)

  const tags = useMemo(() => {
    const arr = item.tags || item.genres || item.styles || item.categories || item.features || []
    return Array.isArray(arr) ? arr : []
  }, [item])

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
      className={`liquid-glass rounded-[1.25rem] overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] group ${
        !isAvailable ? 'opacity-60' : ''
      }`}
    >
      <div className="relative h-44 overflow-hidden">
        {img && imgOk ? (
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-white/5">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1" className="opacity-30">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium ${
            isAvailable ? 'bg-white/20 text-white' : 'bg-red-500/30 text-red-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-green-400' : 'bg-red-400'}`} />
            {isAvailable ? 'Available' : 'Busy'}
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/15 text-[10px] font-medium text-white/90">
            <span className="text-yellow-300">★</span>
            {Number(rating || 0).toFixed(1)}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading italic text-white text-lg tracking-tight leading-none truncate">{title}</h3>
          <span className="text-xs text-white/40 font-body whitespace-nowrap shrink-0">₪{Number(price || 0).toLocaleString()}</span>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2">
            {tags.slice(0, 3).map((t) => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/60 font-body">
                {t}
              </span>
            ))}
          </div>
        )}

        {desc && (
          <p className="text-xs text-white/50 font-body font-light leading-relaxed line-clamp-2">{desc}</p>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <span className="text-[11px] text-white/40 font-body">{cate}{city ? ` · ${city}` : ''}</span>
          <span className="text-[11px] text-white/60 font-body group-hover:text-white transition-colors">
            View Details →
          </span>
        </div>
      </div>
    </div>
  )
}
