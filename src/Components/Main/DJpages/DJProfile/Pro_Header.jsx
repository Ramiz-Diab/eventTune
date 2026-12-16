import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Pro_Header() {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
    >
      <div>
        <p className="text-xs font-body text-white/40 tracking-widest uppercase mb-2">// Profile</p>
        <h1 className="font-heading italic text-white text-4xl md:text-5xl tracking-tight">Pioneer Profile</h1>
        <p className="mt-1 text-sm text-white/50 font-body font-light">Manage your public profile and service details</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/dj-dashboard')}
          className="liquid-glass rounded-full px-5 py-2.5 text-sm text-white/80 font-medium font-body hover:text-white transition-colors"
        >
          Dashboard
        </button>
        <button
          onClick={() => navigate('/edit-djprofile')}
          className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white"
        >
          Edit Profile
        </button>
      </div>
    </motion.div>
  )
}
