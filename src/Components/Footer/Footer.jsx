import { Link } from 'react-router-dom'

const categories = [
  { label: 'الموسيقى والـ DJ', path: '/music' },
  { label: 'الديكور', path: '/decorations' },
  { label: 'المصوّرين', path: '/photographers' },
  { label: 'القاعات', path: '/venues' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-5">
        <p className="text-soft"><bdi dir="ltr" className="font-bold text-ink">EventTune</bdi> © {new Date().getFullYear()}</p>
        <nav aria-label="الخدمات" className="-mx-2 flex flex-wrap">
          {categories.map((c) => <Link key={c.path} to={c.path} className="rounded-lg px-2 py-2 text-soft hover:text-ink">{c.label}</Link>)}
        </nav>
      </div>
    </footer>
  )
}
