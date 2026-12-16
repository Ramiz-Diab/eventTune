import { useState } from 'react'
import { cityLabel, featureLabel, money, providerImage, providerName } from '../../labels'

export function Page({ title, sub, action, width = 'max-w-[1180px]', children }) {
  return (
    <div className={`mx-auto w-full ${width} px-4 pb-20 pt-6 md:px-5 md:pt-9`}>
      {title && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[26px] md:text-4xl">{title}</h1>
            {sub && <p className="mt-1 text-soft">{sub}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

// صور Unsplash بدون مقاس بتنزل بحجمها الأصلي (عدة ميجابايت)
const sized = (src) => (/^https:\/\/images\.unsplash\.com\/[^?]+$/.test(src) ? `${src}?w=900&q=75&auto=format` : src)

export function Photo({ src, alt = '', className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return <img src={sized(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`block bg-wash object-cover ${className}`} />
  }
  return (
    <div className={`flex items-center justify-center bg-wash text-[15px] text-soft ${className}`}>بدون صورة</div>
  )
}

const STATUS = {
  accepted: ['وافق', 'bg-ok-bg text-ok'],
  rejected: ['مرفوض', 'bg-no-bg text-no'],
  pending: ['بانتظار الرد', 'bg-wait-bg text-wait'],
}
export function Status({ status }) {
  const [text, cls] = STATUS[String(status || 'pending').toLowerCase()] || STATUS.pending
  return <span className={`whitespace-nowrap rounded-[9px] px-3 py-1 text-[15px] font-medium ${cls}`}>{text}</span>
}

export function Money({ value }) {
  return <bdi dir="ltr">{money(value)}</bdi>
}

export function Note({ error, success, className = '' }) {
  if (!error && !success) return null
  return (
    <p role={error ? 'alert' : 'status'} className={`rounded-xl px-4 py-3 text-[15px] font-medium ${error ? 'bg-no-bg text-no' : 'bg-ok-bg text-ok'} ${className}`}>
      {error || success}
    </p>
  )
}

export function Empty({ children, action }) {
  return (
    <div className="rounded-[20px] bg-wash px-6 py-12 text-center">
      <p className="text-soft">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function Choices({ items, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((it) => (
        <button key={it.key} type="button" className="choice" aria-pressed={value === it.key} onClick={() => onChange(it.key)}>
          {it.label}
          {it.count > 0 && <span className="ms-2 opacity-75">{it.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function StatRow({ items }) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="card px-5 py-4">
          <dt className="text-[15px] text-soft">{s.label}</dt>
          <dd className="text-2xl font-bold md:text-[28px]">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Rows({ items }) {
  return (
    <dl className="border-t border-line">
      {items.filter((r) => r.value || r.value === 0).map((r, i) => (
        <div key={i} className="flex justify-between gap-4 border-b border-line py-2.5">
          <dt className="shrink-0 text-soft">{r.label}</dt>
          <dd className="min-w-0 break-words text-end font-medium">{r.value}</dd>
        </div>
      ))}
    </dl>
  )
}

// سطر المعلومات تحت اسم المزوّد: المدينة، التقييم، السعة
export function ProviderMeta({ item }) {
  const rating = Number(item.rating ?? item.stars ?? 0)
  const parts = [
    cityLabel(item.city || item.location || item.area || item.address),
    rating > 0 && `★ ${rating.toFixed(1)}`,
    item.capacity > 0 && `لحد ${item.capacity} معزوم`,
  ].filter(Boolean)
  return <p className="text-[15px] text-soft">{parts.join('، ')}</p>
}

export function ProviderFeatures({ item, max = 3 }) {
  const list = [item.features, item.tags, item.genres, item.styles].find((a) => Array.isArray(a) && a.length) || []
  if (!list.length) return null
  return <p className="text-[15px] text-soft">{list.filter(Boolean).slice(0, max).map(featureLabel).join('، ')}</p>
}

// شبكة اختيار المزوّد في خطوات الحجز
export function PickGrid({ title, sub, items, loading, error, empty, isSelected, onPick, price, hourly }) {
  return (
    <div>
      <h2 className="text-2xl">{title}</h2>
      <p className="mb-5 text-soft">{sub}</p>
      <Note error={error} />
      {loading && <p role="status" className="py-10 text-center text-soft">لحظة، بنجيب الخيارات...</p>}
      {!loading && !error && !items.length && <Empty>{empty}</Empty>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {!loading && items.map((p) => {
          const on = isSelected(p)
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(p)}
              className={`flex flex-col overflow-hidden rounded-[20px] border bg-white text-start transition-shadow ${on ? 'border-ink ring-2 ring-ink' : 'border-line hover:shadow-[0_6px_20px_rgba(22,25,27,.1)]'}`}
            >
              <span className="relative block w-full">
                <Photo src={providerImage(p)} className="h-40 w-full" />
                {on && <span className="absolute bottom-2.5 start-2.5 rounded-[9px] bg-ink px-3 py-0.5 font-semibold text-white">تم الاختيار</span>}
              </span>
              <span className="block w-full px-4 py-3.5">
                <span className="flex items-baseline justify-between gap-3">
                  <bdi className="text-lg font-semibold">{providerName(p)}</bdi>
                  <span className="shrink-0 font-semibold"><Money value={price(p)} />{hourly && <span className="text-[15px] font-normal text-soft"> للساعة</span>}</span>
                </span>
                <ProviderMeta item={p} />
                <ProviderFeatures item={p} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
