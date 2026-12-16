import { Money, Rows, Status } from '../../../shared/ui'
import { cityLabel, dateLabel, eventLabel } from '../../../../labels'
import BookingReq from './BookingReq'

export default function ViewPackage({ b, setStatus }) {
  const decorations = Array.isArray(b.decorations) ? b.decorations : b.decoration?.name ? [b.decoration] : []
  const hours = Number(b.durationHours || 0)
  const location = b.venue?.location || b.location

  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl">{eventLabel(b.eventType)}</h2>
          <p className="break-words text-soft"><bdi>{b.userName || b.userEmail || 'زبون'}</bdi></p>
        </div>
        <Status status={b.status} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
        {[
          ['التاريخ', dateLabel(b.eventDate)],
          ['البداية', b.startTime && <bdi dir="ltr">{b.startTime}</bdi>],
          ['المعازيم', b.numberOfGuests],
          ['المجموع', <Money key="t" value={b.totalPrice} />],
        ].map(([label, value]) => (
          <div key={label}><dt className="text-[15px] text-soft">{label}</dt><dd className="font-semibold">{value || 'مش محدّد'}</dd></div>
        ))}
      </dl>

      <details className="mt-3">
        <summary className="min-h-[44px] w-fit cursor-pointer py-2 font-medium underline underline-offset-4">تفاصيل الطلب</summary>
        <Rows items={[
          { label: 'الـ DJ', value: <bdi>{b.dj?.name || b.djEmail || b.djId}</bdi> },
          { label: 'القاعة', value: b.venue?.name && <><bdi>{b.venue.name}</bdi>، <Money value={b.venue.pricePerHour} /> للساعة × {hours}</> },
          { label: 'المنطقة', value: cityLabel(location) },
          { label: 'المدة', value: hours > 0 && `${hours} ساعات` },
          ...decorations.map((d) => ({ label: 'ديكور', value: <><bdi>{d.name || d.title}</bdi>، <Money value={d.price} /></> })),
          { label: 'ملاحظات الزبون', value: b.notes },
        ]} />
      </details>

      <div className="mt-3"><BookingReq bookingId={b.id} status={b.status} onSetStatus={setStatus} /></div>
    </article>
  )
}
