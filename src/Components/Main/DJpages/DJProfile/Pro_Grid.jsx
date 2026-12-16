import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const sections = [
  {
    title: 'Services',
    items: ['🎵 DJ + Sound System', '🎤 MC / Hosting', '💡 Lighting Package', '📋 Playlist customization'],
  },
  {
    title: 'Equipment',
    items: ['Speakers: 2× 1500W', 'Controllers: Pioneer / Denon', 'Microphones: Wireless', 'Lights: LED + Moving heads'],
  },
  {
    title: 'Portfolio',
    type: 'portfolio',
    items: ['Photo', 'Photo', 'Photo'],
  },
  {
    title: 'Quick Actions',
    type: 'actions',
    actions: [
      { label: '📦 View Requests', path: '/dj-dashboard' },
      { label: '✅ Approved', path: '/dj-dashboard' },
      { label: '⛔ Declined', path: '/dj-dashboard' },
    ],
  },
]

export default function Pro_Grid() {
  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {sections.map((section) => (
        <div key={section.title} className="liquid-glass rounded-[1.25rem] p-6">
          <h3 className="font-heading italic text-white text-xl tracking-tight mb-4">{section.title}</h3>

          {section.type === 'portfolio' ? (
            <div className="grid grid-cols-3 gap-3">
              {section.items.map((item, i) => (
                <div key={i} className="aspect-square liquid-glass rounded-[0.75rem] flex items-center justify-center text-xs text-white/30 font-body">
                  {item}
                </div>
              ))}
            </div>
          ) : section.type === 'actions' ? (
            <div className="space-y-2">
              {section.actions.map((action) => (
                <Link
                  key={action.label}
                  to={action.path}
                  className="block w-full text-left px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-sm text-white/70 hover:text-white font-body transition-all"
                >
                  {action.label}
                </Link>
              ))}
            </div>
          ) : (
            <ul className="space-y-2">
              {section.items.map((item) => (
                <li key={item} className="text-sm text-white/60 font-body font-light flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </motion.div>
  )
}
