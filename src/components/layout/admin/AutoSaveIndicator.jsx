import { motion } from "framer-motion"

export default function AutoSaveIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        fixed bottom-4 left-1/2 -translate-x-1/2
        bg-neutral-900 text-white
        px-6 py-3 rounded-full shadow-lg text-sm
      "
    >
      Changes saved automatically ✓
    </motion.div>
  )
}
