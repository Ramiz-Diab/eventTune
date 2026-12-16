import { motion } from 'framer-motion'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'accepted', label: 'Approved' },
  { key: 'rejected', label: 'Declined' },
]

export default function Tabs({ counts, activeTab, error, setActiveTab }) {
  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="mt-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-body transition-all ${
              activeTab === tab.key
                ? 'liquid-glass-strong text-white'
                : 'liquid-glass text-white/60 hover:text-white'
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label} ({counts[tab.key]})
          </button>
        ))}
      </div>
      {error && (
        <div className="mt-4 liquid-glass rounded-full px-4 py-2 inline-block">
          <p className="text-xs text-red-300 font-body">{error}</p>
        </div>
      )}
    </motion.div>
  )
}
