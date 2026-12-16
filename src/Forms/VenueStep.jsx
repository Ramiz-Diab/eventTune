import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function VenueStep({ selectedId = '', onSelect }) {
  const [venues, setVenues] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function fetchVenues() {
      try {
        setLoading(true)
        const colRef = collection(db, 'Collection')
        const snapshot = await getDocs(colRef)
        const allDocs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setVenues(allDocs.filter((doc) => doc.category === 'venue'))
      } catch (err) { setErrorMsg(err.message || 'Failed to load venues') }
      finally { setLoading(false) }
    }
    fetchVenues()
  }, [])

  function pickVenue(v) {
    if (selectedId === v.id) return onSelect(null)
    onSelect(v)
  }

  if (loading) return <div className="flex items-center justify-center py-10"><div className="liquid-glass rounded-full px-6 py-2"><p className="text-sm text-white/50">Loading venues...</p></div></div>
  if (errorMsg) return <div className="liquid-glass rounded-full px-4 py-2 inline-block"><p className="text-xs text-red-300">{errorMsg}</p></div>

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-heading italic text-white text-2xl tracking-tight">Select Venue</h2>
        <p className="text-xs text-white/40 font-body mt-1">Choose one venue for your event</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {venues.map((v, i) => {
          const isActive = selectedId === v.id
          const imageUrl = v.image || v.photoURL || 'https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg?w=360'
          const name = v.name || v.title || 'Venue'
          const location = v.location || v.city || v.area || '—'
          const pricePerHour = v.pricePerHour || v.price || 0
          const capacity = v.capacity || 0

          return (
            <motion.button
              key={v.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`liquid-glass rounded-[1.25rem] overflow-hidden text-left transition-all ${isActive ? 'ring-1 ring-white/30' : 'hover:ring-1 hover:ring-white/10'}`}
              onClick={() => pickVenue(v)}
            >
              <div className="relative h-36 overflow-hidden">
                <img className="w-full h-full object-cover" src={imageUrl} alt={name} />
                {isActive && <div className="absolute top-3 right-3 liquid-glass-strong rounded-full px-3 py-1 text-[10px] text-white font-medium">Selected</div>}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-heading italic text-white text-lg tracking-tight">{name}</h3>
                  <span className="text-sm text-white/70 font-body">₪{pricePerHour || '—'}/hr</span>
                </div>
                <p className="text-xs text-white/50 font-body">📍 {location}</p>
                <p className="text-xs text-white/40 font-body">👥 Capacity: {capacity || '—'}</p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
