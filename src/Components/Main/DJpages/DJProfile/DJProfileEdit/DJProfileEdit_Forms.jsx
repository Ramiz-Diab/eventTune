import DJProfileEdit_Tags from './DJProfileEdit_Tags'
import DJProfileEdit_Photo from './DJProfileEdit_Photo'
import DJProfileEdit_Portfolio from './DJProfileEdit_Portfolio'

const fields = [
  ['name', 'الاسم', { type: 'text' }],
  ['phone', 'التلفون', { type: 'tel', dir: 'ltr' }],
  ['location', 'المنطقة', { type: 'text' }],
  ['pricePerHour', 'السعر للساعة (₪)', { type: 'number', min: 0 }],
]

export default function DJProfileEdit_Forms({ setField, handleSave, form, setPhotoFile, setPortfolioFiles, savePortfolioRemove }) {
  return (
    <form className="space-y-6" onSubmit={handleSave}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map(([key, label, props]) => (
          <div key={key}>
            <label className="label" htmlFor={`dj-${key}`}>{label}</label>
            <input id={`dj-${key}`} className="field" value={form[key]} onChange={(e) => setField(key, e.target.value)} {...props} />
          </div>
        ))}
      </div>
      <DJProfileEdit_Tags form={form} setField={setField} />
      <DJProfileEdit_Photo form={form} setPhotoFile={setPhotoFile} />
      <DJProfileEdit_Portfolio form={form} setPortfolioFiles={setPortfolioFiles} savePortfolioRemove={savePortfolioRemove} />
      <button className="btn-dark w-full px-10 sm:w-auto" type="submit">احفظ</button>
    </form>
  )
}
