import { useContext, useState } from 'react'
import { addDoc, collection, Timestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { AuthContext } from '../context/Context'
import Modal from './Modal'
import { Money, Note, Photo, ProviderFeatures, Rows } from '../Components/shared/ui'
import { cityLabel, dateLabel, providerImage } from '../labels'

export default function MusicModal({ item, itemId, onClose }) {
  const safeItem = item ?? {}
  const serviceId = itemId || safeItem.id || ''
  const { AuthUser } = useContext(AuthContext)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const title = safeItem.title || safeItem.name || 'Music Service'

  const toJsDate = (val) => {
    if (!val) return null
    if (typeof val?.toDate === 'function') return val.toDate()
    if (typeof val === 'object' && typeof val.seconds === 'number') return new Date(val.seconds * 1000)
    const d = new Date(val)
    return Number.isNaN(d.getTime()) ? null : d
  }

  const dateObj = toJsDate(safeItem.eventDate || safeItem.date || safeItem.startDate)
  const location = safeItem.location || safeItem.city || safeItem.address || safeItem.area || '—'
  const price = safeItem.price ?? safeItem.totalPrice ?? safeItem.pricePerHour ?? safeItem.packagePrice ?? 0
  const rating = Number(safeItem.rating ?? safeItem.stars ?? 4.8).toFixed(1)

  async function submitMusicBooking() {
    try {
      setError('')
      setSuccess('')
      if (!AuthUser?.email) { setError('سجّل دخول بالأول عشان تحجز.'); return }
      if (!serviceId) { setError('في مشكلة بهالخدمة. جرّب خدمة ثانية.'); return }

      const eventDate = dateObj ? Timestamp.fromDate(dateObj) : null
      setLoading(true)

      const bookingData = {
        createdAt: Timestamp.now(),
        status: 'pending',
        userEmail: AuthUser.email,
        userId: AuthUser.email,
        serviceType: 'music',
        serviceId: serviceId,
        serviceTitle: title,
        serviceCategory: safeItem.category || 'music',
        serviceEmail: safeItem.email || '',
        servicePhone: safeItem.phone || '',
        serviceLocation: location,
        servicePrice: Number(price || 0),
        eventDate: eventDate,
        startTime: safeItem.startTime || '',
        serviceSnapshot: {
          id: serviceId,
          title: title,
          image: safeItem.image || safeItem.photoURL || safeItem.cover || '',
          price: Number(price || 0),
          location: location,
          rating: Number(rating || 0),
        },
      }

      await addDoc(collection(db, 'BOOKINGS'), bookingData)
      setSuccess('انبعت الحجز. بتلاقيه بصفحة حجوزاتي.')
    } catch (e) {
      console.error(e)
      setError('ما انبعت الحجز. جرّب كمان مرة.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <Photo src={providerImage(safeItem)} className="h-56 w-full rounded-2xl" />
      <div className="my-4"><ProviderFeatures item={safeItem} max={6} /></div>
      <Rows items={[
        { label: 'التاريخ', value: dateLabel(dateObj) },
        { label: 'المنطقة', value: location !== '—' && cityLabel(location) },
        { label: 'التقييم', value: (safeItem.rating ?? safeItem.stars) && `★ ${rating}` },
        { label: 'الإيميل', value: safeItem.email && <bdi>{safeItem.email}</bdi> },
        { label: 'التلفون', value: safeItem.phone && <bdi dir="ltr">{safeItem.phone}</bdi> },
      ]} />
      <Note error={error} success={success} className="mt-4" />
      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-[28px] font-bold"><Money value={price} /></span>
        <button type="button" onClick={submitMusicBooking} disabled={loading || Boolean(success)} className="btn-dark px-8">
          {loading ? 'عم ينبعت...' : 'احجز'}
        </button>
      </div>
    </Modal>
  )
}
