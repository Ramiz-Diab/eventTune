import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { PickGrid } from '../Components/shared/ui'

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
      } catch (err) { console.error(err); setErrorMsg('ما قدرنا نجيب الخيارات. حدّث الصفحة وجرّب كمان مرة.') }
      finally { setLoading(false) }
    }
    fetchVenues()
  }, [])

  function pickVenue(v) {
    if (selectedId === v.id) return onSelect(null)
    onSelect(v)
  }

  return (
    <PickGrid
      title="اختار القاعة"
      sub="بتختار قاعة وحدة."
      empty="ما في قاعات متاحة هلق."
      items={venues}
      loading={loading}
      error={errorMsg}
      isSelected={(p) => selectedId === p.id}
      onPick={pickVenue}
      price={(p) => p.pricePerHour || p.price || 0}
      hourly
    />
  )
}
