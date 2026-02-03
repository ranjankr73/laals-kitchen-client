import { motion } from "framer-motion"

export default function RefreshOrdersButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed bottom-4 right-4"
    >
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="
          bg-red-600 text-white
          px-5 py-3 rounded-full shadow-lg text-sm
        "
      >
        🔄 Refresh Orders
      </motion.button>
    </motion.div>
  )
}
