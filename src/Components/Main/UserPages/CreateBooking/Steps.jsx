const steps = ['المناسبة', 'الـ DJ', 'الديكور', 'المصوّر', 'القاعة']

export default function Steps({ current = 1 }) {
  return (
    <div>
      <p className="mb-2 text-soft md:hidden">
        {current > steps.length ? 'مراجعة الطلب' : `خطوة ${current} من ${steps.length}: ${steps[current - 1]}`}
      </p>
      <ol className="flex gap-2">
        {steps.map((label, i) => {
          const n = i + 1
          const reached = n <= current
          return (
            <li key={label} aria-current={n === current ? 'step' : undefined} className="flex-1">
              <span className={`block h-1.5 rounded-full ${reached ? 'bg-ink' : 'bg-line'}`} />
              <span className={`mt-2 hidden md:block ${n === current ? 'font-semibold' : 'text-soft'}`}>{label}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
