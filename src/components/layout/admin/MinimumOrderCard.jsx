import { motion } from "framer-motion"

export default function MinimumOrderCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl shadow-md p-6"
    >
      <h3 className="font-bold text-lg mb-1">
        Minimum Order Amount
      </h3>
      <p className="text-sm text-neutral-500 mb-3">
        No minimum order amount
      </p>
      <input
        type="number"
        value={0}
        disabled
        className="w-full border rounded-xl px-4 py-2 bg-neutral-100"
      />
    </motion.div>
  )
}
