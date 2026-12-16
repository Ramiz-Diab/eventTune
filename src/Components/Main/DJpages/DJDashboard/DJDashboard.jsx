import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../../../../context/Context'
import { collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { db } from '../../../../firebase/config'
import Stats from './Stats'
import Tabs from './Tabs'
import List from './List'

export default function DJDashboard() {
  const { AuthUser } = useContext(AuthContext)
  const [bookings, setBookings] = useState([])
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  if (!AuthUser) return <Navigate to="/" replace />
  const role = String(AuthUser?.role || '').toLowerCase()
  if (role !== 'dj') return <Navigate to="/" replace />

  const djEmail = AuthUser.email

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        setError('')
        if (!djEmail) { setBookings([]); return setError('DJ email is missing in AuthUser.') }
        const q = query(collection(db, 'BOOKINGS'), where('djEmail', '==', djEmail))
        const snap = await getDocs(q)
        const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setBookings(data)
      } catch (err) {
        setError(err.message || 'Failed to load DJ bookings')
      }
    }
    fetchMyBookings()
  }, [AuthUser])

  async function setStatus(id, status) {
    try {
      setError('')
      await updateDoc(doc(db, 'BOOKINGS', id), { status })
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
    } catch (err) {
      setError(err.message || 'Failed to update status')
    }
  }

  const counts = useMemo(() => {
    const all = bookings.length
    const pending = bookings.filter((b) => (b.status || 'pending') === 'pending').length
    const approved = bookings.filter((b) => b.status === 'accepted').length
    const declined = bookings.filter((b) => b.status === 'rejected').length
    return { all, pending, approved, declined }
  }, [bookings])

  const filtered = useMemo(() => {
    if (activeTab === 'pending') return bookings.filter((b) => (b.status || 'pending') === 'pending')
    if (activeTab === 'accepted') return bookings.filter((b) => b.status === 'accepted')
    if (activeTab === 'rejected') return bookings.filter((b) => b.status === 'rejected')
    return bookings
  }, [bookings, activeTab])

  const formatEventDate = (eventDate) => {
    if (!eventDate) return '-'
    if (eventDate?.toDate) return eventDate.toDate().toLocaleDateString()
    return String(eventDate)
  }

  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-2">
          <p className="text-xs font-body text-white/40 tracking-widest uppercase mb-2">// Command Center</p>
          <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">Mission Dashboard</h1>
          <p className="mt-1 text-sm text-white/50 font-body font-light">Manage your booking requests and event packages</p>
        </div>

        <Stats counts={counts} />

        <Tabs counts={counts} activeTab={activeTab} error={error} setActiveTab={setActiveTab} />

        <List bookings={filtered} error={error} formatEventDate={formatEventDate} setStatus={setStatus} />
      </motion.div>
    </div>
  )
}
