import { motion, AnimatePresence } from 'framer-motion'
import ViewPackage from './ViewPackage'

export default function List({ bookings = [], error, formatEventDate, setStatus }) {
  if (bookings.length === 0 && !error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 liquid-glass rounded-[1.25rem] p-10 text-center"
      >
        <p className="text-white/40 font-body text-sm">No bookings in this tab.</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-6 space-y-4"
    >
      <AnimatePresence>
        {bookings.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <ViewPackage b={b} formatEventDate={formatEventDate} setStatus={setStatus} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
