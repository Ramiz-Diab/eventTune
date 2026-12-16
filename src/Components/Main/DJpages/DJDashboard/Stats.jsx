import { motion } from 'framer-motion'

const statCards = [
  { label: 'Total Packages', key: 'all', icon: '▦' },
  { label: 'Pending', key: 'pending', icon: '!' },
  { label: 'Approved', key: 'approved', icon: '✓' },
  { label: 'Declined', key: 'declined', icon: '✕' },
]

export default function Stats({ counts }) {
  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
    >
      {statCards.map((stat, i) => (
        <motion.div
          key={stat.key}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.08 }}
          className="liquid-glass rounded-[1.25rem] p-5 flex items-center justify-between"
        >
          <div>
            <p className="text-xs text-white/40 font-body">{stat.label}</p>
            <p className="font-heading italic text-white text-3xl tracking-tight mt-1">{counts[stat.key]}</p>
          </div>
          <div className="text-xl text-white/20 font-body">{stat.icon}</div>
        </motion.div>
      ))}
    </motion.div>
  )
}
