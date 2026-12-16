export default function LiquidGlass({ children, className = '', strong = false, as: Tag = 'div', ...props }) {
  const cls = `${strong ? 'liquid-glass-strong' : 'liquid-glass'} ${className}`
  return (
    <Tag className={cls} {...props}>
      {children}
    </Tag>
  )
}
