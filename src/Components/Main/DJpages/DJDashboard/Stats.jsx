import { StatRow } from '../../../shared/ui'

export default function Stats({ counts }) {
  return (
    <StatRow items={[
      { label: 'كل الطلبات', value: counts.all },
      { label: 'بانتظار ردك', value: counts.pending },
      { label: 'وافقت عليها', value: counts.approved },
      { label: 'رفضتها', value: counts.declined },
    ]} />
  )
}
