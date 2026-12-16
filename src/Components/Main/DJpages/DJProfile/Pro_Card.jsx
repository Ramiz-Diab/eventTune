import { motion } from 'framer-motion'
import DjIcon from '../../../../../src/assets/DJ-Icon.png'

export default function Pro_Card({ profile }) {
  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="liquid-glass rounded-[1.25rem] p-6"
    >
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div className="w-20 h-20 liquid-glass rounded-full flex items-center justify-center shrink-0 overflow-hidden">
          {profile.photoURL ? (
            <img src={profile.photoURL} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <img src={DjIcon} alt="Profile" className="w-10 h-10 opacity-60" />
          )}
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-heading italic text-white text-3xl tracking-tight">{profile.name}</h2>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white/70 font-body">DJ</span>
          </div>
          <div className="flex flex-wrap gap-4 mt-2 text-xs text-white/50 font-body">
            <span>📍 {profile.city}</span>
            <span>✉ {profile.email}</span>
            <span>☎ {profile.phone}</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {profile.genres.map((g) => (
              <span key={g} className="text-[10px] px-3 py-1 rounded-full bg-white/10 text-white/60 font-body">{g}</span>
            ))}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-xs text-white/40 font-body">Starting at</p>
          <p className="font-heading italic text-white text-2xl tracking-tight">₪{profile.pricePerHour}<span className="text-sm text-white/40 font-body">/hr</span></p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <h3 className="text-xs text-white/50 font-body uppercase tracking-wider mb-2">About</h3>
        <p className="text-sm text-white/70 font-body font-light leading-relaxed">{profile.bio}</p>
      </div>
    </motion.div>
  )
}
