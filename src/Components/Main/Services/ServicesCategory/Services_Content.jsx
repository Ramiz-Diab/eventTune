import { useState } from 'react'
import ServicesCard from '../../../../Cards/ServicesCard'
import ServiceModalPackage from '../../../../Forms/ServiceModalPackage'
import MusicModal from '../../../../Forms/MusicModal'
import { Empty, Note } from '../../../shared/ui'

export default function Services_Content({ items, loading, error }) {
  const [selected, setSelected] = useState(null)
  const isMusicItem = String(selected?.category || '').toLowerCase() === 'music'

  return (
    <section>
      <Note error={error} />
      {loading && !error && <p role="status" className="py-16 text-center text-soft">لحظة، بنجيب الخدمات...</p>}
      {!loading && !error && items.length === 0 && <Empty>ما في خدمات بهالقسم لسا. جرّب قسم ثاني.</Empty>}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ServicesCard key={item.id} item={item} onClick={() => setSelected({ ...item, __cardId: item.id })} />
        ))}
      </div>

      {selected && (isMusicItem
        ? <MusicModal item={selected} itemId={selected.__cardId} onClose={() => setSelected(null)} />
        : <ServiceModalPackage item={selected} onClose={() => setSelected(null)} />)}
    </section>
  )
}
