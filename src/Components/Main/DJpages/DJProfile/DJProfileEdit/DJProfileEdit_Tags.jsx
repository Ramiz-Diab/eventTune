export default function DJProfileEdit_Tags({ form, setField }) {
  return (
    <div>
      <label className="label" htmlFor="dj-tags">ستايل الموسيقى (حط فاصلة , بين كل واحد)</label>
      <input id="dj-tags" className="field" placeholder="أعراس, دبكة, بوب" value={form.tagsText} onChange={(e) => setField('tagsText', e.target.value)} />
    </div>
  )
}
