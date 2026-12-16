import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { doc, getDoc, collection, addDoc } from 'firebase/firestore'
import { db } from '../../../firebase/config'

export default function ServiceDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [date, setDate] = useState('')
  const [bookingLoading, setBookingLoading] = useState(false)

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true)
        const docRef = doc(db, 'Collection', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setService({ id: docSnap.id, ...docSnap.data() })
        } else {
          setError('Service not found')
        }
      } catch (err) {
        setError(err.message || 'Failed to load service')
      } finally {
        setLoading(false)
      }
    }
    fetchService()
  }, [id])

  const handleBooking = async () => {
    if (!date) { alert('Please choose a date'); return }
    try {
      setBookingLoading(true)
      await addDoc(collection(db, 'BOOKINGS'), {
        serviceId: service.id,
        serviceName: service.name,
        providerId: service.providerId || service.userId || null,
        category: service.category,
        date: date,
        status: 'pending',
        createdAt: new Date(),
      })
      alert('Booking sent successfully!')
      navigate('/')
    } catch (err) {
      alert('Failed to book service: ' + err.message)
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-28 flex items-center justify-center">
        <div className="liquid-glass rounded-full px-8 py-3">
          <p className="text-sm text-white/60 font-body">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black pt-28 flex items-center justify-center">
        <div className="liquid-glass rounded-2xl p-8 text-center max-w-md">
          <p className="text-sm text-red-300 font-body mb-4">{error}</p>
          <button onClick={() => navigate(-1)} className="liquid-glass-strong rounded-full px-6 py-2.5 text-sm text-white font-medium">
            ← Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <button onClick={() => navigate(-1)} className="text-sm text-white/40 hover:text-white font-body transition-colors mb-6 flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="liquid-glass rounded-[1.5rem] overflow-hidden">
          {service.imageUrl ? (
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="h-48 md:h-64 bg-white/5 flex items-center justify-center">
              <span className="font-heading italic text-white/20 text-4xl">No Image</span>
            </div>
          )}

          <div className="p-8">
            <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">{service.name}</h1>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              {typeof service.rating === 'number' && (
                <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white/80 font-body flex items-center gap-1">
                  <span className="text-yellow-300">★</span> {service.rating.toFixed(1)}
                </span>
              )}
              {service.category && (
                <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white/80 font-body">{service.category}</span>
              )}
              {service.isAvailable && (
                <span className="liquid-glass rounded-full px-3 py-1 text-xs text-green-300 font-body flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> Available
                </span>
              )}
            </div>

            <p className="mt-6 text-sm text-white/70 font-body font-light leading-relaxed">
              {service.description || 'No description available.'}
            </p>

            {service.features?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm text-white/50 font-body mb-3">Features</h3>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, index) => (
                    <span key={index} className="text-xs px-3 py-1.5 rounded-full bg-white/10 text-white/60 font-body">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {typeof service.price === 'number' && (
              <div className="mt-6">
                <p className="font-heading italic text-white text-3xl">₪{service.price.toLocaleString()}</p>
              </div>
            )}

            {service.experienceYears && (
              <p className="mt-2 text-xs text-white/40 font-body">Experience: {service.experienceYears} years</p>
            )}

            <div className="mt-8 liquid-glass rounded-[1.25rem] p-6">
              <h3 className="font-heading italic text-white text-xl mb-4">Book this service</h3>
              <div className="mb-4">
                <label className="block text-xs text-white/50 font-body mb-2">Select Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body outline-none focus:border-white/20 transition-colors"
                />
              </div>
              <button
                onClick={handleBooking}
                disabled={bookingLoading}
                className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white disabled:opacity-50 transition-all"
              >
                {bookingLoading ? 'Booking...' : 'Book Now'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
