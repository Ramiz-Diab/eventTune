import { Choices } from '../../../shared/ui'

export default function Services_Tabs({ items, selectedCategory, handleCategoryClick }) {
  return (
    <div className="mb-6">
      <Choices
        label="نوع الخدمة"
        items={items.map((c) => ({ key: c.key, label: c.name, count: c.count }))}
        value={selectedCategory}
        onChange={(key) => handleCategoryClick(items.find((c) => c.key === key))}
      />
    </div>
  )
}
