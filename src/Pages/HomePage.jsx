import { Link } from 'react-router-dom'
import { Photo } from '../Components/shared/ui'

const services = [
  { name: 'القاعات', tile: 'القاعة', text: 'قاعات حسب المدينة وعدد المعازيم.', path: '/venues', img: 'https://images.stockcake.com/public/a/d/f/adfd23ab-81d5-4274-8279-fb61e95bd59b_large/elegant-wedding-venue-stockcake.jpg' },
  { name: 'الديكور', tile: 'الديكور', text: 'كوشة وورد وطاولات ومدخل.', path: '/decorations', img: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a' },
  { name: 'المصوّرين', tile: 'المصوّر', text: 'صور وفيديو وألبوم ودرون.', path: '/photographers', img: 'https://images.unsplash.com/photo-1519741497674-611481863552' },
  { name: 'الموسيقى والـ DJ', tile: 'الـ DJ', text: 'صوت وإضاءة وزفة وعريف حفل.', path: '/music', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745' },
]
const tileSpan = ['md:row-span-2', '', '', 'md:col-span-2']

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-6 md:px-5 md:pt-11">
      <section className="grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div>
          <h1 className="text-[33px] md:text-[44px] lg:text-[52px]">عرسك كامل بطلب واحد</h1>
          <p className="mb-6 mt-3 max-w-[30em] text-lg text-soft">اختار القاعة والديكور والمصوّر والـ DJ، وشوف السعر الكامل، وابعت طلب واحد.</p>
          <Link to="/services" className="btn-dark min-h-[54px] w-full text-lg sm:w-auto sm:px-10">شوف الخدمات</Link>
        </div>
        <div className="grid grid-cols-2 grid-rows-[120px_120px] gap-2 md:grid-cols-[1.25fr_1fr] md:grid-rows-[150px_150px_150px] md:gap-2.5">
          {services.map((s, i) => (
            <figure key={s.path} className={`relative overflow-hidden rounded-2xl ${tileSpan[i]}`}>
              <Photo eager src={s.img} className="h-full w-full" />
              <figcaption className="absolute bottom-2.5 start-2.5 rounded-[9px] bg-white px-3 py-0.5 text-[15px] font-semibold">{s.tile}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <h2 className="mb-5 text-2xl md:text-3xl">بشو بدك تبلّش؟</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link key={s.path} to={s.path} className="card block px-5 py-5 transition-colors hover:bg-wash">
              <h3 className="text-xl">{s.name}</h3>
              <p className="mb-4 mt-1 text-soft">{s.text}</p>
              <span className="font-semibold underline underline-offset-4">شوف الخيارات</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
