import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/Context'
import Modal from './Modal'
import { Money, Note, Photo, ProviderFeatures, Rows } from '../Components/shared/ui'
import { categoryLabel, cityLabel, providerImage, providerName } from '../labels'

export default function ServiceModalPackage({ item, onClose }) {
  const navigate = useNavigate()
  const { AuthUser } = useContext(AuthContext)
  const [error, setError] = useState('')
  const price = item.price ?? item.totalPrice ?? item.pricePerHour ?? item.pricePerPerson ?? 0
  const rating = Number(item.rating ?? item.stars ?? 0)
  const isAvailable = Boolean(item.isAvailable)

  function book() {
    if (!AuthUser) return setError('سجّل دخول بالأول عشان تحجز.')
    onClose()
    navigate(`/package/${item.id}`)
  }

  return (
    <Modal title={providerName(item)} onClose={onClose}>
      <Photo src={providerImage(item)} className="h-56 w-full rounded-2xl" />
      {(item.description || item.bio) && <p className="mt-4"><bdi>{item.description || item.bio}</bdi></p>}
      <div className="mb-4 mt-1"><ProviderFeatures item={item} max={6} /></div>
      <Rows items={[
        { label: 'النوع', value: categoryLabel(item.category) },
        { label: 'المنطقة', value: cityLabel(item.location || item.city || item.address) },
        { label: 'التقييم', value: rating > 0 && `★ ${rating.toFixed(1)}` },
        { label: 'السعة', value: (item.capacity ?? item.maxGuests) > 0 && `لحد ${item.capacity ?? item.maxGuests} معزوم` },
        { label: 'مناسبات سابقة', value: item.eventsCompleted ?? item.eventsCount },
        { label: 'سنين الخبرة', value: item.experienceYears ?? item.yearsExperience },
        { label: 'الإيميل', value: item.email && <bdi>{item.email}</bdi> },
        { label: 'التلفون', value: item.phone && <bdi dir="ltr">{item.phone}</bdi> },
      ]} />
      <Note error={error} className="mt-4" />
      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-[28px] font-bold"><Money value={price} /></span>
        <button type="button" disabled={!isAvailable} className="btn-dark px-8" onClick={book}>
          {isAvailable ? 'احجز' : 'مش متاح'}
        </button>
      </div>
    </Modal>
  )
}
