import { Note } from '../Components/shared/ui'

const ROLES = [
  { value: 'user', label: 'زبون', desc: 'بدي أحجز لمناسبتي' },
  { value: 'dj', label: 'مزوّد خدمة', desc: 'بدي أستقبل حجوزات' },
]

// حقول الدخول والتسجيل، مشتركة بين صفحة الدخول ونافذة الدخول
export default function AuthFields({ mode, setMode, role, setRole, name, setName, phone, setPhone, email, setEmail, password, setPassword, error, setError, onSubmit }) {
  const isNew = mode === 'register'
  const field = (id, label, value, set, props) => (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => set(e.target.value)} className="field" {...props} />
    </div>
  )

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {isNew && (
        <div role="group" aria-label="نوع الحساب" className="grid grid-cols-2 gap-2">
          {ROLES.map((r) => (
            <button key={r.value} type="button" aria-pressed={role === r.value} onClick={() => setRole(r.value)} className="choice py-3 text-start">
              <span className="block font-semibold">{r.label}</span>
              <span className="block text-[15px] font-normal opacity-80">{r.desc}</span>
            </button>
          ))}
        </div>
      )}
      {isNew && field('auth-name', 'الاسم', name, setName, { type: 'text', autoComplete: 'name' })}
      {isNew && field('auth-phone', 'التلفون', phone, setPhone, { type: 'tel', dir: 'ltr', autoComplete: 'tel' })}
      {field('auth-email', 'الإيميل', email, setEmail, { type: 'email', dir: 'ltr', autoComplete: 'email' })}
      {field('auth-password', 'كلمة السر', password, setPassword, { type: 'password', dir: 'ltr', autoComplete: isNew ? 'new-password' : 'current-password' })}
      <Note error={error} />
      <button type="submit" className="btn-dark w-full">{isNew ? 'افتح حساب' : 'دخول'}</button>
      <button type="button" onClick={() => { setMode(isNew ? 'login' : 'register'); setError('') }} className="min-h-[44px] w-full font-medium underline underline-offset-4">
        {isNew ? 'عندي حساب، بدي أدخل' : 'ما عندي حساب، بدي أفتح واحد'}
      </button>
    </form>
  )
}
