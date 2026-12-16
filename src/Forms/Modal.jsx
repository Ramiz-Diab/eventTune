import { useEffect, useRef } from 'react'

// نافذة موحّدة: بالنص على الكمبيوتر، ومن تحت على الموبايل
export default function Modal({ title, onClose, width = 560, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el.open) el.showModal()
    return () => el.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onMouseDown={(e) => { if (e.target === ref.current) onClose() }}
      style={{ '--w': `${width}px` }}
      className="mb-0 mt-auto max-h-[90dvh] w-full max-w-full overflow-y-auto rounded-t-[22px] bg-white p-0 text-ink backdrop:bg-ink/50 sm:m-auto sm:w-[min(var(--w),calc(100vw-24px))] sm:rounded-[22px]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white px-5 py-3.5">
        <h2 className="text-xl"><bdi>{title}</bdi></h2>
        <button type="button" onClick={onClose} className="btn-line min-h-[44px] px-4 py-2">إغلاق</button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  )
}
