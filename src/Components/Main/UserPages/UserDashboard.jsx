import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../../../firebase/config'
import { AuthContext } from '../../../context/Context'
import { Choices, Empty, Money, Note, Page, StatRow, Status } from '../../shared/ui'
import { dateLabel, eventLabel } from '../../../labels'

export default function UserDashboard() {
  const { AuthUser } = useContext(AuthContext)
  if (!AuthUser) return <Navigate to="/" replace />
  const role = String(AuthUser.role || '').toLowerCase()
  const isRegular = role === 'regular' || role === 'user'
  if (!isRegular) return <Navigate to="/" replace />

  const [bookings, setBookings] = useState([])
  const [activeTab, setActiveTab] = useState('all')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!AuthUser?.email) return
    setError('')
    const q = query(collection(db, 'BOOKINGS'), where('userId', '==', AuthUser.email))
    const unsub = onSnapshot(q,
      (snap) => { setBookings(snap.docs.map((d) => ({ id: d.id, ...d.data() }))) },
      () => setError('ما قدرنا نجيب حجوزاتك. حدّث الصفحة وجرّب كمان مرة.')
    )
    return () => unsub()
  }, [AuthUser?.email])

  const stats = useMemo(() => {
    const total = bookings.length
    const pending = bookings.filter((b) => (b.status || 'pending') === 'pending').length
    const confirmed = bookings.filter((b) => (b.status || '') === 'accepted').length
    const totalSpent = bookings.filter((b) => b.status === 'accepted').reduce((sum, b) => sum + Number(b.totalPrice || 0), 0)
    return { total, pending, confirmed, totalSpent }
  }, [bookings])

  const counts = useMemo(() => ({
    all: bookings.length,
    pending: bookings.filter((b) => (b.status || 'pending') === 'pending').length,
    approved: bookings.filter((b) => (b.status || '') === 'accepted').length,
    declined: bookings.filter((b) => (b.status || '') === 'rejected').length,
  }), [bookings])

  const filtered = useMemo(() => {
    if (activeTab === 'pending') return bookings.filter((b) => (b.status || 'pending') === 'pending')
    if (activeTab === 'accepted') return bookings.filter((b) => (b.status || '') === 'accepted')
    if (activeTab === 'rejected') return bookings.filter((b) => (b.status || '') === 'rejected')
    return bookings
  }, [bookings, activeTab])

  const tabs = [
    { key: 'all', label: 'الكل', count: counts.all },
    { key: 'pending', label: 'بالانتظار', count: counts.pending },
    { key: 'accepted', label: 'موافق عليها', count: counts.approved },
    { key: 'rejected', label: 'مرفوضة', count: counts.declined },
  ]

  return (
    <Page title="حجوزاتي" sub="كل طلباتك وردود المزوّدين عليها." width="max-w-[980px]" action={<Link to="/new-booking" className="btn-dark">حجز جديد</Link>}>
      <StatRow items={[
        { label: 'كل الحجوزات', value: stats.total },
        { label: 'بانتظار الرد', value: stats.pending },
        { label: 'موافق عليها', value: stats.confirmed },
        { label: 'مجموع الموافق عليه', value: <Money value={stats.totalSpent} /> },
      ]} />
      <div className="my-6"><Choices label="فلترة الحجوزات" items={tabs} value={activeTab} onChange={setActiveTab} /></div>
      <Note error={error} className="mb-5" />

      {filtered.length === 0 && !error && <Empty>ما في حجوزات هون هلق.</Empty>}
      <div className="space-y-4">
        {filtered.map((b) => (
          <article key={b.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl">{b.eventType ? eventLabel(b.eventType) : <bdi>{b.serviceTitle || 'حجز'}</bdi>}</h2>
              <Status status={b.status} />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
              {[
                ['التاريخ', dateLabel(b.eventDate || b.date)],
                ['المعازيم', b.numberOfGuests],
                ['الخدمة', <bdi key="s">{b.venue?.name || b.service?.title || b.serviceTitle || b.dj?.name}</bdi>],
                ['المجموع', <Money key="t" value={b.totalPrice ?? b.servicePrice} />],
              ].map(([label, value]) => (
                <div key={label}><dt className="text-[15px] text-soft">{label}</dt><dd className="font-semibold">{value || 'مش محدّد'}</dd></div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </Page>
  )
}
