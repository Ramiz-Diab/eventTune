import { Link } from 'react-router-dom'

export default function Pro_Header() {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-[26px] md:text-4xl">ملفي</h1>
        <p className="mt-1 text-soft">هيك بشوفوك الزباين.</p>
      </div>
      <div className="flex gap-2">
        <Link to="/dj-dashboard" className="btn-line">الطلبات</Link>
        <Link to="/edit-djprofile" className="btn-dark">عدّل الملف</Link>
      </div>
    </div>
  )
}
