import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function DjSelectStep({ selectedId = '', onSelect }) {
  const [djs, setDjs] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function fetchDjs() {
      try {
        setLoading(true); setErrorMsg('')
        const q = query(collection(db, 'Users'), where('role', '==', 'dj'))
        const snapshot = await getDocs(q)
        const djUsers = snapshot.docs.map((docSnap) => {
          const u = docSnap.data() || {}
          return { id: docSnap.id, ...u, category: 'dj', name: u.name || u.title || 'DJ Package', title: u.title || u.name || 'DJ Package', image: u.profileImage || u.image || u.photoURL || u.cover || '', pricePerHour: u.pricePerHour ?? u.price ?? 0, location: u.city || u.location || u.area || u.address || '—' }
        })
        setDjs(djUsers)
      } catch (err) { setErrorMsg(err.message || 'Failed to load DJs') }
      finally { setLoading(false) }
    }
    fetchDjs()
  }, [])

  function pickDj(dj) {
    if (selectedId === dj.id) return onSelect(null)
    onSelect(dj)
  }

  if (loading) return <div className="flex items-center justify-center py-10"><div className="liquid-glass rounded-full px-6 py-2"><p className="text-sm text-white/50">Loading DJs...</p></div></div>
  if (errorMsg) return <div className="liquid-glass rounded-full px-4 py-2 inline-block"><p className="text-xs text-red-300">{errorMsg}</p></div>

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-heading italic text-white text-2xl tracking-tight">Select DJ</h2>
        <p className="text-xs text-white/40 font-body mt-1">Choose one DJ & Music package for your event</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {djs.map((dj, i) => {
          const isActive = selectedId === dj.id
          const imageUrl = dj.image || 'https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg?w=360'
          const name = dj.name || dj.title || 'DJ Package'
          const desc = dj.description || dj.desc || dj.bio || 'No description available'
          const price = dj.pricePerHour ?? dj.price ?? 0
          const location = dj.city || dj.location || dj.area || dj.address || '—'

          return (
            <motion.button
              key={dj.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`liquid-glass rounded-[1.25rem] overflow-hidden text-left transition-all ${isActive ? 'ring-1 ring-white/30' : 'hover:ring-1 hover:ring-white/10'}`}
              onClick={() => pickDj(dj)}
            >
              <div className="relative h-36 overflow-hidden">
                <img className="w-full h-full object-cover" src={imageUrl} alt={name} />
                {isActive && <div className="absolute top-3 right-3 liquid-glass-strong rounded-full px-3 py-1 text-[10px] text-white font-medium">Selected</div>}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-heading italic text-white text-lg tracking-tight">{name}</h3>
                  <span className="text-sm text-white/70 font-body">₪{price || '—'}/hr</span>
                </div>
                <p className="text-xs text-white/50 font-body mb-2">{desc}</p>
                <p className="text-xs text-white/40 font-body">📍 {location}</p>
                {dj.email && <p className="text-xs text-white/40 font-body mt-1">✉ {dj.email}</p>}
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
