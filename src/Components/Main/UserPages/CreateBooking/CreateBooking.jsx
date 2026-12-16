import { useContext, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { addDoc, collection, Timestamp } from 'firebase/firestore'
import { db } from '../../../../firebase/config'
import { AuthContext } from '../../../../context/Context'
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

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const venueCost = useMemo(() => Number(form.venuePricePerHour || 0) * Number(form.durationHours || 0), [form.venuePricePerHour, form.durationHours])
  const djCost = useMemo(() => Number(form.djPricePerHour || 0) * Number(form.durationHours || 0), [form.djPricePerHour, form.durationHours])
  const decorCost = useMemo(() => Number(form.decorationsTotal || 0), [form.decorationsTotal])
  const photoCost = useMemo(() => Number(form.photoPricePerHour || 0) * Number(form.durationHours || 0), [form.photoPricePerHour, form.durationHours])
  const total = useMemo(() => venueCost + djCost + decorCost + photoCost, [venueCost, djCost, decorCost, photoCost])

  function next() {
    setError(''); setSuccess('')
    if (step === 1) { if (!form.eventType) return setError('Choose event type.'); if (!form.eventDate) return setError('Choose event date.'); if (!form.startTime) return setError('Choose start time.'); }
    if (step === 3) { if (!form.decorationIds.length) return setError('Choose at least 1 decoration.'); }
    if (step === 4) { if (!form.photoId) return setError('Choose a photographer.'); }
    if (step === 5) { if (!form.venueId) return setError('Choose a venue.'); }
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
      if (!form.decorationIds.length) return setError('Choose at least 1 decoration.')
      if (!form.photoId) return setError('Choose a photographer.')
      if (!form.venueId) return setError('Choose a venue.')

      const dateTimeISO = `${form.eventDate}T${form.startTime}`
      const dateObj = new Date(dateTimeISO)
      if (Number.isNaN(dateObj.getTime())) return setError('Invalid date/time.')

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

      const docRef = await addDoc(collection(db, 'BOOKINGS'), bookingData)
      setSuccess(`Booking sent! ID: ${docRef.id}`)
    } catch (e) {
      setSuccess(''); setError(e.message || 'Failed to create booking')
    }
  }

  if (!AuthUser) return (
    <div className="min-h-screen bg-black pt-28 flex items-center justify-center px-8">
      <div className="liquid-glass rounded-[1.25rem] p-8 text-center max-w-md">
        <h1 className="font-heading italic text-white text-3xl tracking-tight mb-2">Create Event Booking</h1>
        <p className="text-sm text-white/50 font-body">Please login first.</p>
      </div>
    </div>
  )

  if (!isRegular) return (
    <div className="min-h-screen bg-black pt-28 flex items-center justify-center px-8">
      <div className="liquid-glass rounded-[1.25rem] p-8 text-center max-w-md">
        <h1 className="font-heading italic text-white text-3xl tracking-tight mb-2">Create Event Booking</h1>
        <p className="text-sm text-white/50 font-body">Only regular users can create bookings. Your role: <b>{role || 'missing'}</b></p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="mb-2">
          <p className="text-xs font-body text-white/40 tracking-widest uppercase mb-2">// Mission Planner</p>
          <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">Create Event Booking</h1>
          <p className="mt-1 text-sm text-white/50 font-body font-light">Build your custom event package step by step</p>
        </div>

        <div className="mt-8 liquid-glass rounded-full px-6 py-3">
          <Steps current={step} />
        </div>

        <motion.div
          key={step}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 liquid-glass rounded-[1.25rem] p-6"
        >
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
        </motion.div>

        {error && (
          <div className="mt-4 liquid-glass rounded-full px-4 py-2 inline-block">
            <p className="text-xs text-red-300 font-body">{error}</p>
          </div>
        )}
        {success && (
          <div className="mt-4 liquid-glass rounded-full px-4 py-2 inline-block">
            <p className="text-xs text-green-300 font-body">{success}</p>
          </div>
        )}

        <div className="flex items-center gap-3 mt-6">
          <button onClick={back} type="button" disabled={step === 1}
            className="liquid-glass rounded-full px-5 py-2.5 text-sm text-white/60 font-body disabled:opacity-30 hover:text-white transition-colors">
            Back
          </button>

          {step === 2 && (
            <button type="button" onClick={() => { update({ djId: '', djName: '', djEmail: '', djPricePerHour: 0, djLocation: '' }); setError(''); setSuccess(''); setStep((s) => Math.min(s + 1, 6)); }}
              className="liquid-glass rounded-full px-5 py-2.5 text-sm text-white/60 font-body hover:text-white transition-colors">
              Skip
            </button>
          )}

          {step < 6 ? (
            <button onClick={next} type="button" className="liquid-glass-strong rounded-full px-6 py-2.5 text-sm font-medium text-white ml-auto">
              {step === 5 ? 'Review Package →' : 'Next →'}
            </button>
          ) : (
            <>
              <button onClick={editServices} type="button" className="liquid-glass rounded-full px-5 py-2.5 text-sm text-white/60 font-body hover:text-white transition-colors ml-auto">
                Edit Services
              </button>
              <button onClick={submitBooking} type="button" className="liquid-glass-strong rounded-full px-6 py-2.5 text-sm font-medium text-white">
                Send Booking →
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
