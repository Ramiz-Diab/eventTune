import { StatRow } from '../../../shared/ui'

export default function Pro_Stats({ profile }) {
  return (
    <StatRow items={[
      { label: 'التقييم', value: `★ ${profile.rating}` },
      { label: 'حجوزات كاملة', value: profile.completed },
      { label: 'الحالة', value: 'متاح' },
      { label: 'سرعة الرد', value: 'حوالي ساعة' },
    ]} />
  )
}
