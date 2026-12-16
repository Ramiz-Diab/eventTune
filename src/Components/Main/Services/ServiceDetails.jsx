import { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { doc, getDoc, collection, addDoc } from 'firebase/firestore'
import { db } from '../../../firebase/config'
import { AuthContext } from '../../../context/Context'
import { Empty, Money, Note, Page, Photo, ProviderFeatures, Rows } from '../../shared/ui'
import { categoryLabel, cityLabel, providerImage } from '../../../labels'

export default function ServiceDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { AuthUser } = useContext(AuthContext)
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [date, setDate] = useState('')
  const [bookingLoading, setBookingLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true)
        const docRef = doc(db, 'Collection', id)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setService({ id: docSnap.id, ...docSnap.data() })
        } else {
          setError('ما لقينا هالخدمة.')
        }
      } catch (err) {
        console.error(err)
        setError('ما قدرنا نفتح الخدمة. جرّب كمان مرة.')
      } finally {
        setLoading(false)
      }
    }
    fetchService()
  }, [id])

  const handleBooking = async () => {
    setFormError('')
    if (!AuthUser?.email) { setFormError('سجّل دخول بالأول عشان تحجز.'); return }
    if (!date) { setFormError('اختار التاريخ.'); return }
    try {
      setBookingLoading(true)
      await addDoc(collection(db, 'BOOKINGS'), {
        userId: AuthUser.email,
        userEmail: AuthUser.email,
        serviceId: service.id,
        serviceName: service.name,
        serviceTitle: service.name,
        servicePrice: Number(service.price || 0),
        providerId: service.providerId || service.userId || null,
        category: service.category,
        date: date,
        status: 'pending',
        createdAt: new Date(),
      })
      setSent(true)
    } catch (err) {
      console.error(err)
      setFormError('ما انبعت الحجز. جرّب كمان مرة.')
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) return <Page><p role="status" className="py-20 text-center text-soft">لحظة...</p></Page>

  if (error) {
    return <Page><Empty action={<button type="button" onClick={() => navigate(-1)} className="btn-line">رجوع</button>}>{error}</Empty></Page>
  }

  return (
    <Page width="max-w-[980px]">
      <button type="button" onClick={() => navigate(-1)} className="btn-line mb-5">رجوع</button>
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        <div>
          <Photo src={providerImage(service)} alt={service.name} className="h-64 w-full rounded-[20px] md:h-96" />
          <h1 className="mt-5 text-3xl"><bdi>{service.name}</bdi></h1>
          <ProviderFeatures item={service} max={8} />
          <p className="my-4"><bdi>{service.description || service.bio || 'ما في وصف لهالخدمة.'}</bdi></p>
          <Rows items={[
            { label: 'النوع', value: categoryLabel(service.category) },
            { label: 'المنطقة', value: cityLabel(service.city || service.location) },
            { label: 'التقييم', value: typeof service.rating === 'number' && `★ ${service.rating.toFixed(1)}` },
            { label: 'السعة', value: service.capacity > 0 && `لحد ${service.capacity} معزوم` },
            { label: 'سنين الخبرة', value: service.experienceYears },
          ]} />
        </div>
        <div className="card p-5 md:sticky md:top-24">
          {typeof service.price === 'number' && <p className="mb-4 text-[31px] font-bold"><Money value={service.price} /></p>}
          <label className="label" htmlFor="service-date">تاريخ المناسبة</label>
          <input id="service-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field" />
          <Note error={formError} success={sent && 'انبعت الحجز.'} className="mt-3" />
          <button type="button" onClick={handleBooking} disabled={bookingLoading || sent} className="btn-dark mt-4 w-full">
            {bookingLoading ? 'عم ينبعت...' : 'احجز'}
          </button>
        </div>
      </div>
    </Page>
  )
}
