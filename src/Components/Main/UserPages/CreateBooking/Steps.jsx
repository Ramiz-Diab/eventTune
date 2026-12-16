const steps = [
  { n: 1, label: 'Event Info' },
  { n: 2, label: 'Music & DJ' },
  { n: 3, label: 'Decoration' },
  { n: 4, label: 'Photography' },
  { n: 5, label: 'Venue' },
]

export default function Steps({ current = 1 }) {
  return (
    <div className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-2">
      {steps.map((s, idx) => {
        const active = s.n === current
        const done = s.n < current

        return (
          <div key={s.n} className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium font-body transition-all ${
                active ? 'liquid-glass-strong text-white' :
                done ? 'bg-white/15 text-white' :
                'bg-white/5 text-white/30'
              }`}>
                {done ? '✓' : s.n}
              </div>
              <span className={`text-xs font-body whitespace-nowrap transition-colors ${
                active ? 'text-white' : 'text-white/40'
              }`}>
                {s.label}
              </span>
            </div>
            {idx !== steps.length - 1 && (
              <div className={`w-6 md:w-10 h-px transition-colors ${done ? 'bg-white/20' : 'bg-white/5'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
