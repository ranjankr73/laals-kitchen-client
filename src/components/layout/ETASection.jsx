import { motion } from "framer-motion"

export default function ETASection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="
        bg-linear-to-r from-red-500 to-orange-400
        rounded-3xl shadow-lg
        p-6 text-white text-center
      "
    >
      <p className="text-sm opacity-90">Estimated Delivery Time</p>
      <p className="text-3xl font-extrabold mt-2">25 – 30 mins</p>
    </motion.div>
  )
}
