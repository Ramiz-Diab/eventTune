const EVENT_TYPES = ['Wedding', 'Birthday', 'Corporate', 'Anniversary', 'Graduation', 'Other']

export default function EventInfoStep({ form, update }) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-xs text-white/50 font-body mb-3">Event Type *</label>
        <div className="flex flex-wrap gap-2">
          {EVENT_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-body transition-all ${
                form.eventType === t ? 'liquid-glass-strong text-white' : 'liquid-glass text-white/60 hover:text-white'
              }`}
              onClick={() => update({ eventType: t })}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-white/50 font-body mb-2">Event Date *</label>
          <input
            type="date"
            value={form.eventDate}
            onChange={(e) => update({ eventDate: e.target.value })}
            className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body outline-none focus:border-white/20 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs text-white/50 font-body mb-2">Start Time *</label>
          <input
            type="time"
            value={form.startTime}
            onChange={(e) => update({ startTime: e.target.value })}
            className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body outline-none focus:border-white/20 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-white/50 font-body mb-2">Duration (hours) *</label>
          <input
            type="number"
            min="1"
            value={form.durationHours}
            onChange={(e) => update({ durationHours: e.target.value })}
            className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body outline-none focus:border-white/20 transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs text-white/50 font-body mb-2">Number of Guests *</label>
          <input
            type="number"
            min="1"
            value={form.numberOfGuests}
            onChange={(e) => update({ numberOfGuests: e.target.value })}
            className="w-full h-11 px-4 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body outline-none focus:border-white/20 transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-white/50 font-body mb-2">Additional Notes</label>
        <textarea
          rows="4"
          placeholder="Any special requests or information about your event..."
          value={form.notes}
          onChange={(e) => update({ notes: e.target.value })}
          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-white/30 outline-none focus:border-white/20 transition-colors resize-none"
        />
      </div>
    </div>
  )
}
