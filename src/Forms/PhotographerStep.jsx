import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { PickGrid } from '../Components/shared/ui'

export default function PhotographerStep({ selectedId = '', onSelect }) {
  const [phgrs, setPhgrs] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    async function fetchPhotographer() {
      try {
        setLoading(true); setErrorMsg('')
        const colRef = collection(db, 'Collection')
        const snapshot = await getDocs(colRef)
        const allDocs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setPhgrs(allDocs.filter((doc) => doc.category === 'photography'))
      } catch (err) { console.error(err); setErrorMsg('ما قدرنا نجيب الخيارات. حدّث الصفحة وجرّب كمان مرة.') }
      finally { setLoading(false) }
    }
    fetchPhotographer()
  }, [])

  function pickPhgr(phgr) {
    if (selectedId === phgr.id) return onSelect(null)
    onSelect(phgr)
  }

  return (
    <PickGrid
      title="اختار المصوّر"
      sub="بتختار مصوّر واحد."
      empty="ما في مصوّرين متاحين هلق."
      items={phgrs}
      loading={loading}
      error={errorMsg}
      isSelected={(p) => selectedId === p.id}
      onPick={pickPhgr}
      price={(p) => p.pricePerHour || p.price || 0}
      hourly
    />
  )
}
