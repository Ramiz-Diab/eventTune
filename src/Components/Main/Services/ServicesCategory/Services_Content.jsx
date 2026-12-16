import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ServicesCard from '../../../../Cards/ServicesCard'
import ServiceModalPackage from '../../../../Forms/ServiceModalPackage'
import MusicModal from '../../../../Forms/MusicModal'

export default function Services_Content({ selectedCategory, items, error }) {
  const [selected, setSelected] = useState(null)
  const isMusicItem = String(selected?.category || '').toLowerCase() === 'music'

  return (
    <section>
      {error && (
        <div className="liquid-glass rounded-2xl p-6 text-center mb-8">
          <p className="text-sm text-white/60 font-body">{error}</p>
        </div>
      )}

      {!error && items.length === 0 && (
        <div className="liquid-glass rounded-2xl p-10 text-center">
          <p className="text-white/40 font-body text-sm">No services found in this category yet.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {(items || []).map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 * i }}
          >
            <ServicesCard
              item={item}
              category={selectedCategory}
              onClick={() => setSelected({ ...item, __cardId: item.id })}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.8)' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="max-w-3xl w-full"
            >
              {isMusicItem ? (
                <MusicModal
                  item={selected}
                  itemId={selected.__cardId}
                  onClose={() => setSelected(null)}
                />
              ) : (
                <ServiceModalPackage
                  item={selected}
                  category={selectedCategory}
                  onClose={() => setSelected(null)}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
