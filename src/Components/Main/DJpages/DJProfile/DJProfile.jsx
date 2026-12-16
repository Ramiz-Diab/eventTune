import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../../../../context/Context'
import { Note, Page } from '../../../shared/ui'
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
        console.error(e)
        setError('ما قدرنا نفتح ملفك. حدّث الصفحة وجرّب كمان مرة.')
      }
    }
    loadDJ()
  }, [djEmail])

  const profile = useMemo(() => ({
    name: djDoc?.name || AuthUser?.name || 'DJ',
    email: djDoc?.email || AuthUser?.email || '-',
    phone: djDoc?.phone || '-',
    city: djDoc?.city || djDoc?.location || '-',
    bio: djDoc?.bio || 'اكتب نبذة قصيرة عن ستايلك وخبرتك.',
    genres: djDoc?.genres || djDoc?.tags || [],
    pricePerHour: djDoc?.pricePerHour ?? 250,
    rating: djDoc?.rating ?? 4.8,
    completed: djDoc?.completedBookings ?? 12,
    photoURL: djDoc?.profileImage || djDoc?.photoURL || '',
    portfolio: djDoc?.portfolio || [],
  }), [djDoc, AuthUser])

  return (
    <Page width="max-w-[980px]">
      <Pro_Header />
      <Note error={error} className="mb-5" />
      <div className="space-y-5">
        <Pro_Card profile={profile} />
        <Pro_Stats profile={profile} />
        <Pro_Grid portfolio={profile.portfolio} />
      </div>
    </Page>
  )
}
