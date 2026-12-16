import { Money, Photo } from '../../../shared/ui'
import { cityLabel, featureLabel } from '../../../../labels'

export default function Pro_Card({ profile }) {
  return (
    <section className="card p-5 md:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <Photo src={profile.photoURL} className="h-28 w-28 shrink-0 rounded-2xl" />
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl"><bdi>{profile.name}</bdi></h2>
          <p className="text-soft">{cityLabel(profile.city)}</p>
          <p className="break-words text-soft"><bdi>{profile.email}</bdi></p>
          <p className="text-soft"><bdi dir="ltr">{profile.phone}</bdi></p>
        </div>
        <p><span className="block text-[15px] text-soft">السعر للساعة</span><span className="text-[28px] font-bold"><Money value={profile.pricePerHour} /></span></p>
      </div>
      <p className="mt-4"><bdi>{profile.bio}</bdi></p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {profile.genres.map((g) => <li key={g} className="rounded-[9px] bg-wash px-3 py-1 text-[15px]">{featureLabel(g)}</li>)}
      </ul>
    </section>
  )
}
