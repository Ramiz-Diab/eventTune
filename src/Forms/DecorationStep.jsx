import { useEffect, useMemo, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { PickGrid } from '../Components/shared/ui'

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
      } catch (err) { console.error(err); setErrorMsg('ما قدرنا نجيب الخيارات. حدّث الصفحة وجرّب كمان مرة.') }
      finally { setLoading(false) }
    }
    fetchDecorations()
  }, [])

  function togglePkg(pkg) {
    const nextIds = selectedSet.has(pkg.id) ? selectedIds.filter((id) => id !== pkg.id) : [...selectedIds, pkg.id]
    onChange(decorations.filter((d) => nextIds.includes(d.id)))
  }

  return (
    <PickGrid
      title="اختار الديكور"
      sub="بتقدر تختار أكثر من واحد."
      empty="ما في ديكور متاح هلق."
      items={decorations}
      loading={loading}
      error={errorMsg}
      isSelected={(p) => selectedSet.has(p.id)}
      onPick={togglePkg}
      price={(p) => p.price ?? 0}
    />
  )
}
