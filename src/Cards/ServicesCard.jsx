import { Money, Photo, ProviderFeatures, ProviderMeta } from '../Components/shared/ui'
import { providerImage, providerName } from '../labels'

export default function ServicesCard({ item, onClick }) {
  const isAvailable = Boolean(item.isAvailable)
  const price = item.price ?? item.totalPrice ?? item.pricePerHour ?? item.packagePrice ?? 0

  return (
    <button type="button" onClick={onClick} className="card flex h-full w-full flex-col overflow-hidden text-start transition-shadow hover:shadow-[0_6px_20px_rgba(22,25,27,.1)]">
      <span className="relative block w-full">
        <Photo src={providerImage(item)} className="h-48 w-full" />
        {!isAvailable && <span className="absolute bottom-2.5 start-2.5 rounded-[9px] bg-no-bg px-3 py-0.5 text-[15px] font-medium text-no">مش متاح</span>}
      </span>
      <span className="flex w-full flex-1 flex-col px-5 py-4">
        <bdi className="text-xl font-semibold">{providerName(item)}</bdi>
        <ProviderMeta item={item} />
        <ProviderFeatures item={item} />
        <span className="mt-auto flex items-baseline justify-between gap-3 pt-3">
          <span className="text-2xl font-bold">{price ? <Money value={price} /> : <span className="text-base font-medium text-soft">السعر عند الطلب</span>}</span>
          <span className="font-semibold underline underline-offset-4">التفاصيل</span>
        </span>
      </span>
    </button>
  )
}
