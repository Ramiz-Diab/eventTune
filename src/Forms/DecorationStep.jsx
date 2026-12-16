import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function DecorationStep({ selectedIds = [], onChange }) {
  const [decorations, setDecorations] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])

  useEffect(() => {
    async function fetchDecorations() {
      try {
        setLoading(true)
        const colRef = collection(db, 'Collection')
        const snapshot = await getDocs(colRef)
        const allDocs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setDecorations(allDocs.filter((doc) => doc.category === 'decoration'))
      } catch (err) { setErrorMsg(err.message || 'Failed to load decorations') }
      finally { setLoading(false) }
    }
    fetchDecorations()
  }, [])

  function togglePkg(pkg) {
    const nextIds = selectedSet.has(pkg.id) ? selectedIds.filter((id) => id !== pkg.id) : [...selectedIds, pkg.id]
    onChange(decorations.filter((d) => nextIds.includes(d.id)))
  }

  if (loading) return <div className="flex items-center justify-center py-10"><div className="liquid-glass rounded-full px-6 py-2"><p className="text-sm text-white/50">Loading decorations...</p></div></div>
  if (errorMsg) return <div className="liquid-glass rounded-full px-4 py-2 inline-block"><p className="text-xs text-red-300">{errorMsg}</p></div>

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-heading italic text-white text-2xl tracking-tight">Select Decoration</h2>
        <p className="text-xs text-white/40 font-body mt-1">Choose decoration packages for your event</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {decorations.map((pkg, i) => {
          const isActive = selectedSet.has(pkg.id)
          const imageUrl = pkg.image || pkg.photoURL || 'https://img.freepik.com/premium-vector/default-image-icon-vector-missing-picture-page-website-design-mobile-app-no-photo-available_87543-11093.jpg?w=360'

          return (
            <motion.button
              key={pkg.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`liquid-glass rounded-[1.25rem] overflow-hidden text-left transition-all ${isActive ? 'ring-1 ring-white/30' : 'hover:ring-1 hover:ring-white/10'}`}
              onClick={() => togglePkg(pkg)}
            >
              <div className="relative h-36 overflow-hidden">
                <img className="w-full h-full object-cover" src={imageUrl} alt={pkg.name || 'Decoration'} />
                {isActive && <div className="absolute top-3 right-3 liquid-glass-strong rounded-full px-3 py-1 text-[10px] text-white font-medium">Selected</div>}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-heading italic text-white text-lg tracking-tight">{pkg.name || 'Unnamed Package'}</h3>
                  <span className="text-sm text-white/70 font-body">₪{pkg.price || '?'}</span>
                </div>
                <p className="text-xs text-white/50 font-body">{pkg.description || pkg.desc || 'No description available'}</p>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
