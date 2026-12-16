import { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { addDoc, collection, Timestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { AuthContext } from '../context/Context'

export default function MusicModal({ item, itemId, onClose }) {
  const safeItem = item ?? {}
  const serviceId = itemId || safeItem.id || ''
  const { AuthUser } = useContext(AuthContext)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const title = safeItem.title || safeItem.name || 'Music Service'
  const sub = String(safeItem.category || 'MUSIC').toUpperCase()
  const img = safeItem.image || safeItem.photoURL || safeItem.cover || ''

  const toJsDate = (val) => {
    if (!val) return null
    if (typeof val?.toDate === 'function') return val.toDate()
    if (typeof val === 'object' && typeof val.seconds === 'number') return new Date(val.seconds * 1000)
    const d = new Date(val)
    return Number.isNaN(d.getTime()) ? null : d
  }

  const dateObj = toJsDate(safeItem.eventDate || safeItem.date || safeItem.startDate)
  const dateText = dateObj
    ? dateObj.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    : '—'
  const timeText = safeItem.startTime || safeItem.time || (dateObj ? dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—')
  const location = safeItem.location || safeItem.city || safeItem.address || safeItem.area || '—'
  const price = safeItem.price ?? safeItem.totalPrice ?? safeItem.pricePerHour ?? safeItem.packagePrice ?? 0
  const rating = Number(safeItem.rating ?? safeItem.stars ?? 4.8).toFixed(1)
  const email = safeItem.email || '—'
  const phone = safeItem.phone || '—'

  async function submitMusicBooking() {
    try {
      setError('')
      setSuccess('')
      if (!AuthUser?.email) { setError('Please login first.'); return }
      if (!serviceId) { setError('Missing service ID.'); return }

      const eventDate = dateObj ? Timestamp.fromDate(dateObj) : null
      setLoading(true)

      const bookingData = {
        createdAt: Timestamp.now(),
        status: 'pending',
        userEmail: AuthUser.email,
        userId: AuthUser.email,
        serviceType: 'music',
        serviceId: serviceId,
        serviceTitle: title,
        serviceCategory: safeItem.category || 'music',
        serviceEmail: safeItem.email || '',
        servicePhone: safeItem.phone || '',
        serviceLocation: location,
        servicePrice: Number(price || 0),
        eventDate: eventDate,
        startTime: safeItem.startTime || '',
        serviceSnapshot: {
          id: serviceId,
          title: title,
          image: safeItem.image || safeItem.photoURL || safeItem.cover || '',
          price: Number(price || 0),
          location: location,
          rating: Number(rating || 0),
        },
      }

      const docRef = await addDoc(collection(db, 'BOOKINGS'), bookingData)
      setSuccess(`Booking sent successfully!`)
    } catch (e) {
      setError(e.message || 'Failed to send booking')
    } finally {
      setLoading(false)
    }
  }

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
          <p className="text-xs text-white/40 font-body mt-0.5">{sub}</p>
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
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Price</span>
              <span className="text-xs text-white/80 font-medium font-body">₪{Number(price || 0).toLocaleString()}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Rating</span>
              <span className="text-xs text-white/80 font-medium font-body">{rating}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Date</span>
              <span className="text-xs text-white/80 font-medium font-body">{dateText}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Time</span>
              <span className="text-xs text-white/80 font-medium font-body">{timeText}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Location</span>
              <span className="text-xs text-white/80 font-medium font-body">{location}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Status</span>
              <span className="text-xs text-white/80 font-medium font-body">Available</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Email</span>
              <span className="text-xs text-white/80 font-medium font-body">{email}</span>
            </div>
            <div className="liquid-glass rounded-full px-4 py-2.5 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-body">Phone</span>
              <span className="text-xs text-white/80 font-medium font-body">{phone}</span>
            </div>
          </div>

          {error && <p className="text-xs text-red-300 text-center font-body">{error}</p>}
          {success && <p className="text-xs text-green-300 text-center font-body">{success}</p>}

          <div className="flex items-center gap-3 pt-2">
            <button onClick={onClose} className="rounded-full px-5 py-2.5 text-sm text-white/60 font-body liquid-glass hover:text-white transition-colors">
              Close
            </button>
            <button
              onClick={submitMusicBooking}
              disabled={loading}
              className="rounded-full px-6 py-2.5 text-sm font-medium font-body liquid-glass-strong text-white hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Book Now'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
