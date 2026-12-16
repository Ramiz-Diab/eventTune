import { Photo } from '../../../../shared/ui'

export default function DJProfileEdit_Photo({ form, setPhotoFile }) {
  return (
    <div className="flex items-center gap-4">
      <Photo src={form.photoURL} className="h-24 w-24 shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1">
        <label className="label" htmlFor="dj-photo">صورتك</label>
        <input id="dj-photo" type="file" accept="image/*" className="field" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
      </div>
    </div>
  )
}
