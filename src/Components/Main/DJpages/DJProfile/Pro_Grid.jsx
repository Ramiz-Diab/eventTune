import { Link } from 'react-router-dom'
import { Photo } from '../../../shared/ui'

const lists = [
  { title: 'الخدمات', items: ['DJ ونظام صوت', 'عريف حفل', 'إضاءة', 'قائمة أغاني حسب الطلب'] },
  { title: 'المعدات', items: ['سماعات: 2 × 1500W', 'أجهزة: Pioneer / Denon', 'ميكروفونات لاسلكية', 'إضاءة LED ورؤوس متحركة'] },
]

export default function Pro_Grid({ portfolio = [] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {lists.map((l) => (
        <section key={l.title} className="card p-5">
          <h2 className="mb-2 text-xl">{l.title}</h2>
          <ul>{l.items.map((t) => <li key={t} className="border-b border-line py-2.5 last:border-0">{t}</li>)}</ul>
        </section>
      ))}
      <section className="card p-5 md:col-span-2">
        <h2 className="mb-3 text-xl">من شغلي</h2>
        {portfolio.length > 0
          ? <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">{portfolio.map((url) => <Photo key={url} src={url} className="aspect-square w-full rounded-2xl" />)}</div>
          : <p className="text-soft">ما في صور لسا. <Link to="/edit-djprofile" className="font-medium text-ink underline underline-offset-4">ضيف صور من شغلك</Link></p>}
      </section>
    </div>
  )
}
