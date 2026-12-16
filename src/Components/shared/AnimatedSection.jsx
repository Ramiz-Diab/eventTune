import { motion } from 'framer-motion'

const defaultVariants = {
  hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    filter: 'blur(0px)',
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
}

export default function AnimatedSection({ children, className, delay = 0, as: Tag = motion.div, ...props }) {
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={defaultVariants}
      custom={delay}
      {...props}
    >
      {children}
    </Tag>
  )
}
