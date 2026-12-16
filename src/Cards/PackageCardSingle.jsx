import EventInfoStep from '../Components/Main/UserPages/CreateBooking/EventInfoStep'
import { Money, Photo, ProviderMeta } from '../Components/shared/ui'
import { providerImage, providerName } from '../labels'

export default function PackageCardSingle({ form, update, service, total, onSubmit, sent }) {
  return (
    <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
      <EventInfoStep form={form} update={update} />
      <aside className="card order-first overflow-hidden md:sticky md:top-24 md:order-none">
        <Photo src={providerImage(service)} className="h-40 w-full" />
        <div className="p-5">
          <h2 className="text-xl"><bdi>{providerName(service)}</bdi></h2>
          <ProviderMeta item={service} />
          <p className="mt-3 flex items-baseline justify-between"><span className="text-soft">المجموع</span><span className="text-[28px] font-bold"><Money value={total} /></span></p>
          <p className="text-[15px] text-soft">السعر النهائي بعد موافقة المزوّد.</p>
        </div>
      </aside>
      <button type="button" onClick={onSubmit} disabled={sent} className="btn-dark md:justify-self-start md:px-10">ابعت الحجز</button>
    </div>
  )
}
