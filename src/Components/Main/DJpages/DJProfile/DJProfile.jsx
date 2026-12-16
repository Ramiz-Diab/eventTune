import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../../../../context/Context'
import Pro_Header from './Pro_Header'
import Pro_Card from './Pro_Card'
import Pro_Stats from './Pro_Stats'
import Pro_Grid from './Pro_Grid'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../../../firebase/config'

export default function DJProfile() {
  const { AuthUser } = useContext(AuthContext)
  const [djDoc, setDjDoc] = useState(null)
  const [error, setError] = useState('')

  const role = String(AuthUser?.role || '').toLowerCase()
  if (role !== 'dj') return <Navigate to="/" replace />

  const djEmail = AuthUser.email

  useEffect(() => {
    async function loadDJ() {
      try {
        setError('')
        if (!djEmail) return
        const q = query(collection(db, 'Users'), where('email', '==', djEmail))
        const snap = await getDocs(q)
        const doc0 = snap.docs[0]
        if (doc0) setDjDoc({ id: doc0.id, ...doc0.data() })
        else setDjDoc(null)
      } catch (e) {
        setError(e.message || 'Failed to load DJ profile')
      }
    }
    loadDJ()
  }, [djEmail])

  const profile = useMemo(() => ({
    name: djDoc?.name || AuthUser?.name || 'DJ',
    email: djDoc?.email || AuthUser?.email || '-',
    phone: djDoc?.phone || '-',
    city: djDoc?.city || djDoc?.location || '-',
    bio: djDoc?.bio || 'Add a short bio about your style and experience.',
    genres: djDoc?.genres || ['Wedding', 'House', 'Pop'],
    pricePerHour: djDoc?.pricePerHour ?? 250,
    rating: djDoc?.rating ?? 4.8,
    completed: djDoc?.completedBookings ?? 12,
    photoURL: djDoc?.profileImage || djDoc?.photoURL || '',
  }), [djDoc, AuthUser])

  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <Pro_Header />
        {error && (
          <div className="liquid-glass rounded-full px-4 py-2 mb-6 inline-block">
            <p className="text-xs text-red-300 font-body">{error}</p>
          </div>
        )}
        <div className="space-y-6">
          <Pro_Card profile={profile} />
          <Pro_Stats profile={profile} />
          <Pro_Grid />
        </div>
      </div>
    </div>
  )
}
