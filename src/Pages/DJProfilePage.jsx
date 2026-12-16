import { motion } from 'framer-motion'
import DJProfile from '../Components/Main/DJpages/DJProfile/DJProfile'

export default function DJProfilePage() {
  return (
    <motion.div
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <DJProfile />
    </motion.div>
  )
}
