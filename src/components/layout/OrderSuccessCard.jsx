import { motion } from "framer-motion"

export default function OrderSuccessCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="
        bg-white/80 backdrop-blur-md
        rounded-3xl shadow-lg border border-neutral-200/60
        p-8 text-center
      "
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="text-5xl mb-4"
      >
        ✅
      </motion.div>

      <h2 className="font-outfit text-2xl font-extrabold mb-2">
        Order Placed Successfully!
      </h2>

      <p className="text-neutral-600">
        Thanks for ordering from <span className="font-semibold">Laal’s Kitchen</span>
      </p>

      <p className="mt-4 text-sm text-neutral-500">
        Order ID: <span className="font-semibold text-neutral-900">#LK-20341</span>
      </p>
    </motion.div>
  )
}
