import { Choices } from '../../../shared/ui'
import { EVENT_TYPES } from '../../../../labels'

const types = Object.entries(EVENT_TYPES).map(([key, label]) => ({ key, label }))

// تفاصيل المناسبة: نفس الحقول بالحجز الكامل وبحجز خدمة وحدة
export default function EventInfoStep({ form, update }) {
  const field = (id, label, key, props) => (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} value={form[key] ?? ''} onChange={(e) => update({ [key]: e.target.value })} className="field" {...props} />
    </div>
  )

  return (
    <div className="space-y-5">
      <div>
        <p className="label">نوع المناسبة</p>
        <Choices label="نوع المناسبة" items={types} value={form.eventType} onChange={(eventType) => update({ eventType })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {field('event-date', 'التاريخ', 'eventDate', { type: 'date' })}
        {field('event-time', 'ساعة البداية', 'startTime', { type: 'time' })}
        {field('event-hours', 'كم ساعة؟', 'durationHours', { type: 'number', min: 1, inputMode: 'numeric' })}
        {field('event-guests', 'كم معزوم؟', 'numberOfGuests', { type: 'number', min: 1, inputMode: 'numeric' })}
      </div>
      <div>
        <label className="label" htmlFor="event-notes">ملاحظات (مش ضروري)</label>
        <textarea id="event-notes" rows="3" value={form.notes || ''} onChange={(e) => update({ notes: e.target.value })} className="field" />
      </div>
    </div>
  )
}
