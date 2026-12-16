import { motion } from 'framer-motion'

export default function Pro_Stats({ profile }) {
  const stats = [
    { label: 'Rating', value: `★ ${profile.rating}` },
    { label: 'Completed', value: profile.completed },
    { label: 'Availability', value: 'Open' },
    { label: 'Response', value: '~1h' },
  ]

  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="liquid-glass rounded-[1.25rem] p-5 text-center">
          <p className="text-xs text-white/40 font-body mb-1">{stat.label}</p>
          <p className="font-heading italic text-white text-2xl tracking-tight">{stat.value}</p>
        </div>
      ))}
    </motion.div>
  )
}
