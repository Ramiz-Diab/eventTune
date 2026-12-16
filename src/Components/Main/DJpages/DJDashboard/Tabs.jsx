import { Choices, Note } from '../../../shared/ui'

export default function Tabs({ counts, activeTab, error, setActiveTab }) {
  return (
    <div className="my-6 space-y-4">
      <Choices
        label="فلترة الطلبات"
        value={activeTab}
        onChange={setActiveTab}
        items={[
          { key: 'all', label: 'الكل', count: counts.all },
          { key: 'pending', label: 'بالانتظار', count: counts.pending },
          { key: 'accepted', label: 'موافق عليها', count: counts.approved },
          { key: 'rejected', label: 'مرفوضة', count: counts.declined },
        ]}
      />
      <Note error={error} />
    </div>
  )
}
