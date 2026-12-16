import { Money, Rows } from '../Components/shared/ui'
import { cityLabel, dateLabel, eventLabel } from '../labels'

export default function PackageCard({ form, total, onRemove, onNotesChange }) {
  const hours = Number(form.durationHours || 0)
  const hourly = (type, label, id, name, rate, city) => id && { type, label, name, city, rate: Number(rate || 0), cost: Number(rate || 0) * hours }

  const services = [
    hourly('venue', 'القاعة', form.venueId, form.venueName, form.venuePricePerHour, form.venueLocation),
    hourly('dj', 'الـ DJ', form.djId, form.djName, form.djPricePerHour, form.djLocation),
    hourly('photo', 'المصوّر', form.photoId, form.photoName, form.photoPricePerHour, form.photoLocation),
    ...(form.decorations || []).map((d) => ({ type: 'decor', label: 'الديكور', id: d.id, name: d.name || d.title, city: d.city, cost: Number(d.price || 0) })),
  ].filter(Boolean)

  return (
    <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
      <div>
        <h2 className="text-2xl">راجع طلبك</h2>
        <ul className="mt-3 border-t border-line">
          {services.map((s) => (
            <li key={s.type + (s.id || '')} className="flex items-center gap-4 border-b border-line py-4">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] text-soft">{s.label}</p>
                <h3 className="text-lg"><bdi>{s.name}</bdi></h3>
                <p className="text-[15px] text-soft">
                  {cityLabel(s.city)}{s.city && s.rate ? '، ' : ''}{s.rate ? <><Money value={s.rate} /> للساعة × {hours}</> : null}
                </p>
              </div>
              <div className="text-end">
                <p className="text-lg font-semibold"><Money value={s.cost} /></p>
                <button type="button" onClick={() => onRemove(s.type, s.id)} className="-me-2 min-h-[44px] px-2 text-soft underline underline-offset-4 hover:text-ink">شيل</button>
              </div>
            </li>
          ))}
        </ul>
        <label className="label mt-5" htmlFor="package-notes">ملاحظات (مش ضروري)</label>
        <textarea id="package-notes" className="field" rows="3" value={form.notes} onChange={(e) => onNotesChange(e.target.value)} />
      </div>

      <aside className="card p-5 md:sticky md:top-24">
        <h3 className="mb-3 text-xl">{eventLabel(form.eventType)}</h3>
        <Rows items={[
          { label: 'التاريخ', value: dateLabel(form.eventDate) },
          { label: 'البداية', value: <bdi dir="ltr">{form.startTime}</bdi> },
          { label: 'المدة', value: `${hours} ساعات` },
          { label: 'المعازيم', value: form.numberOfGuests },
        ]} />
        <p className="mt-4 text-soft">المجموع</p>
        <p className="text-[31px] font-bold"><Money value={total} /></p>
        <p className="text-[15px] text-soft">السعر النهائي بعد موافقة المزوّدين.</p>
      </aside>
    </div>
  )
}
