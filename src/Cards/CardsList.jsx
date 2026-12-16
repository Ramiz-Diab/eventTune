import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function CardsList() {
  const [cards, setCards] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setError('')
        const colRef = collection(db, 'BOOKINGS')
        const snapshot = await getDocs(colRef)
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
        setCards(data)
      } catch (err) {
        setError(err.message || 'Failed to load bookings')
      }
    }
    fetchBookings()
  }, [])

  return (
    <div className="mt-8">
      {error && (
        <div className="liquid-glass rounded-full px-4 py-2 inline-block mb-4">
          <p className="text-xs text-red-300 font-body">{error}</p>
        </div>
      )}

      <div className="liquid-glass rounded-full px-5 py-2 inline-block mb-6">
        <p className="text-sm text-white/60 font-body">Total Records: <span className="text-white font-medium">{cards.length}</span></p>
      </div>

      <div className="space-y-3">
        {cards.map((booking, i) => {
          const eventDateText = booking.eventDate?.toDate
            ? booking.eventDate.toDate().toLocaleString()
            : String(booking.eventDate || '-')

          return (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="liquid-glass rounded-[1.25rem] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading italic text-white text-lg tracking-tight">{booking.eventType || 'Booking'}</h3>
                  <div className="flex flex-wrap gap-4 mt-1 text-xs text-white/50 font-body">
                    <span>Date: {eventDateText}</span>
                    <span>Location: {booking.location || '-'}</span>
                    <span>People: {booking.numberOfPeople || '-'}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] px-3 py-1 rounded-full font-medium ${
                    booking.status === 'accepted' ? 'bg-green-500/20 text-green-300' :
                    booking.status === 'rejected' ? 'bg-red-500/20 text-red-300' :
                    'bg-yellow-500/20 text-yellow-300'
                  }`}>{booking.status || 'pending'}</span>
                  <p className="text-sm text-white/70 font-body mt-1">₪{booking.totalPrice || 0}</p>
                </div>
              </div>
              <p className="text-xs text-white/30 font-body mt-2">User: {booking.userId || '-'}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
