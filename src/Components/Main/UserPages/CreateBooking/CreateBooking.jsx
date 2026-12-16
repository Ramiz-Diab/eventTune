import { useContext, useEffect, useMemo, useState } from 'react'
import { addDoc, collection, Timestamp } from 'firebase/firestore'
import { db } from '../../../../firebase/config'
import { AuthContext } from '../../../../context/Context'
import { Empty, Money, Note, Page } from '../../../shared/ui'
import Steps from './Steps'
import EventInfoStep from './EventInfoStep'
import DjSelectStep from '../../../../Forms/DjSelectStep'
import DecorationStep from '../../../../Forms/DecorationStep'
import VenueStep from '../../../../Forms/VenueStep'
import PackageCard from '../../../../Cards/PackageCard'
import PhotographerStep from '../../../../Forms/PhotographerStep'

export default function CreateBooking() {
  const { AuthUser } = useContext(AuthContext)
  const role = String(AuthUser?.role || '').toLowerCase()
  const isRegular = role === 'regular' || role === 'user'

  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [form, setForm] = useState({
    eventType: '', eventDate: '', startTime: '', durationHours: 4, numberOfGuests: 50, notes: '',
    djId: '', djName: '', djEmail: '', djPricePerHour: 0, djLocation: '',
    decorationIds: [], decorations: [], decorationsTotal: 0,
    photoId: '', photoName: '', photoEmail: '', photoPricePerHour: 0, photoLocation: '',
    venueId: '', venueName: '', venueLocation: '', venueCapacity: 0, venueAmenities: [], venuePricePerHour: 0,
  })

  useEffect(() => { window.scrollTo(0, 0) }, [step])

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const venueCost = useMemo(() => Number(form.venuePricePerHour || 0) * Number(form.durationHours || 0), [form.venuePricePerHour, form.durationHours])
  const djCost = useMemo(() => Number(form.djPricePerHour || 0) * Number(form.durationHours || 0), [form.djPricePerHour, form.durationHours])
  const decorCost = useMemo(() => Number(form.decorationsTotal || 0), [form.decorationsTotal])
  const photoCost = useMemo(() => Number(form.photoPricePerHour || 0) * Number(form.durationHours || 0), [form.photoPricePerHour, form.durationHours])
  const total = useMemo(() => venueCost + djCost + decorCost + photoCost, [venueCost, djCost, decorCost, photoCost])

  function next() {
    setError(''); setSuccess('')
    if (step === 1) { if (!form.eventType) return setError('اختار نوع المناسبة.'); if (!form.eventDate) return setError('اختار التاريخ.'); if (!form.startTime) return setError('اختار ساعة البداية.'); }
    if (step === 3) { if (!form.decorationIds.length) return setError('اختار ديكور واحد على الأقل.'); }
    if (step === 4) { if (!form.photoId) return setError('اختار مصوّر.'); }
    if (step === 5) { if (!form.venueId) return setError('اختار قاعة.'); }
    setStep((s) => Math.min(s + 1, 6))
  }

  function back() { setError(''); setSuccess(''); setStep((s) => Math.max(s - 1, 1)) }

  function editServices() { setStep(2) }

  function removeService(type, id) {
    setError(''); setSuccess('')
    if (type === 'dj') update({ djId: '', djName: '', djEmail: '', djPricePerHour: 0, djLocation: '' })
    if (type === 'photo') update({ photoId: '', photoName: '', photoEmail: '', photoPricePerHour: 0, photoLocation: '' })
    if (type === 'venue') update({ venueId: '', venueName: '', venueLocation: '', venueCapacity: 0, venueAmenities: [], venuePricePerHour: 0 })
    if (type === 'decor' && id) {
      const nextDecorations = form.decorations.filter((d) => d.id !== id)
      update({ decorations: nextDecorations, decorationIds: nextDecorations.map((d) => d.id), decorationsTotal: nextDecorations.reduce((sum, d) => sum + Number(d.price || 0), 0) })
    }
  }

  async function submitBooking() {
    try {
      setError(''); setSuccess('')
      if (!form.decorationIds.length) return setError('اختار ديكور واحد على الأقل.')
      if (!form.photoId) return setError('اختار مصوّر.')
      if (!form.venueId) return setError('اختار قاعة.')

      const dateTimeISO = `${form.eventDate}T${form.startTime}`
      const dateObj = new Date(dateTimeISO)
      if (Number.isNaN(dateObj.getTime())) return setError('التاريخ أو الساعة مش مزبوطين.')

      const bookingData = {
        eventType: form.eventType, eventDate: Timestamp.fromDate(dateObj), startTime: form.startTime,
        durationHours: Number(form.durationHours), numberOfGuests: Number(form.numberOfGuests), notes: form.notes,
        status: 'pending', userId: AuthUser?.email || 'unknown', userEmail: AuthUser?.email || '',
        djId: form.djId, djEmail: form.djEmail,
        dj: { id: form.djId, name: form.djName, email: form.djEmail, pricePerHour: Number(form.djPricePerHour || 0), location: form.djLocation },
        decorations: form.decorations.map((d) => ({ id: d.id, name: d.name || d.title || '', price: Number(d.price || 0), image: d.image || d.photoURL || '' })),
        decorationsTotal: Number(form.decorationsTotal || 0),
        photographyId: form.photoId, photographyEmail: form.photoEmail,
        photography: { id: form.photoId, name: form.photoName, email: form.photoEmail, pricePerHour: Number(form.photoPricePerHour || 0), location: form.photoLocation },
        venue: { id: form.venueId, name: form.venueName, location: form.venueLocation, capacity: Number(form.venueCapacity || 0), amenities: form.venueAmenities || [], pricePerHour: Number(form.venuePricePerHour || 0) },
        costs: { djCost, venueCost, decorCost, photoCost }, totalPrice: total,
      }

      await addDoc(collection(db, 'BOOKINGS'), bookingData)
      setSuccess('انبعت طلبك. بتلاقيه بصفحة حجوزاتي.')
    } catch (e) {
      console.error(e)
      setSuccess(''); setError('ما انبعت الطلب. جرّب كمان مرة.')
    }
  }

  if (!AuthUser) return <Page title="حجز جديد"><Empty>سجّل دخول بالأول.</Empty></Page>
  if (!isRegular) return <Page title="حجز جديد"><Empty>الحجز لحسابات الزباين بس.</Empty></Page>

  return (
    <Page title="حجز جديد" width="max-w-[980px]">
      <Steps current={step} />

      <div className="mt-7">
        {step === 1 && <EventInfoStep form={form} update={update} />}
        {step === 2 && (
          <DjSelectStep
            selectedId={form.djId}
            onSelect={(dj) => update({
              djId: dj?.id || '', djName: dj?.name || dj?.title || '', djEmail: dj?.email || '',
              djPricePerHour: dj?.pricePerHour || dj?.price || 0,
              djLocation: dj?.city || dj?.location || dj?.area || dj?.address || '',
            })}
          />
        )}
        {step === 3 && (
          <DecorationStep
            selectedIds={form.decorationIds}
            onChange={(selectedPkgs) => {
              const ids = selectedPkgs.map((p) => p.id)
              const sum = selectedPkgs.reduce((s, p) => s + Number(p.price || 0), 0)
              update({ decorationIds: ids, decorations: selectedPkgs, decorationsTotal: sum })
            }}
          />
        )}
        {step === 4 && (
          <PhotographerStep
            selectedId={form.photoId}
            onSelect={(p) => update({
              photoId: p?.id || '', photoName: p?.name || p?.title || '', photoEmail: p?.email || '',
              photoPricePerHour: p?.pricePerHour || p?.price || 0,
              photoLocation: p?.city || p?.location || p?.area || p?.address || '',
            })}
          />
        )}
        {step === 5 && (
          <VenueStep
            selectedId={form.venueId}
            onSelect={(v) => update({
              venueId: v?.id || '', venueName: v?.name || v?.title || '', venueLocation: v?.location || v?.city || '',
              venueCapacity: v?.capacity || 0, venueAmenities: v?.amenities || [],
              venuePricePerHour: v?.pricePerHour || v?.price || 0,
            })}
          />
        )}
        {step === 6 && (
          <PackageCard form={form} total={total} onRemove={removeService} onNotesChange={(notes) => update({ notes })} />
        )}
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-6 flex flex-wrap items-center gap-2 border-t border-line bg-white px-4 py-3 md:mx-0 md:px-0">
        <Note error={error} success={success} className="w-full" />
        {step > 1 && <button onClick={back} type="button" className="btn-line">رجوع</button>}
        {step === 2 && (
          <button type="button" className="btn-line" onClick={() => { update({ djId: '', djName: '', djEmail: '', djPricePerHour: 0, djLocation: '' }); setError(''); setSuccess(''); setStep((s) => Math.min(s + 1, 6)) }}>
            تخطّى
          </button>
        )}
        {step === 6 && <button onClick={editServices} type="button" className="btn-line">عدّل الخدمات</button>}

        <span className="ms-auto flex items-center gap-4">
          {step > 1 && step < 6 && total > 0 && <span className="hidden sm:inline"><span className="text-soft">المجموع </span><b className="text-xl"><Money value={total} /></b></span>}
          {step < 6
            ? <button onClick={next} type="button" className="btn-dark px-8">{step === 5 ? 'راجع الطلب' : 'كمّل'}</button>
            : <button onClick={submitBooking} type="button" className="btn-dark px-8">ابعت الطلب</button>}
        </span>
      </div>
    </Page>
  )
}
