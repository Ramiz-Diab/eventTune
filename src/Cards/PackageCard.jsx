import { useMemo } from 'react'

export default function PackageCard({ form, total, onRemove, onNotesChange }) {
  const venueCost = useMemo(() => Number(form.venuePricePerHour || 0) * Number(form.durationHours || 0), [form.venuePricePerHour, form.durationHours])
  const djCost = useMemo(() => Number(form.djPricePerHour || 0) * Number(form.durationHours || 0), [form.djPricePerHour, form.durationHours])
  const photoCost = useMemo(() => Number(form.photoPricePerHour || 0) * Number(form.durationHours || 0), [form.photoPricePerHour, form.durationHours])

  const services = [
    { type: 'venue', icon: '🏢', name: form.venueName || 'Venue', details: `₪${form.venuePricePerHour || 0}/hr × ${form.durationHours}h = ₪${venueCost}`, sub: form.venueLocation, extra: null },
    { type: 'dj', icon: '🎵', name: form.djName || 'DJ', details: `₪${form.djPricePerHour || 0}/hr × ${form.durationHours}h = ₪${djCost}`, sub: form.djLocation, extra: form.djEmail },
    { type: 'photo', icon: '📸', name: form.photoName || 'Photographer', details: `₪${form.photoPricePerHour || 0}/hr × ${form.durationHours}h = ₪${photoCost}`, sub: form.photoLocation, extra: form.photoEmail },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading italic text-white text-2xl tracking-tight">Your Event Package</h2>
        <p className="text-xs text-white/40 font-body mt-0.5">Review and finalize your selections</p>
      </div>

      <div className="liquid-glass rounded-[1rem] p-5">
        <h3 className="font-heading italic text-white text-lg mb-4">Event Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs text-white/60 font-body">
          <div><span className="text-white/30">Type:</span> {form.eventType || '-'}</div>
          <div><span className="text-white/30">Guests:</span> {form.numberOfGuests} people</div>
          <div><span className="text-white/30">Date:</span> {form.eventDate || '-'}</div>
          <div><span className="text-white/30">Time:</span> {form.startTime || '-'}</div>
          <div><span className="text-white/30">Duration:</span> {form.durationHours} hours</div>
        </div>
      </div>

      <div>
        <h3 className="font-heading italic text-white text-lg mb-3">Selected Services</h3>
        <div className="space-y-3">
          {services.map((svc) => (
            <div key={svc.type} className="liquid-glass rounded-full px-5 py-3 flex items-center gap-4">
              <span className="text-lg">{svc.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-body">{svc.name}</p>
                <p className="text-[11px] text-white/50 font-body">{svc.details}</p>
                {svc.sub && <p className="text-[11px] text-white/40 font-body">{svc.sub}</p>}
                {svc.extra && <p className="text-[11px] text-white/40 font-body">{svc.extra}</p>}
              </div>
              <button type="button" onClick={() => onRemove(svc.type)} className="text-white/30 hover:text-white/60 transition-colors text-sm" aria-label={`Remove ${svc.name}`}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {(form.decorations || []).length > 0 && (
        <div>
          <h3 className="font-heading italic text-white text-lg mb-3">Decorations</h3>
          <div className="space-y-2">
            {form.decorations.map((d) => (
              <div key={d.id} className="liquid-glass rounded-full px-5 py-2.5 flex items-center gap-3">
                <span className="text-sm">✨</span>
                <span className="flex-1 text-sm text-white/70 font-body">{d.name || d.title || 'Decoration'}</span>
                <span className="text-xs text-white/50 font-body">₪{Number(d.price || 0)}</span>
                <button type="button" onClick={() => onRemove('decor', d.id)} className="text-white/30 hover:text-white/60 text-xs">✕</button>
              </div>
            ))}
          </div>
          <div className="mt-2 liquid-glass rounded-full px-5 py-2.5 flex items-center justify-between">
            <span className="text-xs text-white/40 font-body">Decorations Total</span>
            <span className="text-sm text-white font-body font-medium">₪{Number(form.decorationsTotal || 0)}</span>
          </div>
        </div>
      )}

      <div>
        <h3 className="font-heading italic text-white text-lg mb-2">Additional Notes</h3>
        <textarea
          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors resize-none"
          rows="3"
          value={form.notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Any special requests or information..."
        />
      </div>

      <div className="liquid-glass-strong rounded-[1rem] p-5 flex items-center justify-between">
        <div>
          <p className="font-heading italic text-white text-lg tracking-tight">Total Package Cost</p>
          <p className="text-xs text-white/40 font-body mt-0.5">Final price subject to service provider confirmation</p>
        </div>
        <p className="font-heading italic text-white text-3xl tracking-tight">₪{Number(total || 0)}</p>
      </div>
    </div>
  )
}
