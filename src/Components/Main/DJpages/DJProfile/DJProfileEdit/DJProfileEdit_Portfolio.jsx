import { Photo } from '../../../../shared/ui'

export default function DJProfileEdit_Portfolio({ form, setPortfolioFiles, savePortfolioRemove }) {
  return (
    <div>
      <label className="label" htmlFor="dj-portfolio">صور من شغلك</label>
      <input id="dj-portfolio" multiple type="file" accept="image/*" className="field" onChange={(e) => setPortfolioFiles(Array.from(e.target.files || []))} />
      {form.portfolio.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {form.portfolio.map((url) => (
            <div key={url}>
              <Photo src={url} className="aspect-square w-full rounded-2xl" />
              <button type="button" onClick={() => savePortfolioRemove(url)} className="min-h-[44px] w-full text-soft underline underline-offset-4 hover:text-ink">شيل</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
