import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { db } from '../../../firebase/config'
import { AuthContext } from '../../../context/Context'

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
      (err) => setError(err.message || 'Failed to load bookings')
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
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'accepted', label: 'Approved' },
    { key: 'rejected', label: 'Declined' },
  ]

  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-2">
          <p className="text-xs font-body text-white/40 tracking-widest uppercase mb-2">// My Voyages</p>
          <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">My Event Bookings</h1>
          <p className="mt-1 text-sm text-white/50 font-body font-light">View and manage all your event booking packages</p>
        </div>

        {error && (
          <div className="liquid-glass rounded-full px-4 py-2 inline-block mt-4">
            <p className="text-xs text-red-300 font-body">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { label: 'Total Bookings', value: stats.total, icon: '▦' },
            { label: 'Pending', value: stats.pending, icon: '!' },
            { label: 'Confirmed', value: stats.confirmed, icon: '✓' },
            { label: 'Total Spent', value: `₪${stats.totalSpent}`, icon: '₪' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="liquid-glass rounded-[1.25rem] p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-white/40 font-body">{stat.label}</p>
                <p className="font-heading italic text-white text-3xl tracking-tight mt-1">{stat.value}</p>
              </div>
              <div className="text-xl text-white/20 font-body">{stat.icon}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 liquid-glass rounded-[1.25rem] p-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <h3 className="font-heading italic text-white text-xl tracking-tight">Ready to Plan Another Event?</h3>
            <p className="text-sm text-white/50 font-body font-light mt-1">Create a new booking package with our comprehensive services</p>
          </div>
          <Link to="/new-booking" className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white whitespace-nowrap">
            + New Booking
          </Link>
        </motion.div>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap items-center gap-2 mt-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-body transition-all ${
                activeTab === tab.key ? 'liquid-glass-strong text-white' : 'liquid-glass text-white/60 hover:text-white'
              }`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label} ({counts[tab.key]})
            </button>
          ))}
        </motion.div>

        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="liquid-glass rounded-[1.25rem] p-10 text-center">
              <p className="text-white/40 font-body text-sm">No bookings found.</p>
              <Link to="/new-booking" className="inline-block mt-4 liquid-glass-strong rounded-full px-6 py-2.5 text-sm font-medium text-white">
                + Create Your First Booking
              </Link>
            </div>
          ) : (
            filtered.map((b, i) => {
              const status = String(b.status || 'pending').toLowerCase()
              const statusLabel = status === 'accepted' ? 'Approved' : status === 'rejected' ? 'Declined' : 'Pending'
              const dateText = b.eventDate?.toDate ? b.eventDate.toDate().toLocaleString() : ''

              return (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="liquid-glass rounded-[1.25rem] p-6"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-heading italic text-white text-xl tracking-tight">{b.eventType || 'Booking'}</h3>
                    <span className={`text-[10px] px-3 py-1 rounded-full font-medium ${
                      status === 'accepted' ? 'bg-green-500/20 text-green-300' :
                      status === 'rejected' ? 'bg-red-500/20 text-red-300' :
                      'bg-yellow-500/20 text-yellow-300'
                    }`}>{statusLabel}</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-white/50 font-body">
                    <div><span className="text-white/30">Date:</span> {dateText || '-'}</div>
                    <div><span className="text-white/30">Guests:</span> {b.numberOfGuests ?? '-'}</div>
                    <div><span className="text-white/30">DJ:</span> {b.djId || '-'}</div>
                    <div><span className="text-white/30">Total:</span> ₪{b.totalPrice ?? 0}</div>
                  </div>
                </motion.div>
              )
            })
          )}
        </div>
      </motion.div>
    </div>
  )
}
