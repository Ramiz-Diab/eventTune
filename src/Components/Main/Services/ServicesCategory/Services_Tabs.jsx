import { motion } from 'framer-motion'

export default function Services_Tabs({ items, selectedCategory, handleCategoryClick }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mt-10 mb-10">
      {items.map((cat) => {
        const active = cat.key === selectedCategory
        return (
          <motion.button
            key={cat.key}
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`rounded-full px-4 py-2.5 text-sm font-medium font-body flex items-center gap-2 transition-all duration-300 ${
              active
                ? 'liquid-glass-strong text-white'
                : 'liquid-glass text-white/60 hover:text-white'
            }`}
            onClick={() => handleCategoryClick(cat)}
          >
            <span className="text-base">{cat.icon}</span>
            <span>{cat.name}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${active ? 'bg-white/20' : 'bg-white/5'}`}>
              {cat.count}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
