import { motion } from 'framer-motion'
import CardsList from '../Cards/CardsList'

export default function CardPage() {
  return (
    <div className="min-h-screen bg-black pt-28 pb-16 px-8 lg:px-16">
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
        animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-2">
          <p className="text-xs font-body text-white/40 tracking-widest uppercase mb-2">// Database</p>
          <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">Booking Records</h1>
          <p className="mt-1 text-sm text-white/50 font-body font-light">View all bookings in the system</p>
        </div>
        <CardsList />
      </motion.div>
    </div>
  )
}
