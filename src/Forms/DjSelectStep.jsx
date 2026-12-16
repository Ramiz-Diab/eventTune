import { useEffect, useState } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'
import { PickGrid } from '../Components/shared/ui'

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
      } catch (err) { console.error(err); setErrorMsg('ما قدرنا نجيب الخيارات. حدّث الصفحة وجرّب كمان مرة.') }
      finally { setLoading(false) }
    }
    fetchDjs()
  }, [])

  function pickDj(dj) {
    if (selectedId === dj.id) return onSelect(null)
    onSelect(dj)
  }

  return (
    <PickGrid
      title="اختار الـ DJ"
      sub="بتقدر تختار واحد، أو تتخطّى هالخطوة."
      empty="ما في DJ متاح هلق. فيك تتخطّى الخطوة."
      items={djs}
      loading={loading}
      error={errorMsg}
      isSelected={(p) => selectedId === p.id}
      onPick={pickDj}
      price={(p) => p.pricePerHour ?? p.price ?? 0}
      hourly
    />
  )
}
