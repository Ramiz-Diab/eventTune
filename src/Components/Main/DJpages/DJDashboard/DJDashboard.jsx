import { useContext, useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../../../../context/Context'
import { collection, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import { db } from '../../../../firebase/config'
import { Page } from '../../../shared/ui'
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
        if (!djEmail) { setBookings([]); return setError('حسابك ناقصو إيميل. اطلع وادخل كمان مرة.') }
        const q = query(collection(db, 'BOOKINGS'), where('djEmail', '==', djEmail))
        const snap = await getDocs(q)
        const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
        setBookings(data)
      } catch (err) {
        console.error(err)
        setError('ما قدرنا نجيب الطلبات. حدّث الصفحة وجرّب كمان مرة.')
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
      console.error(err)
      setError('ما انحفظ ردك. جرّب كمان مرة.')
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

  return (
    <Page title="الطلبات" sub="شوف طلبات الزباين ورد عليها." width="max-w-[980px]">
      <Stats counts={counts} />
      <Tabs counts={counts} activeTab={activeTab} error={error} setActiveTab={setActiveTab} />
      <List bookings={filtered} error={error} setStatus={setStatus} />
    </Page>
  )
}
