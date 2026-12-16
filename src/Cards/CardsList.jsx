import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { Money, Note, Status } from '../Components/shared/ui'
import { cityLabel, dateLabel, eventLabel } from '../labels'

export default function CardsList() {
  const [cards, setCards] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setError('')
        const colRef = collection(db, 'BOOKINGS')
        const snapshot = await getDocs(colRef)
        const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
        setCards(data)
      } catch (err) {
        console.error(err)
        setError('ما قدرنا نجيب الحجوزات. حدّث الصفحة وجرّب كمان مرة.')
      }
    }
    fetchBookings()
  }, [])

  return (
    <div>
      <Note error={error} className="mb-5" />
      <p className="mb-4 text-soft">عدد الحجوزات: <b className="text-ink">{cards.length}</b></p>
      <div className="border-t border-line">
        {cards.map((b) => (
          <article key={b.id} className="flex items-center justify-between gap-4 border-b border-line py-4">
            <div className="min-w-0">
              <h2 className="text-lg">{eventLabel(b.eventType)}</h2>
              <p className="text-[15px] text-soft">{[dateLabel(b.eventDate), cityLabel(b.location), b.numberOfPeople && `${b.numberOfPeople} معزوم`].filter(Boolean).join('، ')}</p>
              <p className="truncate text-[15px] text-soft"><bdi>{b.userId || 'بدون مستخدم'}</bdi></p>
            </div>
            <div className="shrink-0 text-end"><Status status={b.status} /><p className="mt-1.5 font-semibold"><Money value={b.totalPrice} /></p></div>
          </article>
        ))}
      </div>
    </div>
  )
}
