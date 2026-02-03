import { motion } from "framer-motion"

export default function ModalOverlay({ children }) {
  return (
    <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  className="
    fixed inset-0 z-50
    bg-neutral-900/60
    flex items-start justify-center
    overflow-y-auto
    px-4 py-10
  "
>
  {children}
</motion.div>

  )
}
