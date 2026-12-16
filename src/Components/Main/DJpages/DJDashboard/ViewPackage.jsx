import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import BookingReq from './BookingReq'

export default function ViewPackage({ b, formatEventDate, setStatus }) {
  const [open, setOpen] = useState(false)
  const status = String(b.status || 'pending').toLowerCase()

  const location = b?.venue?.location || b.location || '-'
  const guests = b.numberOfGuests ?? '-'
  const duration = b.durationHours ? `${b.durationHours}h` : '-'
  const time = b.startTime || '—'
  const total = b.totalPrice ?? 0
  const userName = b.userName || b.userEmail || 'User'
  const userEmail = b.userEmail || '-'
  const djName = b?.dj?.name || b?.djEmail || b?.djId || '—'
  const venueRate = b?.venue?.pricePerHour ?? 0
  const venueHours = Number(b.durationHours || 0)

  const decorations = useMemo(() => {
    if (Array.isArray(b?.decorations)) return b.decorations
    if (b?.decoration?.name) return [b.decoration]
    return []
  }, [b])

  const statusLabel = status === 'accepted' ? 'Approved' : status === 'rejected' ? 'Declined' : 'Pending'
  const statusColor = status === 'accepted' ? 'bg-green-500/20 text-green-300' : status === 'rejected' ? 'bg-red-500/20 text-red-300' : 'bg-yellow-500/20 text-yellow-300'

  return (
    <div className="liquid-glass rounded-[1.25rem] overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading italic text-white text-lg tracking-tight">{userName}</h3>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColor}`}>{statusLabel}</span>
            </div>
            <p className="text-xs text-white/40 font-body mt-0.5">{userEmail}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40 font-body">Total Package</p>
            <p className="font-heading italic text-white text-2xl tracking-tight">₪{total}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {[
            { label: 'Event Type', value: b.eventType || 'Booking' },
            { label: 'Date', value: formatEventDate?.(b.eventDate) || '-' },
            { label: 'Time & Duration', value: `${time} (${duration})` },
            { label: 'Guests', value: `${guests} people` },
          ].map((info) => (
            <div key={info.label} className="liquid-glass rounded-full px-4 py-2">
              <p className="text-[10px] text-white/40 font-body">{info.label}</p>
              <p className="text-xs text-white/70 font-body font-medium">{info.value}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-4 text-xs text-white/40 hover:text-white font-body transition-colors flex items-center gap-1"
        >
          <span className={`transition-transform ${open ? 'rotate-90' : ''}`}>▶</span>
          View Package Details
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="border-t border-white/5 px-5 py-4 space-y-3"
        >
          <div className="liquid-glass rounded-[1rem] p-4">
            <p className="font-heading italic text-white text-sm mb-2">🎵 DJ & Music</p>
            <div className="text-xs text-white/50 font-body space-y-1">
              <p><span className="text-white/30">DJ:</span> {djName}</p>
              <p><span className="text-white/30">Package:</span> {b?.djPackageName || 'Default'}</p>
            </div>
          </div>

          <div className="liquid-glass rounded-[1rem] p-4">
            <p className="font-heading italic text-white text-sm mb-2">🏛 Venue</p>
            <div className="text-xs text-white/50 font-body space-y-1">
              <p><span className="text-white/30">Location:</span> {b?.venue?.name || location}</p>
              <p><span className="text-white/30">Rate:</span> ₪{venueRate}/hr × {venueHours}h</p>
            </div>
          </div>

          <div className="liquid-glass rounded-[1rem] p-4">
            <p className="font-heading italic text-white text-sm mb-2">✨ Decorations ({decorations.length})</p>
            {decorations.length === 0 ? (
              <p className="text-xs text-white/30 font-body">None</p>
            ) : (
              decorations.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs text-white/50 font-body">
                  <span>{d.name || d.title || 'Decoration'}</span>
                  <span>₪{Number(d.price || 0)}</span>
                </div>
              ))
            )}
          </div>

          <div className="text-xs text-white/50 font-body">
            <p className="text-white/30 mb-1">Message from client:</p>
            <p>{b.notes || '—'}</p>
          </div>
        </motion.div>
      )}

      <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-white/40 font-body">📍 {location}</span>
        <BookingReq bookingId={b.id} status={b.status} onSetStatus={setStatus} />
      </div>
    </div>
  )
}
